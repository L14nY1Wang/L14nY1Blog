"use client"

import { useEffect, useState, type ComponentPropsWithoutRef } from "react"
import { createPortal } from "react-dom"
import { ExternalLink, Maximize2, X } from "lucide-react"

export function MdxImage({
  src,
  alt = "",
  title,
  ...rest
}: ComponentPropsWithoutRef<"img">) {
  const [expanded, setExpanded] = useState(false)
  const imgSrc = typeof src === "string" ? src : ""

  useEffect(() => {
    if (!expanded) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setExpanded(false)
    }
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.documentElement.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [expanded])

  if (!imgSrc) return null

  const caption = title || alt

  return (
    <>
      {/* Use inline-safe block spans so images inside Markdown <p> never trigger HTML nesting warnings */}
      <span className="endfield-media-frame group my-7 block overflow-hidden border border-hairline bg-surface">
        <span className="flex items-center justify-between border-b border-hairline bg-elevated/60 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
            <span>FIG {"//"} MEDIA</span>
          </span>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex cursor-pointer items-center gap-1 border border-transparent px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Maximize2 aria-hidden="true" className="h-3 w-3" />
            <span>ZOOM</span>
          </button>
        </span>

        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label={caption ? `放大查看：${caption}` : "放大查看图片"}
          className="relative block w-full cursor-zoom-in bg-canvas/45 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={alt}
            loading="lazy"
            decoding="async"
            {...rest}
            className="!m-0 block h-auto w-full !border-0 object-contain transition-transform duration-300 group-hover:scale-[1.005]"
          />
        </button>

        {caption && (
          <span className="block border-t border-hairline bg-surface px-4 py-2 text-center font-mono text-xs text-ink-secondary">
            {caption}
          </span>
        )}
      </span>

      {expanded &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={caption || "图片预览"}
            onClick={() => setExpanded(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-canvas/92 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] max-w-[94vw] flex-col overflow-hidden border-2 border-strong bg-surface shadow-2xl dark:border-accent/60"
            >
              <div className="flex items-center justify-between gap-4 border-b border-hairline bg-elevated/70 px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase">
                <span className="inline-flex items-center gap-2 text-ink">
                  <span aria-hidden="true" className="h-2 w-2 bg-accent" />
                  <span className="max-w-[55vw] truncate">
                    {caption || "MEDIA // PREVIEW"}
                  </span>
                </span>

                <div className="flex items-center gap-2">
                  <a
                    href={imgSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-hairline bg-surface px-2.5 py-1 text-[10px] font-semibold text-ink-secondary transition-colors hover:border-strong hover:text-ink"
                  >
                    <span>原图</span>
                    <ExternalLink aria-hidden="true" className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    className="inline-flex cursor-pointer items-center gap-1 border border-strong/50 bg-surface px-2.5 py-1 text-[10px] font-bold text-ink transition-colors hover:bg-accent hover:text-accent-ink"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>ESC</span>
                  </button>
                </div>
              </div>

              <div className="overflow-auto bg-canvas/60 p-3 sm:p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgSrc}
                  alt={alt}
                  className="!m-0 max-h-[78vh] w-auto max-w-full !border-0 object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
