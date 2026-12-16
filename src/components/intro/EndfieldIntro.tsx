"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"

const STORAGE_KEY = "l14ny1-endfield-intro-seen"
const BOOT_DURATION_MS = 1450
const HOLD_AT_100_MS = 220
const SPLIT_DURATION_MS = 620

type Phase = "idle" | "booting" | "locked" | "splitting"

const DEGREE_TICKS = Array.from({ length: 72 }, (_, idx) => {
  const angle = idx * 5
  const isMajor = idx % 6 === 0
  return { angle, isMajor }
})

export function EndfieldIntro() {
  const pathname = usePathname()
  const [phase, setPhase] = useState<Phase>("idle")
  const [progress, setProgress] = useState(0)
  const rafRef = useRef<number | null>(null)
  const timersRef = useRef<number[]>([])

  const clearScheduled = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }, [])

  const finishImmediately = useCallback(() => {
    clearScheduled()
    try {
      sessionStorage.setItem(STORAGE_KEY, "1")
    } catch {
      // Ignore storage restrictions
    }
    setPhase("idle")
  }, [clearScheduled])

  const startSequence = useCallback(
    (force = false) => {
      if (typeof window === "undefined") return
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
      if (reducedMotion && !force) return

      clearScheduled()
      setProgress(0)
      setPhase("booting")

      const startTime = performance.now()

      const tick = (now: number) => {
        const elapsed = now - startTime
        const t = Math.min(1, elapsed / BOOT_DURATION_MS)
        // Industrial stepped ease-out feel
        const eased = 1 - Math.pow(1 - t, 3)
        const nextVal = Math.min(100, Math.round(eased * 100))
        setProgress(nextVal)

        if (t < 1) {
          rafRef.current = requestAnimationFrame(tick)
        } else {
          setProgress(100)
          setPhase("locked")
          const splitTimer = window.setTimeout(() => {
            setPhase("splitting")
            const doneTimer = window.setTimeout(() => {
              try {
                sessionStorage.setItem(STORAGE_KEY, "1")
              } catch {
                // Ignore
              }
              setPhase("idle")
            }, SPLIT_DURATION_MS)
            timersRef.current.push(doneTimer)
          }, HOLD_AT_100_MS)
          timersRef.current.push(splitTimer)
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    },
    [clearScheduled]
  )

  // Auto-play once per browser session on the homepage (or ?intro=1 preview param)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const forcePreview = params.get("intro") === "1"

    let alreadySeen = false
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1"
    } catch {
      alreadySeen = false
    }

    if (forcePreview || (pathname === "/" && !alreadySeen)) {
      const id = window.setTimeout(() => startSequence(forcePreview), 20)
      timersRef.current.push(id)
    }

    function onReplay() {
      startSequence(true)
    }

    window.addEventListener("replay-endfield-intro", onReplay)
    return () => {
      window.removeEventListener("replay-endfield-intro", onReplay)
      clearScheduled()
    }
  }, [clearScheduled, pathname, startSequence])

  // Lock page scroll while shutters are engaged
  useEffect(() => {
    if (phase === "idle") return
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.documentElement.style.overflow = prevOverflow
    }
  }, [phase])

  // Keyboard skip (Escape / Space / Enter)
  useEffect(() => {
    if (phase === "idle") return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        e.preventDefault()
        finishImmediately()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [finishImmediately, phase])

  if (phase === "idle") return null

  const isSplitting = phase === "splitting"
  const isLocked = phase === "locked"
  const seqCode = (4.1 + (progress / 100) * 0.892).toFixed(3)
  const stageText =
    progress < 38
      ? "LOADING SYSTEM INTEGRITY"
      : progress < 78
        ? "CALIBRATING OPTICAL RETICLE"
        : progress < 100
          ? "INITIALIZING INTERFACE"
          : "PROTOCOL ONLINE // UNLOCKING"

  return (
    <div
      role="presentation"
      aria-label="Endfield 启动动画"
      className="fixed inset-0 z-[100] overflow-hidden select-none"
    >
      {/* UPPER MECHANICAL BLAST SHUTTER */}
      <div
        className="bg-canvas bg-endfield-grid absolute inset-x-0 top-0 h-1/2 overflow-hidden border-b border-strong/20 transition-transform duration-[620ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transform: isSplitting ? "translateY(-102%)" : "translateY(0%)",
        }}
      >
        {/* Top Hazard Caution Band */}
        <div className="flex h-3 w-full items-center bg-strong">
          <div className="bg-hazard-endfield mx-auto h-full w-3/5 max-w-3xl" />
        </div>

        {/* Top-Right Topographic Contour Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          fill="none"
          className="pointer-events-none absolute -top-10 -right-10 h-80 w-[440px] text-ink opacity-[0.07]"
        >
          <path
            d="M80 10C150 110 270 120 370 195C470 270 510 340 590 385"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M150 -10C210 85 320 100 415 165C500 225 540 295 610 330"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />
          <path
            d="M230 -20C280 65 370 85 455 140C530 190 570 245 620 275"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        {/* Top HUD Telemetry Corners */}
        <div className="mx-auto flex max-w-[1600px] items-start justify-between px-6 pt-5 font-mono text-[11px] tracking-[0.16em] text-ink-secondary uppercase sm:px-10">
          <div className="border-l-2 border-strong pl-3 dark:border-accent">
            <p className="font-semibold text-ink">
              TALOS-II {"//"} AI.INFRA {"//"} PROTOCOL
            </p>
            <p className="mt-0.5 text-[10px] text-ink-muted">
              STATUS: {isLocked ? "LOCKED" : "ENGAGED"}
            </p>
          </div>
          <div className="hidden text-right sm:block">
            <p className="font-semibold text-ink">
              SYS.BOOT {"//"} SEQ: 0{seqCode}
            </p>
            <p className="mt-0.5 text-[10px] text-ink-muted">
              L14nY1 FIELD LOG TERMINAL
            </p>
          </div>
        </div>
      </div>

      {/* LOWER MECHANICAL BLAST SHUTTER */}
      <div
        className="bg-canvas bg-endfield-grid absolute inset-x-0 bottom-0 h-1/2 overflow-hidden border-t border-strong/20 transition-transform duration-[620ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transform: isSplitting ? "translateY(102%)" : "translateY(0%)",
        }}
      >
        {/* Bottom-Left Topographic Contour Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          fill="none"
          className="pointer-events-none absolute -bottom-12 -left-12 h-80 w-[440px] text-ink opacity-[0.07]"
        >
          <path
            d="M-20 80C90 130 140 220 230 295C320 370 430 385 520 420"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-20 150C75 195 120 270 195 335C270 400 365 415 445 440"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />
        </svg>

        {/* Bottom HUD Corners + Skip Trigger */}
        <div className="absolute inset-x-0 bottom-7 mx-auto flex max-w-[1600px] items-end justify-between px-6 font-mono text-[11px] tracking-[0.16em] uppercase sm:px-10">
          <div className="border-l-2 border-strong pl-3 dark:border-accent">
            <p className="font-semibold text-ink">
              SECTOR: TALOS-II {"//"} GRID: 44-09-E
            </p>
            <p className="mt-0.5 text-[10px] text-ink-muted">
              OPTICAL HANDSHAKE · 60HZ
            </p>
          </div>

          <button
            type="button"
            onClick={finishImmediately}
            className="group relative cursor-pointer border border-strong/40 bg-surface px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.18em] text-ink transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px h-2 w-2 border-t-2 border-l-2 border-strong dark:border-accent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-px -bottom-px h-2 w-2 border-r-2 border-b-2 border-strong dark:border-accent"
            />
            [SKIP]
          </button>
        </div>

        {/* Bottom Hazard Caution Band */}
        <div className="absolute inset-x-0 bottom-0 flex h-3 w-full items-center bg-strong">
          <div className="bg-hazard-endfield mx-auto h-full w-3/5 max-w-3xl" />
        </div>
      </div>

      {/* FULL-WIDTH LUMINOUS YELLOW OPTICAL LASER SEAM (THE CUTTING LINE) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 transition-opacity duration-300"
        style={{ opacity: isSplitting ? 0 : 1 }}
      >
        {/* Soft optical bloom */}
        <div className="animate-endfield-laser absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-accent/30 blur-[6px]" />
        {/* Crisp high-contrast mechanical cutting laser */}
        <div className="animate-endfield-laser relative h-[3px] w-full bg-accent shadow-[0_0_18px_2px_rgba(255,230,0,0.9),0_0_1px_1px_rgba(24,26,31,0.28)]" />
      </div>

      {/* CENTERPIECE: OCTAGONAL CAD RETICLE (DEAD-CENTER ON LASER) + L14nY1 KINETIC BRANDING */}
      <div
        className="pointer-events-none absolute inset-0 z-30 transition-all duration-300 ease-out"
        style={{
          opacity: isSplitting ? 0 : 1,
          transform: isSplitting ? "scale(1.06)" : "scale(1)",
        }}
      >
        {/* Octagonal Reticle Assembly — mathematically aligned with the 50% horizontal laser seam */}
        <div className="absolute top-1/2 left-1/2 flex h-56 w-56 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-72 sm:w-72">
          {/* 4 Dual-Layered Corner Viewfinder Brackets (Yellow Outer + Carbon Inner) */}
          <div className="animate-endfield-bracket pointer-events-none absolute inset-0">
            {/* Top-Left */}
            <span className="absolute top-0 left-0 h-7 w-7 border-t-[3px] border-l-[3px] border-accent" />
            <span className="absolute top-1.5 left-1.5 h-5 w-5 border-t-2 border-l-2 border-strong dark:border-ink" />
            {/* Top-Right */}
            <span className="absolute top-0 right-0 h-7 w-7 border-t-[3px] border-r-[3px] border-accent" />
            <span className="absolute top-1.5 right-1.5 h-5 w-5 border-t-2 border-r-2 border-strong dark:border-ink" />
            {/* Bottom-Left */}
            <span className="absolute bottom-0 left-0 h-7 w-7 border-b-[3px] border-l-[3px] border-accent" />
            <span className="absolute bottom-1.5 left-1.5 h-5 w-5 border-b-2 border-l-2 border-strong dark:border-ink" />
            {/* Bottom-Right */}
            <span className="absolute right-0 bottom-0 h-7 w-7 border-r-[3px] border-b-[3px] border-accent" />
            <span className="absolute right-1.5 bottom-1.5 h-5 w-5 border-r-2 border-b-2 border-strong dark:border-ink" />
          </div>

          {/* Lock-In Pulse Shockwave Ring */}
          {isLocked && (
            <span
              aria-hidden="true"
              className="animate-endfield-pulse-ring absolute inset-4 rounded-full border-2 border-accent"
            />
          )}

          {/* Precision Multi-Ring Mechanical Reticle SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 320"
            className="h-full w-full text-ink"
            fill="none"
          >
            {/* Outer Octagonal Armor Housing */}
            <polygon
              points="100,18 220,18 302,100 302,220 220,302 100,302 18,220 18,100"
              stroke="currentColor"
              strokeWidth="2.4"
              fill="var(--bg-surface)"
              fillOpacity="0.88"
            />
            <polygon
              points="105,27 215,27 293,105 293,215 215,293 105,293 27,215 27,105"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.45"
            />

            {/* 4 Chamfered Carbon Armor Bevel Bars */}
            <line x1="132" y1="22" x2="188" y2="22" stroke="currentColor" strokeWidth="6" />
            <line x1="132" y1="298" x2="188" y2="298" stroke="currentColor" strokeWidth="6" />
            <line x1="22" y1="132" x2="22" y2="188" stroke="currentColor" strokeWidth="6" />
            <line x1="298" y1="132" x2="298" y2="188" stroke="currentColor" strokeWidth="6" />

            {/* Clockwise Rotating 72-Tick Degree Calibration Ring */}
            <g className="animate-endfield-cw">
              <circle
                cx="160"
                cy="160"
                r="116"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
              {DEGREE_TICKS.map(({ angle, isMajor }) => (
                <line
                  key={angle}
                  x1="160"
                  y1={isMajor ? "44" : "48"}
                  x2="160"
                  y2="56"
                  stroke="currentColor"
                  strokeWidth={isMajor ? "1.8" : "0.9"}
                  strokeOpacity={isMajor ? "0.9" : "0.45"}
                  transform={`rotate(${angle} 160 160)`}
                />
              ))}
            </g>

            {/* Counter-Clockwise Segmented Optical Aperture Arcs */}
            <g className="animate-endfield-ccw">
              <circle
                cx="160"
                cy="160"
                r="88"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="48 22 14 22"
                strokeOpacity="0.7"
              />
              <circle
                cx="160"
                cy="160"
                r="62"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="8 6"
                strokeOpacity="0.45"
              />
            </g>

            {/* Central Precision Optical Crosshair & Yellow Core */}
            <line x1="160" y1="118" x2="160" y2="144" stroke="currentColor" strokeWidth="1.5" />
            <line x1="160" y1="176" x2="160" y2="202" stroke="currentColor" strokeWidth="1.5" />
            <line x1="118" y1="160" x2="144" y2="160" stroke="currentColor" strokeWidth="1.5" />
            <line x1="176" y1="160" x2="202" y2="160" stroke="currentColor" strokeWidth="1.5" />
            <polygon
              points="160,144 176,160 160,176 144,160"
              stroke="currentColor"
              strokeWidth="2"
              fill="var(--bg-surface)"
            />
            <rect x="155" y="155" width="10" height="10" fill="#FFE600" />
          </svg>
        </div>

        {/* Bold Display Title + Calibrated Yellow Progress Bar (anchored below reticle) */}
        <div className="absolute top-[calc(50%+130px)] left-1/2 w-[calc(100%-3rem)] max-w-sm -translate-x-1/2 text-center sm:top-[calc(50%+162px)]">
          <h1 className="animate-endfield-title font-display text-4xl font-bold tracking-[0.06em] text-ink sm:text-5xl">
            L14nY1
          </h1>
          <p className="animate-endfield-title mt-1 font-mono text-[10px] tracking-[0.26em] text-ink-muted uppercase">
            AI INFRASTRUCTURE {"//"} FIELD LOG
          </p>

          {/* Endfield Yellow Progress Bar */}
          <div className="relative mt-4 h-3.5 w-full border border-strong/75 bg-[#E7E9EE] p-0.5 dark:border-hairline dark:bg-[#1B1E24]">
            <div
              className="h-full bg-accent transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
            <span>{stageText}</span>
            <span className="font-bold text-ink">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
