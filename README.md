# L14nY1 · AI 基础设施技术笔记

> 融合《明日方舟：终末地》工业工程美学与克制编辑排版（Awwwards 风格）的个人 AI Infra 技术博客。

基于 **Next.js 16 (App Router)**、**React 19**、**Tailwind CSS v4**、**TypeScript** 与 **MDX** 构建，原生适配 Vercel 部署。

## 核心特性

- **终末地双主题工程美学**：默认冷白工程图纸（浅色），一键无闪烁切换深色战术终端；搭配微弱地形等高线背景、八角干员徽章头像与文章专属等轴测 CAD 硬件蓝图封面。
- **克制编辑排版**：高辨识度层级字号、充裕留白、下划线分类导航、清爽的个人侧栏与长文阅读体验（`72ch` 栏宽 + 粘性 TOC + 顶部阅读进度条）。
- **AI Infra 写作增强**：KaTeX 数学公式、Shiki 双主题语法高亮（行号 / Diff / 一键复制）、随主题联动重绘的 Mermaid 架构图、`<Callout />` 与 `<MetricGrid />` 指标面板。
- **全站检索与互动**：`Cmd+K` / `Ctrl+K` 终端命令面板、Giscus 双主题评论、Upstash Redis 阅读量统计（本地无环境变量自动降级为内存计数）。
- **SEO 与订阅**：动态 `/api/og` 工程卡片封面、`/rss.xml`、`/sitemap.xml` 与 `/robots.txt`。

## 本地开发

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm build
```

## 写作指南

直接把普通 Markdown（`.md`）或 `.mdx` 文件放入 `content/posts/` 目录，文件名即路由 slug（访问路径为 `/posts/<slug>`）：

- **`.md`（原生标准 Markdown）**：可直接拖入 Typora / Obsidian 等工具写好的笔记，正文里裸写 `延迟 < 10ms`、`{x}` 或 `<!-- 注释 -->` 均不会报错，且完整支持公式、Mermaid 与代码高亮。
- **`.mdx`（增强模式）**：额外支持 `<Callout />`、`<MetricGrid />` 等自定义 React 组件。
- **Frontmatter 自动兜底**：未写全头部元信息时，自动提取 `# 一级标题` 作标题、首段作摘要、文件修改日期作发布时间、默认分类为「技术笔记」；支持 `description` 作为 `summary` 别名。

也可以使用内置脚本一键创建模板：

```bash
pnpm new-post my-topic --title "文章标题" --category "推理与服务"
pnpm new-post my-mdx-topic --mdx
```

完整 Frontmatter 字段参考：

```mdx
---
title: "文章标题"
summary: "文章摘要"
date: "2026-12-16"
updated: "2026-12-16"
category: "算子与硬件"
tags: ["CUDA", "Roofline"]
featured: true
draft: false
code: "DOC-004"
cover: "/images/covers/doc-001-flashattention.jpg"
---
```

内置 MDX 组件：
- `<Callout type="note | tip | warning | spec" title="标题">...</Callout>`
- `<MetricGrid columns={3} items={[{ label, value, unit, delta }]} />`

## 环境变量与 Vercel 部署

复制 `.env.example` 为 `.env.local` 按需配置（除 `NEXT_PUBLIC_SITE_URL` 外均为可选，未配置时优雅降级）：

- `NEXT_PUBLIC_SITE_URL`：站点正式域名
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`：阅读量持久化（Upstash Redis）
- `NEXT_PUBLIC_GISCUS_REPO` / `REPO_ID` / `CATEGORY` / `CATEGORY_ID`：GitHub Discussions 评论

推送至 GitHub 后在 Vercel 导入仓库即可零配置部署。
