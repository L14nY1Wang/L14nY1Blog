import { z } from "zod";
import type { Locale } from "@/config/site";

export const postFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  date: z.coerce.date().transform((d) => d.toISOString().slice(0, 10)),
  updated: z
    .coerce
    .date()
    .transform((d) => d.toISOString().slice(0, 10))
    .optional(),
  category: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  code: z.string().optional(),
  series: z.string().optional(),
  cover: z.string().optional(),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;

export type TocHeading = { id: string; text: string; level: 2 | 3 };

export type PostMeta = {
  slug: string;
  locale: Locale;
  sourceLocale: Locale;
  isFallback: boolean;
  availableLocales: Locale[];
  frontmatter: PostFrontmatter;
  readingTimeMinutes: number;
  wordCount: number;
  headings: TocHeading[];
};

export type Post = PostMeta & { content: string };

export type SearchItem = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  date: string;
  code?: string;
  sourceLocale: Locale;
  isFallback: boolean;
  headings: string[];
};
