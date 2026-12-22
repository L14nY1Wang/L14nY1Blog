"use client"

import Giscus from "@giscus/react"
import { useTheme } from "next-themes"

import { isGiscusConfigured, siteConfig } from "@/config/site"

export function GiscusComments() {
  const { resolvedTheme } = useTheme()

  if (!isGiscusConfigured() && process.env.NODE_ENV === "production") {
    return null
  }

  const giscusTheme = resolvedTheme === "dark" ? "dark_dimmed" : "light"

  return (
    <section aria-label="评论区" className="border-t border-hairline pt-10">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-lg font-bold text-ink">评论</h2>
        <span className="font-mono text-xs text-ink-muted">COMMENTS</span>
      </div>

      <div className="mt-6">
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
            lang="zh-CN"
            loading="lazy"
          />
        ) : (
          <div className="border border-hairline bg-surface p-6 text-sm leading-relaxed text-ink-secondary">
            <p>评论功能基于 GitHub Discussions (Giscus)。在环境变量中配置以下参数即可自动启用：</p>
            <p className="mt-3 font-mono text-xs text-ink-muted">
              NEXT_PUBLIC_GISCUS_REPO · NEXT_PUBLIC_GISCUS_REPO_ID ·
              NEXT_PUBLIC_GISCUS_CATEGORY · NEXT_PUBLIC_GISCUS_CATEGORY_ID
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
