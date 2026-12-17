import Link from "next/link"

import { siteConfig } from "@/config/site"

export function Footer() {
  return (
    <footer className="mt-16 border-t border-hairline bg-surface">
      <div aria-hidden="true" className="h-1.5 w-full bg-hazard-stripe opacity-85" />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-6 w-1 bg-accent" />
          <div>
            <p className="font-display text-sm font-bold text-ink">
              {siteConfig.name}
              <span className="ml-2 font-sans text-xs font-normal text-ink-secondary">
                · {siteConfig.tagline}
              </span>
            </p>
            <p className="mt-1 font-mono text-[11px] text-ink-muted">
              © 2026 {siteConfig.author.name} {"//"} TALOS-II FIELD LOG
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-secondary">
          <Link href="/archive" className="transition-colors hover:text-ink">
            归档
          </Link>
          <Link href="/photos" className="transition-colors hover:text-ink">
            照片墙
          </Link>
          <Link href="/projects" className="transition-colors hover:text-ink">
            项目
          </Link>
          <Link href="/about" className="transition-colors hover:text-ink">
            关于
          </Link>
          <Link href="/links" className="transition-colors hover:text-ink">
            友链
          </Link>
          <a href="/rss.xml" className="font-mono transition-colors hover:text-ink">
            RSS
          </a>
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono transition-colors hover:text-ink"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
