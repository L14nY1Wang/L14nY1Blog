import type { Metadata } from "next"
import { ArrowUpRight, Github } from "lucide-react"

import { projectsData } from "../../../content/data/site-data"

export const metadata: Metadata = {
  title: "项目",
  description: "开源工具、基准测试套件与 AI 基础设施工程实验。",
}

const STATUS_MAP = {
  active: { label: "持续维护", dot: "bg-signal" },
  experimental: { label: "实验阶段", dot: "bg-accent" },
  archived: { label: "已归档", dot: "bg-ink-muted" },
} as const

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.18em] text-ink-muted">
          PROJECTS · {String(projectsData.length).padStart(2, "0")}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          项目与实验
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          围绕 GPU 性能建模、推理剖析与集群通信构建的开源工具与工程实验。
        </p>
      </header>

      <div className="mt-12 divide-y divide-hairline border-t border-hairline">
        {projectsData.map((project) => {
          const status = STATUS_MAP[project.status]
          return (
            <article
              key={project.id}
              className="group grid gap-6 py-9 md:grid-cols-[120px_minmax(0,1fr)]"
            >
              <div className="flex flex-row items-center gap-3 md:flex-col md:items-start md:gap-2">
                <span className="font-mono text-xs font-semibold text-ink-muted">
                  {project.code}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-secondary">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                  />
                  {status.label}
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                    {project.name}
                  </h2>

                  <div className="flex items-center gap-4 text-xs font-medium">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
                    >
                      <Github aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>源码</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent-text transition-colors hover:text-ink"
                      >
                        <span>演示</span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-[15px] leading-[1.8] text-ink-secondary">
                  {project.summary}
                </p>

                <p className="mt-3 border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-muted">
                  {project.highlights}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-ink-muted">
                  {project.stack.map((item) => (
                    <span key={item} className="bg-surface px-2.5 py-0.5">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
