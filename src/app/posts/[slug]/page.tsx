import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { mdxComponents } from "@/components/mdx/MdxComponents"
import { GiscusComments } from "@/components/post/GiscusComments"
import { ReadingProgress } from "@/components/post/ReadingProgress"
import { TableOfContents } from "@/components/post/TableOfContents"
import { ViewCounter } from "@/components/post/ViewCounter"
import { isGiscusConfigured, siteConfig } from "@/config/site"
import { compileMdx } from "@/lib/content/mdx"
import {
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
} from "@/lib/content/posts"
import { formatDate } from "@/lib/utils"

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (
    !post ||
    (process.env.NODE_ENV === "production" && post.frontmatter.draft)
  ) {
    return {}
  }

  const { frontmatter } = post
  const ogQuery = new URLSearchParams({
    title: frontmatter.title,
    code: frontmatter.code ?? "LOG",
    category: frontmatter.category,
  }).toString()
  const ogImage = `/api/og?${ogQuery}`
  const postUrl = `/posts/${slug}`

  return {
    title: frontmatter.title,
    description: frontmatter.summary,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "zh_CN",
      url: postUrl,
      title: frontmatter.title,
      description: frontmatter.summary,
      publishedTime: frontmatter.date,
      modifiedTime: frontmatter.updated ?? frontmatter.date,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description: frontmatter.summary,
      images: [ogImage],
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
  if (
    !post ||
    (process.env.NODE_ENV === "production" && post.frontmatter.draft)
  ) {
    notFound()
  }

  const { Content, headings } = await compileMdx(post.content, post.format)
  const { prev, next } = getAdjacentPosts(post.slug)
  const { frontmatter } = post

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 sm:py-12">
      <ReadingProgress />

      {/* Breadcrumb inside clean pill bar */}
      <nav
        aria-label="面包屑导航"
        className="inline-flex items-center gap-2 border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted"
      >
        <Link href="/" className="transition-colors hover:text-ink">
          首页
        </Link>
        <span aria-hidden="true">{"//"}</span>
        <Link href="/archive" className="transition-colors hover:text-ink">
          归档
        </Link>
        <span aria-hidden="true">{"//"}</span>
        <span className="text-ink-secondary">{frontmatter.category}</span>
      </nav>

      {/* Solid Mechanical Dossier Header + CAD Blueprint Cover */}
      <header className="cut-md relative mt-5 overflow-hidden border border-strong/70 bg-surface dark:border-hairline">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-6 h-[3px] w-16 bg-strong dark:bg-accent"
        />
        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bg-accent px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.14em] text-accent-ink">
              {frontmatter.code ?? "LOG"}
            </span>
            <span className="border border-hairline bg-canvas px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
              {frontmatter.category}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl leading-[1.24] font-bold tracking-tight text-ink sm:text-4xl lg:text-[40px]">
            {frontmatter.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-[1.8] text-ink-secondary sm:text-[17px]">
            {frontmatter.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-hairline pt-4 font-mono text-xs text-ink-muted">
            <span>发布于 {formatDate(frontmatter.date)}</span>
            {frontmatter.updated && (
              <span>更新于 {formatDate(frontmatter.updated)}</span>
            )}
            <span>约 {post.readingTimeMinutes} 分钟阅读</span>
            <span>{post.wordCount} 字</span>
            <ViewCounter slug={post.slug} label="阅读" />
          </div>
        </div>

        {frontmatter.cover && (
          <div className="relative aspect-[21/9] w-full overflow-hidden border-t border-hairline bg-[#EFF1F4] dark:bg-[#101216]">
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
              className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-accent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-accent"
            />
            <span className="absolute bottom-3 left-3 border border-hairline bg-canvas/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-ink-secondary">
              SCHEMATIC {"//"} {frontmatter.code ?? "SPEC"}
            </span>
          </div>
        )}
      </header>

      {/* Solid Distraction-Free Document Reading Sheet + Sticky TOC */}
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_248px]">
        <div className="min-w-0 space-y-8">
          <div className="relative border border-hairline bg-surface p-6 sm:p-10 lg:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-strong/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-strong/40"
            />

            <article className="prose-endfield max-w-[72ch]">
              <Content components={mdxComponents} />
            </article>

            {frontmatter.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-hairline pt-6">
                <span className="mr-1 font-mono text-xs text-ink-muted">
                  TAGS {"//"}
                </span>
                {frontmatter.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${encodeURIComponent(tag)}`}
                    className="border border-hairline bg-canvas/70 px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {(prev || next) && (
            <nav
              aria-label="上下篇导航"
              className="grid gap-4 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  href={`/posts/${prev.slug}`}
                  className="group cut-sm block border border-hairline bg-surface p-5 transition-colors hover:border-strong"
                >
                  <p className="font-mono text-[11px] text-ink-muted">
                    PREV {"//"} 上一篇
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-ink transition-colors group-hover:text-accent-text">
                    {prev.frontmatter.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
              {next && (
                <Link
                  href={`/posts/${next.slug}`}
                  className="group cut-sm block border border-hairline bg-surface p-5 transition-colors hover:border-strong sm:text-right"
                >
                  <p className="font-mono text-[11px] text-ink-muted">
                    NEXT {"//"} 下一篇
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-ink transition-colors group-hover:text-accent-text">
                    {next.frontmatter.title}
                  </p>
                </Link>
              )}
            </nav>
          )}

          {(isGiscusConfigured() || process.env.NODE_ENV !== "production") && (
            <div className="border border-hairline bg-surface p-6 sm:p-8">
              <GiscusComments />
            </div>
          )}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-28 border border-hairline bg-surface p-5">
            <TableOfContents
              headings={headings}
              title="目录 // TOC"
              backToTopLabel="返回顶部"
            />
          </div>
        </aside>
      </div>
    </div>
  )
}
