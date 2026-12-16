import Link from "next/link"
import { notFound } from "next/navigation"

import { PostCard } from "@/components/post/PostCard"
import { ChamferCard } from "@/components/ui/ChamferCard"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { TechBadge } from "@/components/ui/TechBadge"
import { getDictionary, isLocale, localizePath } from "@/i18n"
import {
  getAllCategories,
  getAllPosts,
  getAllTags,
} from "@/lib/content/posts"
import { formatDate } from "@/lib/utils"

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dict = getDictionary(locale)
  const posts = getAllPosts(locale)
  const categories = getAllCategories(locale)
  const tags = getAllTags(locale)
  const featuredPosts = posts.filter((post) => post.frontmatter.featured)
  const latestPosts = posts.slice(0, 6)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col justify-center gap-5">
          <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-accent-text uppercase">
            {dict.home.eyebrow}
          </p>
          <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
            {dict.home.headline}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {dict.home.subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={localizePath(locale, "/archive")}
              className="cut-sm inline-flex items-center bg-accent px-4 py-2 font-mono text-xs font-semibold tracking-wider text-accent-ink uppercase transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
            >
              {dict.home.exploreArchive}
            </Link>
            <Link
              href={localizePath(locale, "/about")}
              className="inline-flex items-center border border-hairline px-4 py-2 font-mono text-xs tracking-wider text-ink-secondary uppercase transition-colors hover:border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
            >
              {dict.home.aboutLink}
            </Link>
          </div>
        </div>

        <ChamferCard
          cut="md"
          cornerMarks
          indexLabel="SYS.01"
          className="flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-ink-secondary uppercase">
              <span
                aria-hidden="true"
                className="h-2 w-2 animate-pulse rounded-full bg-signal"
              />
              {dict.common.systemOnline}
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                  {dict.home.statsPosts}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-ink">
                  {posts.length}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                  {dict.home.statsTopics}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-ink">
                  {categories.length}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                  {dict.home.statsUpdated}
                </dt>
                <dd className="mt-1 font-mono text-sm text-ink">
                  {posts[0]
                    ? formatDate(posts[0].frontmatter.date, locale)
                    : "—"}
                </dd>
              </div>
            </dl>
          </div>

          <div
            aria-hidden="true"
            className="-mx-5 -mb-5 mt-6 h-2 bg-hazard-stripe"
          />
        </ChamferCard>
      </section>

      {featuredPosts.length > 0 && (
        <section className="mt-12">
          <SectionHeader
            index="01"
            title={dict.home.featuredTitle}
            code="FEATURED"
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {featuredPosts.map((post) => (
              <PostCard
                key={post.slug}
                post={post}
                locale={locale}
                dict={dict}
                featured
              />
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <SectionHeader
          index="02"
          title={dict.home.latestTitle}
          code="LATEST"
          action={
            <Link
              href={localizePath(locale, "/archive")}
              className="font-mono text-xs font-medium tracking-wider text-accent-text uppercase transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
            >
              {dict.home.viewAll}
            </Link>
          }
        />
        {latestPosts.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {latestPosts.map((post) => (
              <PostCard
                key={post.slug}
                post={post}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
        ) : (
          <ChamferCard cut="sm" className="mt-6 font-mono text-sm text-ink-muted">
            {dict.common.noResults}
          </ChamferCard>
        )}
      </section>

      <section className="mt-12">
        <SectionHeader
          index="03"
          title={dict.home.categoriesTitle}
          code="MATRIX"
        />

        <div className="mt-6">
          <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
            {dict.post.category}
          </p>
          {categories.length > 0 ? (
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map(({ category, count }) => (
                <Link
                  key={category}
                  href={localizePath(locale, "/archive")}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                >
                  <ChamferCard
                    interactive
                    cut="sm"
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="font-display text-base font-semibold text-ink">
                      {category}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {count}
                    </span>
                  </ChamferCard>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-3 font-mono text-sm text-ink-muted">
              {dict.common.noResults}
            </p>
          )}
        </div>

        <div className="mt-8">
          <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
            {dict.post.tags}
          </p>
          {tags.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map(({ tag, count }) => (
                <Link
                  key={tag}
                  href={localizePath(
                    locale,
                    `/tags/${encodeURIComponent(tag)}`,
                  )}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                >
                  <TechBadge variant="telemetry">
                    {tag}
                    <span className="text-ink-muted">{count}</span>
                  </TechBadge>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-3 font-mono text-sm text-ink-muted">
              {dict.common.noResults}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
