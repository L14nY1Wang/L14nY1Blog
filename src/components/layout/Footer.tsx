import Link from "next/link"
import { siteConfig, type Locale, type NavKey } from "@/config/site"
import { localizePath, type Dictionary } from "@/i18n"

const FOOTER_NAV_KEYS: NavKey[] = ["archive", "projects", "about", "links"]

export interface FooterProps {
  locale: Locale
  dict: Dictionary
}

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="mt-auto">
      <div aria-hidden="true" className="h-1.5 w-full bg-hazard-stripe opacity-80" />
      <div className="border-t border-hairline bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <p className="flex items-center gap-2 font-display text-sm font-bold tracking-tight text-ink">
              <span aria-hidden="true" className="h-4 w-1 bg-accent" />
              L14nY1 <span className="font-mono text-[10px] text-ink-muted">{"//"}</span> PROTOCOL
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">
              {dict.footer.tagline}
            </p>
            <p className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
              SYS.NODE {"//"} TALOS-II
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
              NAV.INDEX
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {FOOTER_NAV_KEYS.map((key) => (
                <li key={key}>
                  <Link
                    href={localizePath(locale, siteConfig.navigation[key].href)}
                    className="font-mono text-xs text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                  >
                    {dict.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Feeds & endpoints */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
              FEEDS.ENDPOINTS
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/rss.xml"
                  className="font-mono text-xs text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                >
                  {dict.footer.rss}
                </Link>
              </li>
              <li>
                <Link
                  href="/sitemap.xml"
                  className="font-mono text-xs text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                >
                  {dict.footer.sitemap}
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.author.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-hairline">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>© 2026 L14nY1</p>
            <p>{dict.footer.builtWith}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
