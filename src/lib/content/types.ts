import { z } from "zod"

export type ContentFormat = "md" | "mdx"

const dateSchema = z.coerce
  .date()
  .transform((value) => value.toISOString().slice(0, 10))

export const postFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  date: dateSchema,
  updated: dateSchema.optional(),
  category: z.string().min(1),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  code: z.string().optional(),
  series: z.string().optional(),
  cover: z.string().optional(),
})

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>

export type TocHeading = {
  id: string
  text: string
  level: 2 | 3
}

export type PostMeta = {
  slug: string
  format: ContentFormat
  frontmatter: PostFrontmatter
  readingTimeMinutes: number
  wordCount: number
  headings: TocHeading[]
}

export type Post = PostMeta & {
  content: string
}

export type SearchItem = {
  slug: string
  title: string
  summary: string
  category: string
  tags: string[]
  date: string
  code?: string
  headings: string[]
}
