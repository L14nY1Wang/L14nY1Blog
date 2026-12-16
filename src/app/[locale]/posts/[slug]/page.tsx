import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { mdxComponents } from "@/components/mdx/MdxComponents"
import { GiscusComments } from "@/components/post/GiscusComments"
import { ReadingProgress } from "@/components/post/ReadingProgress"
import { TableOfContents } from "@/components/post/TableOfContents"
import { ViewCounter } from "@/components/post/ViewCounter"
import { ChamferCard } from "@/components/ui/ChamferCard"
import { TechBadge } from "@/components/ui/TechBadge"
import { locales } from "@/config/site"
import { getDictionary, isLocale, localizePath } from "@/i18n"
import { compileMdx } from "@/lib/content/mdx"
import {
  getAdjacentPosts,
  getAllSlugs,
  getPostBySlug,
} from "@/lib/content/posts"
import { formatDate } from "@/lib/utils"

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllSlugs().map((slug) => ({ locale, slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}

  const post = getPostBySlug(slug, locale)
  if (!post) return {}

  const { frontmatter } = post
  const ogQuery = new URLSearchParams({
    title: frontmatter.title,
    code: frontmatter.code ?? "LOG",
    category: frontmatter.category,
    locale,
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
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()

  const post = getPostBySlug(slug, locale)
  if (!post) notFound()

  const { Content, headings } = await compileMdx(post.content)
  const dict = getDictionary(locale)
  const { prev, next } = getAdjacentPosts(post.slug, locale)
  const { frontmatter } = post

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <ReadingProgress />

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted"
      >
        <Link
          href={localizePath(locale, "/")}
          className="transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
        >
          {dict.nav.home}
        </Link>
        <span aria-hidden="true">{"//"}</span>
        <Link
          href={localizePath(locale, "/archive")}
          className="transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
        >
          {dict.nav.archive}
        </Link>
        <span aria-hidden="true">{"//"}</span>
        <span className="text-ink-secondary">{frontmatter.category}</span>
      </nav>

      <header className="cut-md relative mt-6 overflow-hidden border border-strong/60 bg-surface dark:border-hairline">
        <div className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <TechBadge variant="accent">
              {frontmatter.code ?? "LOG"}
            </TechBadge>
            <TechBadge>{frontmatter.category}</TechBadge>
          </div>

          <h1 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
            {frontmatter.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {frontmatter.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-hairline pt-4 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
            <span>
              {dict.post.publishedAt}:{" "}
              {formatDate(frontmatter.date, locale)}
            </span>
            {frontmatter.updated && (
              <span>
                {dict.post.updatedAt}:{" "}
                {formatDate(frontmatter.updated, locale)}
              </span>
            )}
            <span>
              {dict.post.readingTime}: {post.readingTimeMinutes}{" "}
              {dict.common.minRead}
            </span>
            <span>
              {post.wordCount} {dict.common.words}
            </span>
            <ViewCounter slug={post.slug} label={dict.common.views} />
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
            <span className="absolute bottom-3 left-3 border border-hairline bg-canvas/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] text-ink-secondary uppercase">
              SCHEMATIC {"//"} {frontmatter.code ?? "SPEC"}
            </span>
          </div>
        )}
      </header>

      {post.isFallback && (
        <div className="mt-6 border border-l-4 border-hairline border-l-accent bg-surface p-4">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent-text uppercase">
            {dict.post.fallbackTitle}
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            {dict.post.fallbackBody}
          </p>
          <Link
            href={localizePath(post.sourceLocale, `/posts/${post.slug}`)}
            className="mt-2 inline-flex font-mono text-xs text-accent-text underline underline-offset-4 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
          >
            {post.sourceLocale.toUpperCase()} {"//"} {dict.common.readMore}
          </Link>
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0">
          <article className="prose-endfield max-w-[72ch]">
            <Content components={mdxComponents} />
          </article>

          {frontmatter.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                {dict.post.tags}
              </span>
              {frontmatter.tags.map((tag) => (
                <Link
                  key={tag}
                  href={localizePath(
                    locale,
                    `/tags/${encodeURIComponent(tag)}`,
                  )}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                >
                  <TechBadge variant="telemetry">{tag}</TechBadge>
                </Link>
              ))}
            </div>
          )}

          {(prev || next) && (
            <nav
              aria-label="Post navigation"
              className="mt-12 grid gap-4 sm:grid-cols-2"
            >
              {prev && (
                <Link
                  href={localizePath(locale, `/posts/${prev.slug}`)}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                >
                  <ChamferCard interactive cut="sm" className="h-full">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
                      {dict.post.prevPost}
                    </p>
                    <p className="mt-2 font-display text-base font-semibold text-ink">
                      {prev.frontmatter.title}
                    </p>
                  </ChamferCard>
                </Link>
              )}
              {next && (
                <Link
                  href={localizePath(locale, `/posts/${next.slug}`)}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text sm:text-right"
                >
                  <ChamferCard interactive cut="sm" className="h-full">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
                      {dict.post.nextPost}
                    </p>
                    <p className="mt-2 font-display text-base font-semibold text-ink">
                      {next.frontmatter.title}
                    </p>
                  </ChamferCard>
                </Link>
              )}
            </nav>
          )}

          <div className="mt-14">
            <GiscusComments
              locale={locale}
              title={dict.post.commentsTitle}
              unconfiguredMessage={dict.post.giscusUnconfigured}
            />
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents
              headings={headings}
              title={dict.post.toc}
              backToTopLabel={dict.post.backToTop}
            />
          </div>
        </aside>
      </div>
    </div>
  )
}
