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
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-12">
      <header className="cut-md border border-strong/70 bg-surface p-6 sm:p-8 dark:border-hairline">
        <p className="font-mono text-xs tracking-[0.18em] text-accent-text">
          PROJECTS {"//"} {String(projectsData.length).padStart(2, "0")} MODULES
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          项目与实验
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
          围绕 GPU 性能建模、推理剖析与集群通信构建的开源工具与工程实验。
        </p>
      </header>

      <div className="mt-6 space-y-5">
        {projectsData.map((project) => {
          const status = STATUS_MAP[project.status]
          return (
            <article
              key={project.id}
              className="group relative cut-sm border border-hairline bg-surface p-6 pl-7 transition-colors hover:border-strong sm:p-8 sm:pl-9"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-strong/20 transition-colors group-hover:bg-accent"
              />

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-strong px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-canvas dark:bg-accent dark:text-accent-ink">
                    {project.code}
                  </span>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                    {project.name}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 border border-hairline bg-canvas/70 px-2 py-0.5 text-xs text-ink-secondary">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                    />
                    {status.label}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs font-medium">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-hairline bg-canvas/70 px-3 py-1.5 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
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
                      className="inline-flex items-center gap-1 border border-hairline bg-canvas/70 px-3 py-1.5 text-accent-text transition-colors hover:border-strong hover:text-ink"
                    >
                      <span>演示</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-4 text-[15px] leading-[1.8] text-ink-secondary">
                {project.summary}
              </p>

              <p className="mt-3 border-l-2 border-accent bg-canvas/60 px-4 py-2.5 text-sm leading-relaxed text-ink-secondary">
                {project.highlights}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-ink-muted">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="border border-hairline bg-canvas/70 px-2.5 py-0.5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
