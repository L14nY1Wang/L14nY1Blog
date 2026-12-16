import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getDictionary, isLocale } from "@/i18n";
import type { Locale } from "@/config/site";
import { linksData } from "../../../../content/data/site-data";
import { ChamferCard } from "@/components/ui/ChamferCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CrosshairDivider } from "@/components/ui/CrosshairDivider";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.links.title,
    description: dict.links.subtitle,
  };
}

export default async function LinksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeader
        index="01"
        title={dict.links.friendsTitle}
        subtitle={dict.links.subtitle}
        code="NODES"
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {linksData.friends.map((friend) => (
          <a
            key={friend.url}
            href={friend.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <ChamferCard interactive cut="sm" className="h-full">
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold text-ink">
                      {friend.name}
                    </h2>
                    <span className="border border-hairline px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                      {friend.tag}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {friend.description[locale]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent-text">
                  {dict.links.visit}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </ChamferCard>
          </a>
        ))}
      </div>

      <CrosshairDivider label="TOOLKIT" className="my-10" />

      <SectionHeader index="02" title={dict.links.toolsTitle} code="TOOLS" />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {linksData.tools.map((tool) => (
          <a
            key={tool.url}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <ChamferCard interactive cut="sm" className="h-full">
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold text-ink">
                      {tool.name}
                    </h2>
                    <span className="border border-hairline px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                      {tool.tag}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {tool.description[locale]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent-text">
                  {dict.links.visit}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </ChamferCard>
          </a>
        ))}
      </div>
    </main>
  );
}
