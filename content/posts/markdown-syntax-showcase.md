---
title: "Markdown 排版与语法渲染全览（DOC-000）"
summary: "完整展示本博客对标准 Markdown 的渲染效果，涵盖标题目录、文本样式、列表与任务清单、引用块、规格表格、LaTeX 数学公式、Shiki 代码高亮与 Diff、以及 Mermaid 工程架构图。"
date: "2026-12-01"
category: "使用指南"
tags:
  - Markdown
  - Guide
  - Typography
featured: false
draft: false
code: "DOC-000"
cover: "/images/covers/doc-001-flashattention.jpg"
---

> **文档说明 // DOC-000**：本文是一份纯标准 Markdown（`.md`）样式基准文档，用于集中检验博客对各类 Markdown 语法的渲染表现，也可作为日后写新文章时的语法速查模板。

## 标题层级与文本样式

正文支持常规富文本排版，包括 **粗体强调**、*斜体注释*、***粗斜体***、~~删除线标记~~，以及行内代码片段如 `pnpm new-post my-slug` 与 `torch.compile()`。

在纯 `.md` 模式下，正文可以直接书写 `<`、`>`、`{}` 等符号而不会触发 JSX 报错，例如：当单步解码延迟 < 15ms 且配置 `{batch_size: 32, kv_dtype: "fp8"}` 时，吞吐与尾延迟可同时满足 SLO。

