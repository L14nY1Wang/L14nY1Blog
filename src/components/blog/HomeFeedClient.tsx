"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { LeadDispatchCard } from "@/components/blog/LeadDispatchCard";
import { TechBadge } from "@/components/ui/TechBadge";
import type { Locale } from "@/config/site";
import { localizePath, type Dictionary } from "@/i18n";
import type { PostMeta } from "@/lib/content/types";
import { cn, formatDate } from "@/lib/utils";

interface HomeFeedClientProps {
  posts: PostMeta[];
  categories: { category: string; count: number }[];
  locale: Locale;
  dict: Dictionary;
}

export function HomeFeedClient({
  posts,
  categories,
  locale,
  dict,
}: HomeFeedClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const filtered =
    activeCategory === "ALL"
      ? posts
      : posts.filter((p) => p.frontmatter.category === activeCategory);

  return (
    <section>
      <div className="space-y-3 border-b border-hairline pb-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="border border-strong/50 bg-elevated px-2 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-ink">
              SYSTEM LOG {"//"} DISPATCHES
            </span>
            <span className="border border-hairline bg-surface px-2 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-ink-muted">
              TOTAL ENTRIES: {String(filtered.length).padStart(2, "0")}
            </span>
          </div>
          <span className="hidden bg-strong px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-canvas sm:inline-flex dark:bg-elevated dark:text-ink">
            CYCLE: 2026 {"//"} REV: 2.0
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {["ALL", ...categories.map((item) => item.category)].map(
            (category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  aria-label={category === "ALL" ? dict.common.all : undefined}
                  className={cn(
                    "cut-sm cursor-pointer border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                    active
                      ? "border-strong bg-accent font-semibold text-accent-ink"
                      : "border-hairline bg-surface text-ink-secondary hover:border-strong hover:text-ink"
                  )}
                >
                  {category}
                </button>
              );
            }
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-5 border border-dashed border-hairline bg-surface px-6 py-14 text-center font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          {dict.common.noResults}
        </div>
      ) : (
        <>
          <div className="mt-5">
            <LeadDispatchCard
              post={filtered[0]}
              locale={locale}
              dict={dict}
              indexNumber="01"
            />
          </div>

          {filtered.length > 1 && (
            <div className="mt-5 space-y-3">
              {filtered.slice(1).map((post, idx) => {
                const { frontmatter } = post;
                const href = localizePath(locale, `/posts/${post.slug}`);

                return (
                  <Link
                    key={post.slug}
                    href={href}
                    className="group relative flex flex-col gap-4 border border-hairline bg-surface p-4 pl-5 transition-colors hover:border-strong sm:flex-row sm:items-center"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1 bg-strong/25 transition-colors group-hover:bg-accent"
                    />

                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border border-hairline bg-[#EFF1F4] dark:bg-[#101216] sm:w-44">
                      {frontmatter.cover ? (
                        <Image
                          src={frontmatter.cover}
                          alt={frontmatter.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 176px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] dark:brightness-90 dark:contrast-110"
                        />
                      ) : null}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="leading-snug">
                        <span className="mr-2 font-mono text-xs font-bold text-accent-text">
                          {String(idx + 2).padStart(2, "0")} {"//"}
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-ink transition-colors group-hover:text-accent-text">
                          {frontmatter.title}
                        </span>
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                        <time dateTime={frontmatter.date}>
                          {formatDate(frontmatter.date, locale)}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>
                          {post.readingTimeMinutes} {dict.common.minRead}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{frontmatter.category}</span>
                        {post.isFallback && (
                          <TechBadge variant="telemetry">FALLBACK</TechBadge>
                        )}
                      </div>

                      <p className="mt-2 text-xs sm:text-sm text-ink-secondary line-clamp-2">
                        {frontmatter.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-center">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {frontmatter.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="border border-hairline bg-elevated px-1.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ink-muted"
                          >
                            [{tag}]
                          </span>
                        ))}
                      </div>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-accent-text group-hover:translate-x-1 transition-all"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </>
      )}

      <Link
        href={localizePath(locale, "/archive")}
        className="group/archive cut-sm mt-6 flex items-center justify-between gap-4 border border-hairline bg-surface px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:border-strong hover:bg-elevated"
      >
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{dict.home.viewAll}</span>
          <span aria-hidden="true" className="text-ink-muted">
            {"//"}
          </span>
          <span className="text-ink-muted">
            {dict.archive.totalPosts}: {String(posts.length).padStart(2, "0")}
          </span>
        </span>
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-ink-muted transition-all group-hover/archive:translate-x-1 group-hover/archive:text-accent-text"
        />
      </Link>
    </section>
  );
}
