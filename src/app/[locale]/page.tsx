import Link from "next/link"
import { notFound } from "next/navigation"
import { ChamferCard } from "@/components/ui/ChamferCard"
import { siteConfig } from "@/config/site"
import { getDictionary, isLocale, localizePath } from "@/i18n"

const QUICK_LINKS = ["archive", "projects", "about", "links"] as const

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dict = getDictionary(locale)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Endfield hero banner */}
      <section className="relative overflow-hidden border border-hairline bg-surface cut-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-endfield-grid opacity-60"
        />
        <div className="relative space-y-5 px-6 py-10 sm:px-10 sm:py-14">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-accent-text uppercase">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
            {dict.home.eyebrow}
          </p>
          <h1 className="max-w-3xl font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
            {dict.home.headline}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {dict.home.subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={localizePath(locale, siteConfig.navigation.archive.href)}
              className="inline-flex items-center bg-accent px-4 py-2 font-mono text-xs font-semibold tracking-wider text-accent-ink uppercase transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
            >
              {dict.home.exploreArchive}
            </Link>
            <Link
              href={localizePath(locale, siteConfig.navigation.about.href)}
              className="inline-flex items-center border border-hairline px-4 py-2 font-mono text-xs tracking-wider text-ink-secondary uppercase transition-colors hover:border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
            >
              {dict.home.aboutLink}
            </Link>
          </div>
        </div>
      </section>

      {/* Telemetry strip */}
      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "SYS.STATUS", value: dict.common.systemOnline },
          { label: "PROTOCOL", value: "M2-SHELL // ONLINE" },
          { label: "NODE", value: "TALOS-II" },
        ].map((item) => (
          <ChamferCard key={item.label} cornerMarks className="py-4">
            <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
              {item.label}
            </p>
            <p className="mt-1.5 font-mono text-sm text-ink">{item.value}</p>
          </ChamferCard>
        ))}
      </section>

      {/* Quick links */}
      <section className="mt-10">
        <h2 className="font-mono text-xs tracking-[0.2em] text-ink-muted uppercase">
          {"//"} QUICK.ACCESS
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map((key) => (
            <Link
              key={key}
              href={localizePath(locale, siteConfig.navigation[key].href)}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
            >
              <ChamferCard interactive cut="sm" indexLabel={`0${QUICK_LINKS.indexOf(key) + 1}`}>
                <p className="font-display text-base font-semibold text-ink">
                  {dict.nav[key]}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {dict[key].subtitle}
                </p>
              </ChamferCard>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