- 站内链接示例：[查看文章归档](/archive) · [关于作者](/about)
- 站外链接示例：[Next.js 官方文档](https://nextjs.org/docs)（自动新标签页打开）

### 三级标题会自动收录进右侧目录

所有 `##`（二级标题）与 `###`（三级标题）都会自动生成锚点并同步至右侧粘性目录（TOC），悬停标题右侧会浮现 `#` 锚点符号，滚动页面时目录高亮会实时联动。

---

## 列表与任务清单

### 无序与有序列表

- 第一级条目（采用终末地警示黄方形标点）
  - 嵌套子条目 A：支持多层级缩进与行内 `code` 混排
  - 嵌套子条目 B：支持 **加粗** 与行内公式 $\mathcal{O}(N \log N)$
- 第二级条目：与正文保持舒适行距

1. 在 `content/posts/` 目录下新建 `.md` 文件（或运行 `pnpm new-post <slug>`）
2. 编写正文内容（Frontmatter 可选，缺省字段会自动推断）
3. 提交 Git 并推送，Vercel 自动完成静态预渲染与发布

### GFM 任务清单

- [x] 支持原生 `.md` 与 `.mdx` 双格式共存
- [x] 支持 KaTeX 行内与块级公式渲染
- [x] 支持 Shiki 行号、Diff 对比与一键复制
- [x] 支持 Mermaid 架构图双主题适配与全屏放大
- [ ] 按需接入 Upstash Redis 与 GitHub Discussions 评论

---

## 引用块样式

> 普通的引用块自带左侧 3px 终末地警示黄竖条与微灰纸面衬底，适合摘录论文结论、系统设计原则或注意事项。

> **工程提示 // TIP**：如果在 `.md` 文件里完全省略 Frontmatter，系统会自动取首个 `# 一级标题` 作文章标题、首段文字作摘要、文件修改日期作发布时间，并归入「技术笔记」分类。

---

## 规格参数表格（SPEC // MATRIX）

Markdown 标准表格会自动渲染为带深色表头、斑马纹与等宽数字对齐的工业规格参数表：

| 语法模块 | 文件支持 | 核心特性 | 视觉风格 |
| :--- | :--- | :--- | :--- |
| 数学公式 | `.md` / `.mdx` | `remark-math` + `rehype-katex` | 溢出可横向滚动 |
| 代码块 | `.md` / `.mdx` | Shiki 双主题、行号、Diff、复制 | 浅/深色自适应工程编辑器 |
| 架构图 | `.md` / `.mdx` | Mermaid 动态双主题 + `ZOOM` 灯箱 | 点阵 CAD 蓝图画板 |
| 表格 | `.md` / `.mdx` | GFM 表格、`tabular-nums` | 上下 2px 实线 + 深色表头 |

---

## LaTeX 数学公式（KaTeX）

行内公式示例：注意力缩放因子为 $\frac{1}{\sqrt{d_k}}$，FP16 算术强度定义为 $I = \text{FLOPs} / \text{Bytes}$。

多行对齐块级公式（`aligned`）：

$$
\begin{aligned}
\mathbf{S} &= \frac{\mathbf{Q}\mathbf{K}^\top}{\sqrt{d_k}} \in \mathbb{R}^{N \times N} \\
\mathbf{P} &= \operatorname{softmax}(\mathbf{S}) = \frac{\exp(S_{ij} - m_i)}{\sum_k \exp(S_{ik} - m_i)} \\
\mathbf{O} &= \mathbf{P}\mathbf{V} \in \mathbb{R}^{N \times d_v}
\end{aligned}
$$

矩阵排版示例：

$$
\mathbf{A} = \begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{bmatrix}
$$

---

## 代码块：高亮、Diff 与重点行

### Python Diff 对比（`# [!code --]` / `# [!code ++]`）

```python
import torch

def scaled_dot_product(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor) -> torch.Tensor:
    scale = q.shape[-1] ** -0.5
    # [!code --]
    scores = torch.matmul(q, k.transpose(-2, -1)) * scale
    # [!code --]
    attn = torch.softmax(scores, dim=-1)
    # [!code --]
    return torch.matmul(attn, v)
    # [!code ++]
    return torch.nn.functional.scaled_dot_product_attention(q, k, v, scale=scale)
```

### TypeScript 重点行高亮（`// [!code highlight]`）

```ts
export interface ClusterNode {
  id: string
  gpus: number
  interconnect: "NVLink" | "InfiniBand" | "RoCEv2"
}

export function totalBandwidthGBs(nodes: ClusterNode[]): number {
  return nodes.reduce((sum, node) => {
    const perGpu = node.interconnect === "NVLink" ? 900 : 50 // [!code highlight]
    return sum + node.gpus * perGpu // [!code highlight]
  }, 0)
}
```

### Bash 终端命令

```bash
# 新建一篇纯 Markdown 文章并启动本地预览
pnpm new-post my-first-note --title "我的第一篇 AI Infra 笔记" --category "推理与服务"
pnpm dev
```

---

## Mermaid 架构图（CAD 蓝图画板）

点击图表右上角的 **`ZOOM`** 按钮即可在全屏灯箱中查看矢量细节。

### 流程图（Flowchart）：Markdown 到页面渲染管线

```mermaid
flowchart LR
    MD["content/posts/*.md"] -->|"gray-matter + Fallback"| META["PostMeta & Search Index"]
    MD -->|"remark-gfm + remark-math"| AST["Unified HAST"]
    AST -->|"rehype-katex + Shiki + Mermaid"| PAGE["Static SSG Page"]
    META -->|"14W Activity"| HEATMAP["Sidebar Update Heatmap"]
```

### 时序图（Sequence Diagram）：读者访问与互动链路

```mermaid
sequenceDiagram
    participant U as Reader Browser
    participant N as Next.js Static Edge
    participant R as Views API (Redis)
    participant G as GitHub Discussions

    U->>N: GET /posts/markdown-syntax-showcase
    N-->>U: Prerendered HTML + CAD Assets
    U->>R: POST /api/views/markdown-syntax-showcase
    R-->>U: Increment & Return View Count
    U->>G: Load Giscus Comments (Theme Synced)
```

---

## 图片嵌入示例

标准 Markdown 图片语法 `![描述](/images/...)` 可直接引用 `public/` 下的静态资源：

![Paged KV-Cache 架构示意图](/images/covers/doc-002-kv-cache.jpg)
