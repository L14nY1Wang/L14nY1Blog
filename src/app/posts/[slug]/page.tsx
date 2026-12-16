import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { mdxComponents } from "@/components/mdx/MdxComponents"
import { GiscusComments } from "@/components/post/GiscusComments"
import { ReadingProgress } from "@/components/post/ReadingProgress"
import { TableOfContents } from "@/components/post/TableOfContents"
import { ViewCounter } from "@/components/post/ViewCounter"
import { compileMdx } from "@/lib/content/mdx"
import {
  getAdjacentPosts,
  getAllSlugs,
  getPostBySlug,
} from "@/lib/content/posts"
import { formatDate } from "@/lib/utils"

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}

  const { frontmatter } = post
  const ogQuery = new URLSearchParams({
    title: frontmatter.title,
    code: frontmatter.code ?? "LOG",
    category: frontmatter.category,
  }).toString()

  return {
    title: frontmatter.title,
    description: frontmatter.summary,
    openGraph: {
      images: [
        {
          url: `/api/og?${ogQuery}`,
          width: 1200,
          height: 630,
        },
      ],
    },
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const { Content, headings } = await compileMdx(post.content)
  const { prev, next } = getAdjacentPosts(post.slug)
  const { frontmatter } = post

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <ReadingProgress />

      {/* Quiet breadcrumb */}
      <nav aria-label="面包屑导航" className="flex items-center gap-2 text-xs text-ink-muted">
        <Link href="/" className="transition-colors hover:text-ink">
          首页
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/archive" className="transition-colors hover:text-ink">
          归档
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink-secondary">{frontmatter.category}</span>
      </nav>

      {/* Spacious Editorial Header */}
      <header className="mt-6 max-w-4xl">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
          <span className="font-medium text-accent-text">
            {frontmatter.category}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={frontmatter.date} className="font-mono">
            {formatDate(frontmatter.date)}
          </time>
          {frontmatter.updated && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono">
                更新于 {formatDate(frontmatter.updated)}
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>约 {post.readingTimeMinutes} 分钟阅读</span>
          <span aria-hidden="true">·</span>
          <ViewCounter slug={post.slug} label="阅读" />
        </div>

        <h1 className="mt-4 font-display text-3xl leading-[1.22] font-bold tracking-tight text-ink sm:text-4xl lg:text-[42px]">
          {frontmatter.title}
        </h1>

        <p className="mt-5 text-base leading-[1.8] text-ink-secondary sm:text-lg">
          {frontmatter.summary}
        </p>
      </header>

      {/* Bespoke CAD Cover Blueprint */}
      {frontmatter.cover && (
        <div className="relative mt-9 aspect-[21/9] w-full overflow-hidden border border-hairline bg-[#EFF1F4] dark:bg-[#101216]">
          <Image
            src={frontmatter.cover}
            alt={frontmatter.title}
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover dark:brightness-90 dark:contrast-110"
            priority
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-accent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-accent"
          />
          {frontmatter.code && (
            <span className="absolute right-3 bottom-3 bg-canvas/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-ink-secondary">
              FIG · {frontmatter.code}
            </span>
          )}
        </div>
      )}

      {/* Reading Grid */}
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px] xl:gap-16">
        <div className="min-w-0">
          <article className="prose-endfield max-w-[72ch]">
            <Content components={mdxComponents} />
          </article>

          {frontmatter.tags.length > 0 && (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-hairline pt-6">
              {frontmatter.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${encodeURIComponent(tag)}`}
                  className="bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:bg-accent hover:text-accent-ink"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {(prev || next) && (
            <nav
              aria-label="上下篇导航"
              className="mt-10 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  href={`/posts/${prev.slug}`}
                  className="group block border border-hairline bg-surface p-5 transition-colors hover:border-strong"
                >
                  <p className="text-xs text-ink-muted">上一篇</p>
                  <p className="mt-1.5 font-display text-base font-semibold text-ink transition-colors group-hover:text-accent-text">
                    {prev.frontmatter.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
              {next && (
                <Link
                  href={`/posts/${next.slug}`}
                  className="group block border border-hairline bg-surface p-5 transition-colors hover:border-strong sm:text-right"
                >
                  <p className="text-xs text-ink-muted">下一篇</p>
                  <p className="mt-1.5 font-display text-base font-semibold text-ink transition-colors group-hover:text-accent-text">
                    {next.frontmatter.title}
                  </p>
                </Link>
              )}
            </nav>
          )}

          <div className="mt-14">
            <GiscusComments />
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents
              headings={headings}
              title="目录"
              backToTopLabel="返回顶部"
            />
          </div>
        </aside>
      </div>
    </div>
  )
}
