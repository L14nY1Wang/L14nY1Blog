import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/config/site";
import {
  postFrontmatterSchema,
  type Post,
  type PostMeta,
  type SearchItem,
} from "./types";
import { estimateReadingTime } from "./reading-time";
import { extractHeadingsFromMarkdown } from "./headings";

const CONTENT_DIR = path.join(process.cwd(), "content", "posts");
const LOCALES: readonly Locale[] = ["zh", "en"];

function loadLocale(locale: Locale): Map<string, Post> {
  const posts = new Map<string, Post>();
  const dir = path.join(CONTENT_DIR, locale);
  if (!fs.existsSync(dir)) return posts;

  for (const entry of fs.readdirSync(dir)) {
    if (!entry.endsWith(".mdx") && !entry.endsWith(".md")) continue;

    const raw = fs.readFileSync(path.join(dir, entry), "utf8");
    const { data, content } = matter(raw);
    const frontmatter = postFrontmatterSchema.parse(data);
    const slug = entry.replace(/\.mdx?$/, "");
    const { wordCount, minutes } = estimateReadingTime(content);

    posts.set(slug, {
      slug,
      locale,
      sourceLocale: locale,
      isFallback: false,
      availableLocales: [],
      frontmatter,
      readingTimeMinutes: minutes,
      wordCount,
      headings: extractHeadingsFromMarkdown(content),
      content,
    });
  }

  return posts;
}

function loadAll(): Map<Locale, Map<string, Post>> {
  return new Map(LOCALES.map((locale) => [locale, loadLocale(locale)]));
}

function resolvePost(
  all: Map<Locale, Map<string, Post>>,
  slug: string,
  locale: Locale,
): Post | null {
  const availableLocales = LOCALES.filter((l) => all.get(l)?.has(slug));
  if (availableLocales.length === 0) return null;

  const order = [locale, ...LOCALES.filter((l) => l !== locale)];
  for (const source of order) {
    const post = all.get(source)?.get(slug);
    if (!post) continue;
    if (process.env.NODE_ENV === "production" && post.frontmatter.draft) {
      continue;
    }
    return {
      ...post,
      locale,
      sourceLocale: source,
      isFallback: source !== locale,
      availableLocales,
    };
  }

  return null;
}

export function getAllSlugs(): string[] {
  const all = loadAll();
  const slugs = new Set<string>();
  for (const posts of all.values()) {
    for (const slug of posts.keys()) slugs.add(slug);
  }
  return [...slugs];
}

export function getPostBySlug(slug: string, locale: Locale): Post | null {
  return resolvePost(loadAll(), slug, locale);
}

export function getAllPosts(locale: Locale): PostMeta[] {
  const all = loadAll();
  const slugs = new Set<string>();
  for (const posts of all.values()) {
    for (const slug of posts.keys()) slugs.add(slug);
  }
  const result: PostMeta[] = [];
  for (const slug of slugs) {
    const post = resolvePost(all, slug, locale);
    if (!post) continue;
    const {
      slug: postSlug,
      locale: postLocale,
      sourceLocale,
      isFallback,
      availableLocales,
      frontmatter,
      readingTimeMinutes,
      wordCount,
      headings,
    } = post;
    result.push({
      slug: postSlug,
      locale: postLocale,
      sourceLocale,
      isFallback,
      availableLocales,
      frontmatter,
      readingTimeMinutes,
      wordCount,
      headings,
    });
  }
  return result.sort(
    (a, b) =>
      b.frontmatter.date.localeCompare(a.frontmatter.date) ||
      a.slug.localeCompare(b.slug),
  );
}

export function getAdjacentPosts(
  slug: string,
  locale: Locale,
): { prev: PostMeta | null; next: PostMeta | null } {
  const posts = getAllPosts(locale);
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: posts[index - 1] ?? null,
    next: posts[index + 1] ?? null,
  };
}

export function getAllTags(locale: Locale): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts(locale)) {
    for (const tag of post.frontmatter.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getAllCategories(
  locale: Locale,
): { category: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts(locale)) {
    const category = post.frontmatter.category;
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count || a.category.localeCompare(b.category));
}

export function getSearchIndex(locale: Locale): SearchItem[] {
  return getAllPosts(locale).map((post) => ({
    slug: post.slug,
    title: post.frontmatter.title,
    summary: post.frontmatter.summary,
    category: post.frontmatter.category,
    tags: post.frontmatter.tags,
    date: post.frontmatter.date,
    code: post.frontmatter.code,
    sourceLocale: post.sourceLocale,
    isFallback: post.isFallback,
    headings: post.headings.map((heading) => heading.text),
  }));
}
