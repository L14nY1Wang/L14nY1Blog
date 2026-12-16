"use client";

import Giscus from "@giscus/react";
import { useTheme } from "next-themes";
import { MessageSquare, Terminal } from "lucide-react";
import { siteConfig, isGiscusConfigured, type Locale } from "@/config/site";
import { ChamferCard } from "@/components/ui/ChamferCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface GiscusCommentsProps {
  locale: Locale;
  title: string;
  unconfiguredMessage: string;
}

const GISCUS_ENV_VARS = [
  "NEXT_PUBLIC_GISCUS_REPO",
  "NEXT_PUBLIC_GISCUS_REPO_ID",
  "NEXT_PUBLIC_GISCUS_CATEGORY",
  "NEXT_PUBLIC_GISCUS_CATEGORY_ID",
] as const;

export function GiscusComments({
  locale,
  title,
  unconfiguredMessage,
}: GiscusCommentsProps) {
  const { resolvedTheme } = useTheme();
  const giscusTheme = resolvedTheme === "dark" ? "dark_dimmed" : "light";

  return (
    <section className="space-y-6">
      <SectionHeader index="COMMS" title={title} code="GISCUS" />

      {isGiscusConfigured() ? (
        <Giscus
          repo={siteConfig.giscus.repo as `${string}/${string}`}
          repoId={siteConfig.giscus.repoId}
          category={siteConfig.giscus.category}
          categoryId={siteConfig.giscus.categoryId}
          mapping={siteConfig.giscus.mapping}
          reactionsEnabled={siteConfig.giscus.reactionsEnabled}
          emitMetadata="0"
          inputPosition={siteConfig.giscus.inputPosition}
          theme={giscusTheme}
          lang={locale === "zh" ? "zh-CN" : "en"}
          loading="lazy"
        />
      ) : (
        <ChamferCard cut="sm" className="border-dashed">
          <div className="flex items-start gap-3">
            <MessageSquare
              className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
              aria-hidden="true"
            />
            <p className="text-sm text-ink-secondary">{unconfiguredMessage}</p>
          </div>

          <div className="mt-4 flex items-start gap-3 border border-hairline bg-elevated p-3 font-mono text-xs text-ink-muted">
            <Terminal
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
              aria-hidden="true"
            />
            <div className="space-y-1">
              {GISCUS_ENV_VARS.map((name) => (
                <div key={name}>{name}</div>
              ))}
            </div>
          </div>
        </ChamferCard>
      )}
    </section>
  );
}
