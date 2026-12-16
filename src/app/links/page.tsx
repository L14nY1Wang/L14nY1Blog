import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"

import { linksData } from "../../../content/data/site-data"

export const metadata: Metadata = {
  title: "友链",
  description: "值得持续阅读的技术站点与常用 AI Infra 工程工具。",
}

export default function LinksPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-5 py-10 sm:px-6 sm:py-12">
      <header className="cut-md border border-strong/70 bg-surface p-6 sm:p-8 dark:border-hairline">
        <p className="font-mono text-xs tracking-[0.18em] text-accent-text">
          LINKS {"//"} DIRECTORY
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          友链与工具
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
          日常高频查阅的 AI 基础设施社区、工程博客与底层性能分析工具。
        </p>
      </header>

      <section className="border border-hairline bg-surface p-6 sm:p-8">
        <div className="flex items-baseline justify-between border-b border-hairline pb-3">
          <h2 className="font-display text-lg font-bold text-ink">推荐站点</h2>
          <span className="font-mono text-xs text-ink-muted">NODES</span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {linksData.friends.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group cut-sm flex flex-col justify-between border border-hairline bg-canvas/55 p-5 transition-colors hover:border-strong hover:bg-surface"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-accent-text">
                    {item.name}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  />
                </div>
                <p className="mt-2.5 text-sm leading-[1.75] text-ink-secondary">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-block font-mono text-xs text-ink-muted">
                {item.tag}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="border border-hairline bg-surface p-6 sm:p-8">
        <div className="flex items-baseline justify-between border-b border-hairline pb-3">
          <h2 className="font-display text-lg font-bold text-ink">常用工具</h2>
          <span className="font-mono text-xs text-ink-muted">TOOLKIT</span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {linksData.tools.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group cut-sm flex flex-col justify-between border border-hairline bg-canvas/55 p-5 transition-colors hover:border-strong hover:bg-surface"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-accent-text">
                    {item.name}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  />
                </div>
                <p className="mt-2.5 text-sm leading-[1.75] text-ink-secondary">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-block font-mono text-xs text-ink-muted">
                {item.tag}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
