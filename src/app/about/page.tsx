import type { Metadata } from "next"
import Image from "next/image"
import { ArrowUpRight, Github, Mail } from "lucide-react"

import { siteConfig } from "@/config/site"
import { aboutData } from "../../../content/data/site-data"

export const metadata: Metadata = {
  title: "关于",
  description: "关于作者、AI 基础设施技术栈与工程原则。",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-5 py-10 sm:px-6 sm:py-12">
      {/* Solid Mechanical Operator Dossier */}
      <section className="cut-md relative border border-strong/70 bg-surface p-6 sm:p-9 dark:border-hairline">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-6 h-[3px] w-16 bg-strong dark:bg-accent"
        />

        <div className="flex flex-col gap-6 border-b border-hairline pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <div className="relative h-20 w-20 shrink-0">
              <div className="clip-octagon relative h-full w-full overflow-hidden bg-elevated">
                <Image
                  src="/images/operator-avatar.jpg"
                  alt={siteConfig.author.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                  priority
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rotate-45 border border-strong bg-accent"
              />
            </div>

            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-accent-text">
                OPERATOR {"//"} ID-001
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {siteConfig.author.name}
              </h1>
              <p className="mt-1 text-sm text-ink-secondary">
                {siteConfig.author.role} · {siteConfig.author.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
            <a
              href={siteConfig.author.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-hairline bg-canvas/70 px-3.5 py-2 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
            >
              <Github aria-hidden="true" className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${siteConfig.author.email}`}
              className="inline-flex items-center gap-1.5 border border-hairline bg-canvas/70 px-3.5 py-2 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{siteConfig.author.email}</span>
            </a>
          </div>
        </div>

        <div className="mt-7 max-w-3xl space-y-4">
          {aboutData.bio.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base leading-[1.85] text-ink-secondary sm:text-[17px]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Tech Stack Matrix */}
      <section className="border border-hairline bg-surface p-6 sm:p-8">
        <div className="flex items-baseline justify-between border-b border-hairline pb-3">
          <h2 className="font-display text-xl font-bold text-ink">技术栈</h2>
          <span className="font-mono text-xs text-ink-muted">
            STACK {"//"} MATRIX
          </span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {aboutData.stackGroups.map((group) => (
            <div
              key={group.id}
              className="border border-hairline bg-canvas/55 p-5"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-base font-bold text-ink">
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-accent-text">
                  {group.code}
                </span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2 font-mono text-xs text-ink-secondary">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-hairline bg-surface px-2.5 py-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="border border-hairline bg-surface p-6 sm:p-8">
        <div className="flex items-baseline justify-between border-b border-hairline pb-3">
          <h2 className="font-display text-xl font-bold text-ink">工程原则</h2>
          <span className="font-mono text-xs text-ink-muted">
            ETHOS {"//"} CORE
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {aboutData.principles.map((item) => (
            <div
              key={item.code}
              className="border border-hairline border-t-2 border-t-accent bg-canvas/55 p-5"
            >
              <span className="font-mono text-xs text-accent-text">
                PRN.{item.code}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.8] text-ink-secondary">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
