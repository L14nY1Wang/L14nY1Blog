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
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="flex flex-col gap-6 border-b border-hairline pb-10 sm:flex-row sm:items-center sm:justify-between">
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
            <p className="font-mono text-xs tracking-[0.18em] text-ink-muted">
              ABOUT · OPERATOR
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {siteConfig.author.name}
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              {siteConfig.author.role} · {siteConfig.author.location}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3.5 py-2 text-ink-secondary transition-colors hover:border-strong hover:text-ink"
          >
            <Github aria-hidden="true" className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3.5 py-2 text-ink-secondary transition-colors hover:border-strong hover:text-ink"
          >
            <Mail aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{siteConfig.author.email}</span>
          </a>
        </div>
      </header>

      {/* Bio */}
      <section className="mt-10 max-w-3xl space-y-4">
        {aboutData.bio.map((paragraph, idx) => (
          <p
            key={idx}
            className="text-base leading-[1.85] text-ink-secondary sm:text-[17px]"
          >
            {paragraph}
          </p>
        ))}
      </section>

      {/* Stack */}
      <section className="mt-16 border-t border-hairline pt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-xl font-bold text-ink">技术栈</h2>
          <span className="font-mono text-xs text-ink-muted">STACK</span>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {aboutData.stackGroups.map((group) => (
            <div
              key={group.id}
              className="border border-hairline bg-surface p-6"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-base font-bold text-ink">
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-ink-muted">
                  {group.code}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-ink-secondary">
                {group.items.map((item) => (
                  <span key={item} className="bg-canvas px-2.5 py-1">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="mt-16 border-t border-hairline pt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-xl font-bold text-ink">工程原则</h2>
          <span className="font-mono text-xs text-ink-muted">PRINCIPLES</span>
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {aboutData.principles.map((item) => (
            <div key={item.code} className="border-t-2 border-t-accent pt-4">
              <span className="font-mono text-xs text-ink-muted">
                {item.code}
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
