import type { Metadata } from "next";
import { ArrowUpRight, Github, Terminal } from "lucide-react";
import { getDictionary, isLocale } from "@/i18n";
import type { Locale } from "@/config/site";
import { projectsData } from "../../../../content/data/site-data";
import { ChamferCard } from "@/components/ui/ChamferCard";
import { TechBadge } from "@/components/ui/TechBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.projects.title,
    description: dict.projects.subtitle,
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);

  const statusMeta = {
    active: { dot: "bg-signal", label: dict.projects.statusActive },
    experimental: { dot: "bg-accent", label: dict.projects.statusExperimental },
    archived: { dot: "bg-elevated border border-strong", label: dict.projects.statusArchived },
  } as const;

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeader
        index="01"
        title={dict.projects.title}
        subtitle={dict.projects.subtitle}
        code="PROJECTS"
      />
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project) => {
          const status = statusMeta[project.status];
          return (
            <ChamferCard
              key={project.id}
              interactive
              cornerMarks
              cut="md"
              indexLabel={project.code}
              className="flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink-secondary">
                    <span className={`h-2 w-2 rounded-full ${status.dot}`} />
                    {status.label}
                  </span>
                  <Terminal className="h-4 w-4 text-ink-muted" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold text-ink">
                    {project.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.summary[locale]}
                  </p>
                </div>
                <p className="border-l-2 border-accent pl-3 font-mono text-xs leading-relaxed text-ink-muted">
                  {project.highlights[locale]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <TechBadge key={item}>{item}</TechBadge>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-center gap-4 border-t border-hairline pt-4 font-mono text-xs uppercase tracking-wider">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent-text"
                >
                  <Github className="h-3.5 w-3.5" />
                  {dict.projects.source}
                </a>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent-text"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {dict.projects.demo}
                  </a>
                )}
              </div>
            </ChamferCard>
          );
        })}
      </div>
    </main>
  );
}
