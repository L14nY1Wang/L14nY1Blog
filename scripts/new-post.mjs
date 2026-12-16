#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"

const args = process.argv.slice(2)
const rawSlug = args.find((arg) => !arg.startsWith("--"))

if (!rawSlug) {
  console.error(
    '用法: pnpm new-post <slug> [--mdx] [--title "文章标题"] [--category "技术笔记"]'
  )
  process.exit(1)
}

const slug = rawSlug
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9-_]+/g, "-")
  .replace(/^-+|-+$/g, "")

if (!slug) {
  console.error("无效的 slug，请使用英文字母、数字或连字符。")
  process.exit(1)
}

function getFlag(name) {
  const idx = args.indexOf(`--${name}`)
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith("--")) {
    return args[idx + 1]
  }
  return null
}

const isMdx = args.includes("--mdx")
const ext = isMdx ? "mdx" : "md"
const title = getFlag("title") ?? slug
const category = getFlag("category") ?? "技术笔记"
const today = new Date().toISOString().slice(0, 10)

const postsDir = path.join(process.cwd(), "content", "posts")
fs.mkdirSync(postsDir, { recursive: true })

const existingCount = fs
  .readdirSync(postsDir)
  .filter((f) => f.endsWith(".md") || f.endsWith(".mdx")).length
const docCode = `DOC-${String(existingCount + 1).padStart(3, "0")}`

const targetPath = path.join(postsDir, `${slug}.${ext}`)
if (fs.existsSync(targetPath)) {
  console.error(`文件已存在: ${targetPath}`)
  process.exit(1)
}

const template = `---
title: "${title}"
summary: "在这里填写文章摘要（留空时也会自动提取首段）。"
date: "${today}"
category: "${category}"
tags:
  - AI-Infra
featured: false
draft: false
code: "${docCode}"
---

## 背景与问题

在这里开始撰写正文内容，原生支持 **GFM 表格**、$\\LaTeX$ 公式、Mermaid 架构图与代码高亮。
${
  isMdx
    ? `
<Callout type="spec" title="关键结论">
  在 .mdx 文件中可以直接使用 Callout 与 MetricGrid 等自定义组件。
</Callout>
`
    : ""
}
`

fs.writeFileSync(targetPath, template, "utf8")
console.log(`已创建文章: content/posts/${slug}.${ext}`)
console.log(`访问路径:   /posts/${slug}`)
