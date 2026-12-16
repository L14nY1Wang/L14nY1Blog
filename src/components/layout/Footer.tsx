import Link from "next/link"

import { siteConfig } from "@/config/site"

export function Footer() {
  return (
    <footer className="mt-20 border-t border-hairline bg-surface/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-5 w-1 bg-accent" />
          <div>
            <p className="font-display text-sm font-semibold text-ink">
              {siteConfig.name}
              <span className="ml-2 font-sans text-xs font-normal text-ink-muted">
                · {siteConfig.tagline}
              </span>
            </p>
            <p className="mt-1 font-mono text-[11px] text-ink-muted">
              © 2026 {siteConfig.author.name} · ENDFIELD LOG
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-secondary">
          <Link href="/archive" className="transition-colors hover:text-ink">
            归档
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
