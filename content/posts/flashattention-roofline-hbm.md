---
title: "从 Roofline 到 FlashAttention：GPU 存储层次与 IO 感知算子设计"
summary: "以 NVIDIA H100 SXM5 的 HBM3 带宽与片上 SRAM 容量为基准，拆解标准 Attention 的访存瓶颈，并推导 FlashAttention 在线 Softmax 分块如何将 HBM IO 降低一个数量级。"
date: "2026-12-10"
updated: "2026-12-15"
category: "算子与硬件"
tags:
  - CUDA
  - FlashAttention
  - Roofline
  - HBM
featured: true
draft: false
code: "DOC-001"
cover: "/images/covers/doc-001-flashattention.jpg"
---

> **硬件基线 // NVIDIA H100 SXM5 (FP16 / BF16)**：本文所有 Roofline 拐点与分块尺寸计算基于 H100 SXM5 理论峰值：FP16 Tensor Core 稠密算力 **989 TFLOP/s**，HBM3 带宽 **3.35 TB/s**，每 SM 片上 SRAM（Shared Memory + L1）**256 KB**。

| 关键指标 | 数值 | 说明 |
| :--- | :--- | :--- |
| FP16 Tensor Core 峰值 | `989 TFLOP/s` | 稠密矩阵算力上限 |
| HBM3 显存带宽 | `3.35 TB/s` | 片外访存带宽上限 |
| Roofline 拐点 | `295 FLOP/Byte` | 算力受限与访存受限分界 |

## Roofline 建模：算力受限与访存受限的分界

GPU 算子优化的第一性原理，是在写第一行 CUDA 或 Triton 代码之前，先判断目标工作负载落在 **Memory-Bound** 还是 **Compute-Bound** 区间。算术强度（Arithmetic Intensity）定义为总浮点运算量与 HBM 访存字节数之比：

$$
I = \frac{\text{FLOPs}}{\text{Bytes}_{\text{HBM}}}, \qquad P_{\text{attainable}} = \min\!\left(P_{\text{peak}},\; I \cdot B_{\text{HBM}}\right)
$$

对于 H100 SXM5，FP16 稠密矩阵乘的 Roofline 拐点为：

$$
I_{\text{ridge}} = \frac{989 \times 10^{12}\;\text{FLOP/s}}{3.35 \times 10^{12}\;\text{Byte/s}} \approx 295.2\;\text{FLOP/Byte}
$$

这意味着只要算子的算术强度 < 295 FLOP/Byte，再高的 Tensor Core 峰值算力也会在等待 HBM 数据搬运的过程中空转。

### 标准 Attention 的 HBM 往返开销

标准 Scaled Dot-Product Attention 计算 $\mathbf{O} = \operatorname{softmax}(\mathbf{Q}\mathbf{K}^\top / \sqrt{d})\mathbf{V}$ 时，中间注意力矩阵 $\mathbf{S}, \mathbf{P} \in \mathbb{R}^{N \times N}$ 会被反复写回并重读自 HBM。当序列长度 $N = 8192$、头维度 $d = 128$ 时，仅单头 FP16 的 $\mathbf{S}$ 矩阵就占用 $128\;\text{MB}$，彻底将算子钉死在 Memory-Bound 区域。

## 存储层级与 IO 感知分块

FlashAttention 的核心洞见不是减少 FLOPs，而是将 $\mathbf{Q}, \mathbf{K}, \mathbf{V}$ 切分为适配片上 SRAM 的块（Tile），在一次核函数融合调用中完成矩阵乘、在线 Softmax 归一化与加权求和，避免将 $\mathcal{O}(N^2)$ 中间矩阵落盘到 HBM：

```mermaid
flowchart LR
    HBM["HBM3 (3.35 TB/s)"] -->|"Load Q_i, K_j, V_j Tiles"| SRAM["On-Chip SRAM (256 KB / SM)"]
    SRAM -->|"Warp MMA (S_ij = Q_i K_j^T)"| TC["Tensor Core (989 TFLOP/s)"]
    TC -->|"Online Softmax Rescale"| ACC["Register Accumulator (m_i, l_i, O_i)"]
    ACC -->|"Loop j = 1..T_c"| SRAM
    ACC -->|"Write Final O_i Only Once"| HBM
```

若片上 SRAM 可用容量为 $M$，通过分块融合，HBM 访问复杂度从 $\Theta(Nd + N^2)$ 降至：

$$
\text{HBM IO} = \Theta\!\left(\frac{N^2 d^2}{M}\right)
$$

## 在线 Softmax 与 Triton 内核对比

在线 Softmax 维护当前块的最大值 $m_i$ 与指数和 $l_i$。每当载入新的 $\mathbf{K}_j, \mathbf{V}_j$ 块时，只需用修正因子 $e^{m_i^{\text{old}} - m_i^{\text{new}}}$ 对已有累加器进行重缩放：

```python
import triton
import triton.language as tl

@triton.jit
def flash_attn_fwd_kernel(Q, K, V, Out, stride_n, BLOCK_M: tl.constexpr, BLOCK_N: tl.constexpr):
    # Initialize per-row running max and normalizer in registers
    m_i = tl.full([BLOCK_M], float("-inf"), dtype=tl.float32)
    l_i = tl.zeros([BLOCK_M], dtype=tl.float32)
    acc = tl.zeros([BLOCK_M, 128], dtype=tl.float32)

    q = tl.load(Q)  # Stay resident in SRAM / registers across K, V loop
    for start_n in range(0, stride_n, BLOCK_N):
        k = tl.load(K + start_n)
        v = tl.load(V + start_n)
        scores = tl.dot(q, tl.trans(k)) * 0.0883883476
        # [!code --]
        tl.store(S_hbm_ptr + start_n, scores)  # Naive: materializes N x N to HBM
        # [!code ++]
        m_ij = tl.maximum(m_i, tl.max(scores, axis=1))  # Online softmax in registers
        # [!code ++]
        p = tl.exp(scores - m_ij[:, None])
        # [!code ++]
        alpha = tl.exp(m_i - m_ij)
        # [!code ++]
        l_i = l_i * alpha + tl.sum(p, axis=1)
        # [!code ++]
        acc = acc * alpha[:, None] + tl.dot(p.to(tl.float16), v)
        m_i = m_ij

    tl.store(Out, (acc / l_i[:, None]).to(tl.float16))
```

## 工程权衡与性能对比

| 实现方案 | HBM 读写复杂度 | 峰值算力利用率 (H100 FP16) | 反向传播策略 |
| :--- | :--- | :--- | :--- |
| Standard Attention | $\Theta(Nd + N^2)$ | ~12% – 18% | 缓存完整 $\mathbf{P} \in \mathbb{R}^{N \times N}$ |
| FlashAttention-2 | $\Theta(N^2 d^2 / M)$ | ~35% – 45% | 仅保存 $(m, l)$，反向按块重算 |
| FlashAttention-3 (Warp Spec) | $\Theta(N^2 d^2 / M)$ | ~70% – 75% | TMA 异步拷贝 + WGMMA 流水重叠 |

> **实践建议**：在解码阶段（Decode，$N_q = 1$）由于 Query 长度极短，算术强度仍受限于 KV-Cache 带宽，此时需要配合 FlashDecoding 沿 KV 序列维度切分并行度，才能打满 HBM3 带宽。
