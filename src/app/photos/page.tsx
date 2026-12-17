import type { Metadata } from "next"

import { PhotoWallClient } from "@/components/photos/PhotoWallClient"
import { getPhotographyWallData } from "@/lib/content/photos"

export const metadata: Metadata = {
  title: "照片墙",
  description: "自动收录带 #摄影 标签文章中的所有影像记录。",
}

export default function PhotosPage() {
  const { photos, albums, subTags } = getPhotographyWallData()

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-5 py-10 sm:px-6 sm:py-12">
      <header className="cut-md relative border border-strong/70 bg-surface p-6 sm:p-8 dark:border-hairline">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-6 h-[3px] w-16 bg-strong dark:bg-accent"
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-accent-text uppercase">
              OPTICAL ARCHIVE {"//"} #摄影
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              照片墙
            </h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
              自动提取所有带{" "}
              <span className="font-mono font-semibold text-ink">#摄影</span>{" "}
              标签文章中的图片，支持按文章或子标签筛选、切换瀑布流与网格视图，点击可全屏浏览。
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 border border-hairline bg-canvas/70 px-4 py-2.5 font-mono text-xs">
            <div>
              <span className="text-lg font-bold text-ink">
                {String(photos.length).padStart(2, "0")}
              </span>
              <span className="ml-1.5 text-ink-muted">张影像</span>
            </div>
            <span aria-hidden="true" className="h-4 w-px bg-hairline" />
            <div>
              <span className="text-lg font-bold text-ink">
                {String(albums.length).padStart(2, "0")}
              </span>
              <span className="ml-1.5 text-ink-muted">篇日志</span>
            </div>
          </div>
        </div>
      </header>

      <PhotoWallClient photos={photos} albums={albums} subTags={subTags} />
    </div>
  )
}
