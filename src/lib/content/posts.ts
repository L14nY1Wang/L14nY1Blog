import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

import { extractHeadingsFromMarkdown } from "@/lib/content/headings"
import { estimateReadingTime } from "@/lib/content/reading-time"
import {
  postFrontmatterSchema,
  type ContentFormat,
  type Post,
  type PostMeta,
  type SearchItem,
  type TocHeading,
} from "@/lib/content/types"

const POSTS_DIRECTORY = path.join(process.cwd(), "content", "posts")
const SUPPORTED_FORMATS: readonly ContentFormat[] = ["mdx", "md"]

function normalizeHeadings(markdown: string): TocHeading[] {
  return extractHeadingsFromMarkdown(markdown).flatMap((heading) =>
    heading.level === 2 || heading.level === 3
      ? [{ id: heading.id, text: heading.text, level: heading.level }]
      : []
  )
}

function toPostMeta({
  slug,
  format,
  frontmatter,
  readingTimeMinutes,
  wordCount,
  headings,
}: Post): PostMeta {
  return {
    slug,
    format,
    frontmatter,
    readingTimeMinutes,
    wordCount,
    headings,
  }
}

function resolvePostFormat(slug: string): ContentFormat | null {
  if (!slug || path.basename(slug) !== slug) return null

  for (const format of SUPPORTED_FORMATS) {
    if (fs.existsSync(path.join(POSTS_DIRECTORY, `${slug}.${format}`))) {
      return format
    }
  }
  return null
}

function extractLeadingH1(markdown: string): { title: string | null; body: string } {
  const match = /^\s*#\s+(.+?)\s*(?:\r?\n|$)/.exec(markdown)
  if (!match) return { title: null, body: markdown }
  return {
    title: match[1].replace(/[*_`~]/g, "").trim(),
    body: markdown.slice(match[0].length).replace(/^\s+/, ""),
  }
}

function extractFallbackSummary(markdown: string): string {
  const withoutCode = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/<[^>]+>/g, " ")

  const blocks = withoutCode
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .filter(
      (block) =>
        block.length > 0 &&
        !block.startsWith("#") &&
        !block.startsWith("|") &&
        !block.startsWith("---")
    )

  const first = (blocks[0] ?? "")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_>#]/g, "")
    .replace(/\s+/g, " ")
    .trim()

  if (!first) return "AI 基础设施技术笔记。"
  return first.length > 140 ? `${first.slice(0, 140).trim()}…` : first
}

function normalizeTags(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean)
  }
  if (typeof raw === "string") {
    return raw
      .split(/[,，]/)
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return []
}

function humanizeSlug(slug: string): string {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) return []

  const slugs = new Set<string>()
  for (const file of fs.readdirSync(POSTS_DIRECTORY)) {
    if (file.endsWith(".mdx")) {
      slugs.add(file.slice(0, -4))
    } else if (file.endsWith(".md")) {
      slugs.add(file.slice(0, -3))
    }
  }
  return Array.from(slugs).sort()
}

export function getPostBySlug(slug: string): Post | null {
  const format = resolvePostFormat(slug)
  if (!format) return null

  const filePath = path.join(POSTS_DIRECTORY, `${slug}.${format}`)
  const raw = fs.readFileSync(filePath, "utf8")
  const { data, content: rawBody } = matter(raw)

  const leading = extractLeadingH1(rawBody)
  const hasExplicitTitle = typeof data.title === "string" && data.title.trim().length > 0
  const body = !hasExplicitTitle && leading.title ? leading.body : rawBody

  const fileMtime = fs.statSync(filePath).mtime.toISOString().slice(0, 10)
  const rawSummary =
    typeof data.summary === "string" && data.summary.trim().length > 0
      ? data.summary.trim()
      : typeof data.description === "string" && data.description.trim().length > 0
        ? data.description.trim()
        : extractFallbackSummary(body)

  const frontmatter = postFrontmatterSchema.parse({
    ...data,
    title: hasExplicitTitle ? data.title.trim() : (leading.title ?? humanizeSlug(slug)),
    summary: rawSummary,
    date: data.date ?? fileMtime,
    category:
      typeof data.category === "string" && data.category.trim().length > 0
        ? data.category.trim()
        : "技术笔记",
    tags: normalizeTags(data.tags),
  })

  const readingStats = estimateReadingTime(body)

  return {
    slug,
    format,
    frontmatter,
    readingTimeMinutes: readingStats.minutes,
    wordCount: readingStats.wordCount,
    headings: normalizeHeadings(body),
    content: body,
  }
}

export function getAllPosts(): PostMeta[] {
  const posts = getAllSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .filter((post) => process.env.NODE_ENV !== "production" || !post.frontmatter.draft)
    .map(toPostMeta)

  return posts.sort(
    (a, b) =>
      b.frontmatter.date.localeCompare(a.frontmatter.date) ||
      a.slug.localeCompare(b.slug)
  )
}

export function getAdjacentPosts(slug: string): {
  prev: PostMeta | null
  next: PostMeta | null
} {
  const posts = getAllPosts()
  const index = posts.findIndex((post) => post.slug === slug)

  if (index === -1) return { prev: null, next: null }

  return {
    prev: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  }
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>()

  for (const post of getAllPosts()) {
    for (const tag of post.frontmatter.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }

  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}

export function getAllCategories(): { category: string; count: number }[] {
  const counts = new Map<string, number>()

  for (const post of getAllPosts()) {
    const category = post.frontmatter.category
    counts.set(category, (counts.get(category) ?? 0) + 1)
  }

  return Array.from(counts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count || a.category.localeCompare(b.category))
}

export function getSearchIndex(): SearchItem[] {
  return getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.frontmatter.title,
    summary: post.frontmatter.summary,
    category: post.frontmatter.category,
    tags: post.frontmatter.tags,
    date: post.frontmatter.date,
    code: post.frontmatter.code,
    headings: post.headings.map((heading) => heading.text),
  }))
}
