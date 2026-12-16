"use client"

import { useEffect, useId, useState } from "react"
import { Maximize2, X } from "lucide-react"
import { useTheme } from "next-themes"

const MERMAID_FONT =
  '"Inter Variable", "Noto Sans SC", "PingFang SC", system-ui, sans-serif'

const LIGHT_THEME_VARIABLES = {
  background: "transparent",
  mainBkg: "#ffffff",
  primaryColor: "#ffffff",
  primaryTextColor: "#111215",
  primaryBorderColor: "#181a1f",
  lineColor: "#3f4554",
  secondaryColor: "#f2f4f7",
  secondaryTextColor: "#111215",
  secondaryBorderColor: "#8b92a1",
  tertiaryColor: "#f3f5f8",
  tertiaryTextColor: "#111215",
  tertiaryBorderColor: "#9ca3b2",
  clusterBkg: "#f4f6f9",
  clusterBorder: "#8b92a1",
  edgeLabelBackground: "#f7f8fa",
  actorBkg: "#ffffff",
  actorBorder: "#181a1f",
  actorTextColor: "#111215",
  actorLineColor: "#646b7a",
  signalColor: "#181a1f",
  signalTextColor: "#111215",
  labelBoxBkgColor: "#ffffff",
  labelBoxBorderColor: "#181a1f",
  labelTextColor: "#111215",
  fontFamily: MERMAID_FONT,
  fontSize: "13px",
}

const DARK_THEME_VARIABLES = {
  background: "transparent",
  mainBkg: "#181b22",
  primaryColor: "#181b22",
  primaryTextColor: "#eceef2",
  primaryBorderColor: "#ffe600",
  lineColor: "#9ca3b2",
  secondaryColor: "#1f242e",
  secondaryTextColor: "#eceef2",
  secondaryBorderColor: "#4b5263",
  tertiaryColor: "#13161c",
  tertiaryTextColor: "#eceef2",
  tertiaryBorderColor: "#3e4554",
  clusterBkg: "#13161c",
  clusterBorder: "#4b5263",
  edgeLabelBackground: "#0e1014",
  actorBkg: "#181b22",
  actorBorder: "#ffe600",
  actorTextColor: "#eceef2",
  actorLineColor: "#646b7a",
  signalColor: "#d2d5dc",
  signalTextColor: "#eceef2",
  labelBoxBkgColor: "#181b22",
  labelBoxBorderColor: "#ffe600",
  labelTextColor: "#eceef2",
  fontFamily: MERMAID_FONT,
  fontSize: "13px",
}

type RenderState = { key: string; svg: string; failed: boolean }

export function MermaidDiagram({ chart = "" }: { chart?: string }) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const reactId = useId()
  const [state, setState] = useState<RenderState | null>(null)
  const [expanded, setExpanded] = useState(false)

  const source = chart.trim()
  const key = `${isDark ? "dark" : "light"}:${source}`
  const current = state?.key === key ? state : null

  useEffect(() => {
    if (!source) return

    let cancelled = false
    const renderId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}-${isDark ? "dark" : "light"}`

    async function renderDiagram() {
      try {
        if (typeof document !== "undefined" && document.fonts?.ready) {
          await document.fonts.ready
        }
        const { default: mermaid } = await import("mermaid")
        if (cancelled) return

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: MERMAID_FONT,
          themeVariables: isDark ? DARK_THEME_VARIABLES : LIGHT_THEME_VARIABLES,
          flowchart: {
            htmlLabels: false,
            useMaxWidth: true,
            padding: 22,
            nodeSpacing: 50,
            rankSpacing: 58,
            wrappingWidth: 340,
            curve: "linear",
          },
          sequence: {
            useMaxWidth: true,
            actorMargin: 52,
            boxMargin: 12,
            width: 180,
            height: 48,
            messageMargin: 40,
            actorFontFamily: MERMAID_FONT,
            actorFontSize: 12,
            messageFontFamily: MERMAID_FONT,
            messageFontSize: 12,
            noteFontFamily: MERMAID_FONT,
            noteFontSize: 12,
          },
        })

        const { svg } = await mermaid.render(renderId, source)
        if (!cancelled) setState({ key, svg, failed: false })
      } catch {
        document.getElementById(renderId)?.remove()
        if (!cancelled) setState({ key, svg: "", failed: true })
      }
    }

    void renderDiagram()

    return () => {
      cancelled = true
    }
  }, [isDark, key, reactId, source])

  useEffect(() => {
    if (!expanded) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setExpanded(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [expanded])

  return (
    <>
      <figure className="bg-blueprint-dots relative my-7 border border-strong/40 bg-[#F7F8FA] dark:border-hairline dark:bg-[#0E1014]">
        {/* 4 Endfield CAD Corner Brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-accent"
        />

        {/* Floating CAD Schematic Header Strip */}
        <figcaption className="flex items-center justify-between gap-3 px-4 pt-3 pb-1">
          <div className="flex items-center gap-2">
            <span className="bg-strong px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.16em] text-canvas dark:bg-accent dark:text-accent-ink">
              SCHEMATIC
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              CAD // VECTOR
            </span>
          </div>

          {current?.svg && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="放大查看架构图"
              title="放大查看架构图"
              className="inline-flex cursor-pointer items-center gap-1.5 border border-hairline bg-surface/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-ink-secondary transition-colors hover:border-strong hover:text-ink"
            >
              <Maximize2 aria-hidden="true" className="h-3 w-3" />
              <span>ZOOM</span>
            </button>
          )}
        </figcaption>

        {!source || current?.failed ? (
          <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-ink-secondary">
            <code>{chart}</code>
          </pre>
        ) : current?.svg ? (
          <div
            className="mermaid-viewport overflow-x-auto px-5 py-6 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: current.svg }}
          />
        ) : (
          <div
            className="animate-pulse space-y-2.5 p-6"
            aria-busy="true"
            aria-label="正在渲染架构图"
          >
            <div className="h-3 w-1/4 bg-elevated" />
            <div className="h-28 w-full bg-elevated/60" />
          </div>
        )}
      </figure>

      {/* Fullscreen Lightbox for Detailed Architecture Inspection */}
      {expanded && current?.svg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="架构图放大视图"
          onClick={(e) => {
            if (e.target === e.currentTarget) setExpanded(false)
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs sm:p-8"
        >
          <div className="bg-blueprint-dots relative max-h-[90vh] w-full max-w-6xl overflow-auto border border-strong bg-[#F7F8FA] p-6 shadow-2xl dark:bg-[#0E1014]">
            <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3">
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-ink">
                SCHEMATIC {"//"} FULLSCREEN VIEW
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="关闭放大视图"
                className="inline-flex cursor-pointer items-center gap-1 border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary hover:border-strong hover:text-ink"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
                <span>ESC</span>
              </button>
            </div>
            <div
              className="mermaid-viewport flex justify-center py-4 [&_svg]:h-auto [&_svg]:max-w-full"
              dangerouslySetInnerHTML={{ __html: current.svg }}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default MermaidDiagram
