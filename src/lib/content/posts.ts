import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { extractHeadingsFromMarkdown } from "@/lib/content/headings";
import { estimateReadingTime } from "@/lib/content/reading-time";
import {
  postFrontmatterSchema,
  type Post,
  type PostMeta,
  type SearchItem,
  type TocHeading,
} from "@/lib/content/types";

const POSTS_DIRECTORY = path.join(process.cwd(), "content", "posts");
const POST_EXTENSION = ".mdx";

function normalizeHeadings(markdown: string): TocHeading[] {
  return extractHeadingsFromMarkdown(markdown).flatMap((heading) =>
    heading.level === 2 || heading.level === 3
      ? [{ id: heading.id, text: heading.text, level: heading.level }]
      : [],
  );
}

function toPostMeta({
  slug,
  frontmatter,
  readingTimeMinutes,
  wordCount,
  headings,
}: Post): PostMeta {
  return { slug, frontmatter, readingTimeMinutes, wordCount, headings };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) return [];

  return fs
    .readdirSync(POSTS_DIRECTORY)
    .filter((file) => file.endsWith(POST_EXTENSION))
    .map((file) => file.slice(0, -POST_EXTENSION.length))
    .sort();
}

export function getPostBySlug(slug: string): Post | null {
  if (!slug || path.basename(slug) !== slug) return null;

  const filePath = path.join(POSTS_DIRECTORY, `${slug}${POST_EXTENSION}`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = postFrontmatterSchema.parse(data);

  const readingStats = estimateReadingTime(content);

  return {
    slug,
    frontmatter,
    readingTimeMinutes: readingStats.minutes,
    wordCount: readingStats.wordCount,
    headings: normalizeHeadings(content),
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  const posts = getAllSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .filter((post) => process.env.NODE_ENV !== "production" || !post.frontmatter.draft)
    .map(toPostMeta);

  return posts.sort(
    (a, b) =>
      b.frontmatter.date.localeCompare(a.frontmatter.date) ||
      a.slug.localeCompare(b.slug),
  );
}

export function getAdjacentPosts(slug: string): {
  prev: PostMeta | null;
  next: PostMeta | null;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? posts[index - 1] : null,
    next: index < posts.length - 1 ? posts[index + 1] : null,
  };
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();

  for (const post of getAllPosts()) {
    for (const tag of new Set(post.frontmatter.tags)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(counts, ([tag, count]) => ({ tag, count })).sort(
    (a, b) => b.count - a.count || a.tag.localeCompare(b.tag),
  );
}

export function getAllCategories(): { category: string; count: number }[] {
  const counts = new Map<string, number>();

  for (const post of getAllPosts()) {
    const { category } = post.frontmatter;
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }

  return Array.from(counts, ([category, count]) => ({ category, count })).sort(
    (a, b) => b.count - a.count || a.category.localeCompare(b.category),
  );
}

export function getSearchIndex(): SearchItem[] {
  return getAllPosts().map((post) => {
    const item: SearchItem = {
      slug: post.slug,
      title: post.frontmatter.title,
      summary: post.frontmatter.summary,
      category: post.frontmatter.category,
      tags: post.frontmatter.tags,
      date: post.frontmatter.date,
      headings: post.headings.map((heading) => heading.text),
    };

    if (post.frontmatter.code !== undefined) {
      item.code = post.frontmatter.code;
    }

    return item;
  });
}
