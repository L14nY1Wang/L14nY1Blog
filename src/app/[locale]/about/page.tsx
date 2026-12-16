import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Github, Mail } from "lucide-react";
import { siteConfig, type Locale } from "@/config/site";
import { getDictionary, isLocale } from "@/i18n";
import { aboutData } from "../../../../content/data/site-data";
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
    title: dict.about.title,
    description: dict.about.subtitle,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);

  const endpoints = [
    {
      label: "GitHub",
      handle: `@${siteConfig.author.handle}`,
      href: siteConfig.author.github,
      icon: Github,
    },
    {
      label: "X",
      handle: "@" + siteConfig.author.handle,
      href: siteConfig.author.x,
      icon: ExternalLink,
    },
    {
      label: "Email",
      handle: siteConfig.author.email,
      href: `mailto:${siteConfig.author.email}`,
      icon: Mail,
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeader
        index="01"
        title={dict.about.title}
        subtitle={dict.about.subtitle}
        code="OPERATOR"
      />

      <ChamferCard
        cut="md"
        cornerMarks
        indexLabel={"ID // 001"}
        className="mt-8"
      >
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="clip-octagon relative h-16 w-16 shrink-0 overflow-hidden border border-strong/40 bg-elevated">
                <Image
                  src="/images/operator-avatar.jpg"
                  alt={siteConfig.author.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {siteConfig.author.name}
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-accent-text">
                  @{siteConfig.author.handle}
                </p>
              </div>
            </div>
            <div className="text-right font-mono text-xs text-ink-muted">
              <p>{siteConfig.author.role[locale]}</p>
              <p className="mt-1">{siteConfig.author.location}</p>
            </div>
          </div>

          <div className="space-y-3 border-t border-hairline pt-6">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              {dict.about.bioTitle}
            </h3>
            {aboutData.bio.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-relaxed text-ink-secondary"
              >
                {paragraph[locale]}
              </p>
            ))}
          </div>
        </div>
      </ChamferCard>

      <div className="mt-14">
        <SectionHeader
          index="02"
          title={dict.about.stackTitle}
          code="STACK"
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {aboutData.stackGroups.map((group) => (
            <ChamferCard key={group.id} cut="sm" indexLabel={group.code}>
              <h2 className="font-display text-lg font-semibold text-ink">
                {group.title[locale]}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechBadge key={item}>{item}</TechBadge>
                ))}
              </div>
            </ChamferCard>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <SectionHeader
          index="03"
          title={dict.about.principlesTitle}
          code="ETHOS"
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {aboutData.principles.map((principle) => (
            <ChamferCard
              key={principle.code}
              cut="sm"
              indexLabel={principle.code}
            >
              <h2 className="font-display text-lg font-semibold text-ink">
                {principle.title[locale]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {principle.body[locale]}
              </p>
            </ChamferCard>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <SectionHeader
          index="04"
          title={dict.about.contactTitle}
          code="COMMS"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {endpoints.map((endpoint) => {
            const Icon = endpoint.icon;
            return (
              <a
                key={endpoint.label}
                href={endpoint.href}
                target={endpoint.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  endpoint.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="group flex items-center justify-between gap-3 border border-hairline bg-surface px-4 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-strong"
              >
                <span className="inline-flex items-center gap-2 text-ink">
                  <Icon className="h-4 w-4 text-accent-text" />
                  {endpoint.label}
                </span>
                <span className="truncate text-[10px] normal-case tracking-normal text-ink-muted">
                  {endpoint.handle}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </main>
  );
}
