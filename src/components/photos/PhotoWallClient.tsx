"use client"

import { useEffect, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  Rows3,
  X,
} from "lucide-react"

import type { PhotoAlbumSummary, PhotoItem } from "@/lib/content/photos"
import { cn, formatDate } from "@/lib/utils"

interface PhotoWallClientProps {
  photos: PhotoItem[]
  albums: PhotoAlbumSummary[]
  subTags: { tag: string; count: number }[]
}

type LayoutMode = "masonry" | "grid"

export function PhotoWallClient({
  photos,
  albums,
  subTags,
}: PhotoWallClientProps) {
  const [selectedAlbum, setSelectedAlbum] = useState<string>("ALL")
  const [selectedTag, setSelectedTag] = useState<string>("ALL")
  const [layout, setLayout] = useState<LayoutMode>("masonry")
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filteredPhotos = useMemo(() => {
    return photos.filter((item) => {
      if (selectedAlbum !== "ALL" && item.postSlug !== selectedAlbum) {
        return false
      }
      if (
        selectedTag !== "ALL" &&
        !item.postTags.some(
          (t) => t.trim().replace(/^#/, "") === selectedTag
        )
      ) {
        return false
      }
      return true
    })
  }, [photos, selectedAlbum, selectedTag])

  const activePhoto =
    activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null

  useEffect(() => {
    if (activeIndex === null) return

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveIndex(null)
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        )
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        )
      }
    }

    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.documentElement.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activeIndex, filteredPhotos.length])

  if (photos.length === 0) {
    return (
      <section className="cut-md border border-hairline bg-surface p-8 text-center sm:p-14">
        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-strong/40 bg-elevated/70 text-ink-secondary">
          <Camera aria-hidden="true" className="h-5 w-5" />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-ink">
          暂无摄影影像
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
          在任意文章的 Frontmatter 中加上{" "}
          <code className="border border-hairline bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
            #摄影
          </code>{" "}
          标签（<code className="font-mono text-xs">tags: [摄影]</code>
          ），文章中的所有图片就会自动收录到这里。
        </p>
      </section>
    )
  }

  return (
    <div className="space-y-6">
      {/* Control & Filter Rail */}
      <section className="border border-hairline bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Album / Source Post Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
              ALBUM {"//"}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedAlbum("ALL")
                setActiveIndex(null)
              }}
              className={cn(
                "cursor-pointer border px-2.5 py-1 text-xs font-medium transition-colors",
                selectedAlbum === "ALL"
                  ? "border-strong bg-accent font-semibold text-accent-ink"
                  : "border-hairline bg-canvas/70 text-ink-secondary hover:border-strong hover:text-ink"
              )}
            >
              全部 ({photos.length})
            </button>
            {albums.map((album) => (
              <button
                key={album.slug}
                type="button"
                onClick={() => {
                  setSelectedAlbum(album.slug)
                  setActiveIndex(null)
                }}
                className={cn(
                  "cursor-pointer border px-2.5 py-1 text-xs font-medium transition-colors",
                  selectedAlbum === album.slug
                    ? "border-strong bg-accent font-semibold text-accent-ink"
                    : "border-hairline bg-canvas/70 text-ink-secondary hover:border-strong hover:text-ink"
                )}
              >
                {album.title} ({album.count})
              </button>
            ))}
          </div>

          {/* Layout Switcher: Masonry vs Uniform Grid */}
          <div className="flex shrink-0 items-center gap-1.5 self-start font-mono text-[10px] tracking-[0.14em] uppercase lg:self-auto">
            <button
              type="button"
              onClick={() => setLayout("masonry")}
              aria-pressed={layout === "masonry"}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 transition-colors",
                layout === "masonry"
                  ? "border-strong bg-strong text-canvas dark:border-accent dark:bg-accent dark:text-accent-ink"
                  : "border-hairline bg-canvas/70 text-ink-secondary hover:border-strong hover:text-ink"
              )}
            >
              <Rows3 aria-hidden="true" className="h-3.5 w-3.5" />
              <span>瀑布流</span>
            </button>
            <button
              type="button"
              onClick={() => setLayout("grid")}
              aria-pressed={layout === "grid"}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 transition-colors",
                layout === "grid"
                  ? "border-strong bg-strong text-canvas dark:border-accent dark:bg-accent dark:text-accent-ink"
                  : "border-hairline bg-canvas/70 text-ink-secondary hover:border-strong hover:text-ink"
              )}
            >
              <LayoutGrid aria-hidden="true" className="h-3.5 w-3.5" />
              <span>网格</span>
            </button>
          </div>
        </div>

        {/* Sub-tag Filter Row (e.g. #街拍 #胶片 #风光) */}
        {subTags.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-hairline pt-3">
            <span className="mr-1 font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
              TAGS {"//"}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedTag("ALL")
                setActiveIndex(null)
              }}
              className={cn(
                "cursor-pointer border px-2 py-0.5 font-mono text-[11px] transition-colors",
                selectedTag === "ALL"
                  ? "border-strong bg-strong text-canvas dark:border-accent dark:bg-accent dark:text-accent-ink"
                  : "border-hairline bg-canvas/70 text-ink-secondary hover:border-strong hover:text-ink"
              )}
            >
              全部标签
            </button>
            {subTags.map(({ tag, count }) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSelectedTag(tag)
                  setActiveIndex(null)
                }}
                className={cn(
                  "cursor-pointer border px-2 py-0.5 font-mono text-[11px] transition-colors",
                  selectedTag === tag
                    ? "border-strong bg-accent font-semibold text-accent-ink"
                    : "border-hairline bg-canvas/70 text-ink-secondary hover:border-strong hover:text-ink"
                )}
              >
                #{tag} <span className="opacity-60">{count}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Gallery Canvas */}
      {filteredPhotos.length === 0 ? (
        <div className="border border-hairline bg-surface p-10 text-center text-sm text-ink-muted">
          当前筛选条件下没有匹配的照片。
        </div>
      ) : layout === "masonry" ? (
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, index) => (
            <PhotoCardItem
              key={photo.id}
              photo={photo}
              index={index}
              layout="masonry"
              onOpen={() => setActiveIndex(index)}
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => (
            <PhotoCardItem
              key={photo.id}
              photo={photo}
              index={index}
              layout="grid"
              onOpen={() => setActiveIndex(index)}
            />
          ))}
        </div>
      )}

      {/* Fullscreen Keyboard-Navigable Gallery Lightbox */}
      {activePhoto &&
        activeIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-canvas/94 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border-2 border-strong bg-surface shadow-2xl dark:border-accent/65"
            >
              {/* Top Telemetry Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-hairline bg-elevated/75 px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] uppercase">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-accent" />
                  <span className="font-bold text-ink">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredPhotos.length).padStart(2, "0")}
                  </span>
                  <span className="hidden truncate text-ink-secondary sm:inline">
                    {"//"} {activePhoto.alt}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/posts/${activePhoto.postSlug}`}
                    onClick={() => setActiveIndex(null)}
                    className="inline-flex items-center gap-1 border border-hairline bg-surface px-2.5 py-1 text-[10px] font-semibold text-accent-text transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
                  >
                    <span>所属文章</span>
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </Link>
                  <a
                    href={activePhoto.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1 border border-hairline bg-surface px-2.5 py-1 text-[10px] font-semibold text-ink-secondary transition-colors hover:border-strong hover:text-ink sm:inline-flex"
                  >
                    <span>原图</span>
                    <ExternalLink aria-hidden="true" className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    className="inline-flex cursor-pointer items-center gap-1 border border-strong/50 bg-surface px-2.5 py-1 text-[10px] font-bold text-ink transition-colors hover:bg-accent hover:text-accent-ink"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>ESC</span>
                  </button>
                </div>
              </div>

              {/* Main Stage with Prev / Next Controls */}
              <div className="relative flex min-h-[45vh] flex-1 items-center justify-center overflow-auto bg-[#0D0F14] p-3 sm:p-6">
                {filteredPhotos.length > 1 && (
                  <button
                    type="button"
                    aria-label="上一张"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/25 bg-[#12151C]/85 text-white backdrop-blur-xs transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink sm:left-5"
                  >
                    <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                  </button>
                )}

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />

                {filteredPhotos.length > 1 && (
                  <button
                    type="button"
                    aria-label="下一张"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % filteredPhotos.length)
                    }
                    className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/25 bg-[#12151C]/85 text-white backdrop-blur-xs transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink sm:right-5"
                  >
                    <ChevronRight aria-hidden="true" className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Caption & Source Post Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-surface px-4 py-3 text-xs">
                <div className="min-w-0">
                  <p className="font-medium text-ink">{activePhoto.alt}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    出自《{activePhoto.postTitle}》 ·{" "}
                    {formatDate(activePhoto.postDate)}
                  </p>
                </div>
                <span className="hidden font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase sm:inline">
                  ← / → 切换 · ESC 关闭
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

function PhotoCardItem({
  photo,
  index,
  layout,
  onOpen,
}: {
  photo: PhotoItem
  index: number
  layout: LayoutMode
  onOpen: () => void
}) {
  const frameNumber = `IMG-${String(index + 1).padStart(2, "0")}`

  return (
    <article className="group relative break-inside-avoid overflow-hidden border border-hairline bg-surface transition-colors hover:border-strong">
      {/* Subtle Endfield Corner Registration Marks on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-accent opacity-0 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-accent opacity-0 transition-opacity group-hover:opacity-100"
      />

      {/* Image Viewport */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`放大查看：${photo.alt}`}
        className={cn(
          "relative block w-full cursor-zoom-in overflow-hidden bg-elevated/60 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
          layout === "grid" ? "aspect-[4/3]" : ""
        )}
      >
        <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 border border-strong/40 bg-surface/88 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-ink backdrop-blur-xs dark:border-accent/50 dark:bg-[#11141B]/85">
          {frameNumber}
        </span>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className={cn(
            "block w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]",
            layout === "grid" ? "h-full object-cover" : "h-auto object-cover"
          )}
        />
      </button>

      {/* Contact-Sheet Caption Strip */}
      <div className="flex items-start justify-between gap-3 border-t border-hairline bg-surface px-3.5 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink">{photo.alt}</p>
          <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
            {formatDate(photo.postDate)}
          </p>
        </div>

        <Link
          href={`/posts/${photo.postSlug}`}
          title={`查看文章：${photo.postTitle}`}
          className="inline-flex shrink-0 items-center gap-1 border border-hairline bg-canvas/70 px-2 py-1 font-mono text-[10px] font-medium text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
        >
          <span>原文</span>
          <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
        </Link>
      </div>
    </article>
  )
}
