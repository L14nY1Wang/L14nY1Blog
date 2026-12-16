---
title: "LLM 推理引擎中的 KV-Cache 显存管理与 Chunked Prefill 调度"
summary: "量化分析大语言模型推理中的 KV-Cache 显存占用，剖析分页块表（Paged KV-Cache）如何消除 60% 以上的碎片浪费，并结合 Chunked Prefill 平衡 TTFT 与 TPOT 延迟。"
date: "2026-12-14"
category: "推理与服务"
tags:
  - Inference
  - KV-Cache
  - Scheduling
  - Memory
featured: true
draft: false
code: "DOC-002"
cover: "/images/covers/doc-002-kv-cache.jpg"
---

| 关键指标 | 数值 | 说明 |
| :--- | :--- | :--- |
| Llama-3-70B KV 显存 (B=32, 4K) | `40.0 GiB` | GQA 8 KV Heads, FP16 |
| PagedAttention 碎片率 | `< 4%` | 相比静态预分配降低 60%+ 浪费 |
| 单步 Chunk Token 预算 | `2048 tokens` | 硬约束 Decode 尾延迟（ITL） |

## KV-Cache 显存占用的一阶估算

现代 LLM 推理服务的并发上限，几乎总是由 **KV-Cache 显存容量** 而非模型权重决定。对于一个使用 Grouped-Query Attention (GQA) 的 Decoder-Only 模型，批大小为 $b$、序列长度为 $s$ 时的 KV-Cache 总字节数为：

$$
M_{\text{KV}} = 2 \cdot L \cdot n_{\text{kv}} \cdot d_h \cdot s \cdot b \cdot \text{bytes}
$$

以 Llama-3-70B（$L = 80, n_{\text{kv}} = 8, d_h = 128$，FP16 占 `2 bytes`）为例，单条 `4096` token 序列需要 `1.25 GiB`；当并发 batch 为 `32` 时，仅 KV-Cache 就会吃掉 `40 GiB` HBM。若采用传统静态预分配，由于无法提前预知生成长度，显存内部碎片率往往高达 60% 以上。

## 分页块表与连续批处理调度

借鉴操作系统的虚拟内存分页思想，推理引擎将物理显存切分为固定大小的 Block（如每块 `16` 个 token），为每个请求维护逻辑块到物理块的映射表 `BlockTable`。再配合 **Chunked Prefill**，长提示词的 Prefill 可以被切分并插入 Decode 步中混合执行，显著压低尾延迟（TPOT）：

```mermaid
sequenceDiagram
    participant C as Client Stream
    participant S as Token-Budget Scheduler
    participant B as BlockTable Allocator
    participant G as GPU Worker (PagedAttn)

    C->>S: Enqueue Req (Prompt 4096 tok)
    S->>B: Reserve Physical KV Blocks (Chunk 1: 1024 tok)
    B-->>S: Block IDs [104..167]
    S->>G: Mixed Batch (Decode Tokens + Prefill Chunk 1)
    G-->>S: Emit Next Decode Tokens (Bounded ITL)
    S->>B: Free Completed Blocks / Share Prefix Hash
```

### 混合 Token 预算调度器示例

```python
from dataclasses import dataclass

@dataclass
class SequenceState:
    req_id: str
    remaining_prefill: int
    decoded_tokens: int
    block_ids: list[int]

def build_mixed_batch(
    running_decode: list[SequenceState],
    waiting_prefill: list[SequenceState],
    token_budget: int = 2048,
) -> list[tuple[str, int]]:
    batch: list[tuple[str, int]] = []
    used_tokens = 0

    # 1. Prioritize active decode requests to protect TPOT / ITL SLO
    for seq in running_decode:
        if used_tokens + 1 > token_budget:
            break
        batch.append((seq.req_id, 1))
        used_tokens += 1

    # 2. Fill remaining compute budget with chunked prefill slices
    for seq in waiting_prefill:
        remaining_budget = token_budget - used_tokens  # [!code highlight]
        if remaining_budget <= 0:
            break
        chunk = min(seq.remaining_prefill, remaining_budget)  # [!code highlight]
        batch.append((seq.req_id, chunk))
        used_tokens += chunk

    return batch
```

## 调度策略与 SLO 权衡

| 策略 | 吞吐 (tok/s) | TTFT 表现 | Decode TPOT 抖动 | 适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| Static Batching | 低 | 差（队头阻塞） | 低 | 离线批处理 |
| Prefill-Prioritized Continuous | 中高 | 极佳 | 高（长 Prompt 抢占） | 短上下文对话 |
| Chunked Prefill + Paged KV | 高 | 稳定可控 | 极低（预算硬上限） | 混合长短文在线服务 |
| Prefill-Decode Disaggregation | 最高 | 独立扩缩容 | 零相互干扰 | 大规模多机集群 |

> **工程调优提示**：开启 **Automatic Prefix Caching (APC)** 后，多轮对话与相同 System Prompt 的物理 KV Block 可通过内容哈希直接零拷贝复用，在 Agentic 工作流中常能将 Prefill 计算量削减 50%–80%。
