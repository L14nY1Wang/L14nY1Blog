"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"

const STORAGE_KEY = "l14ny1-endfield-intro-seen"
const BOOT_DURATION_MS = 1850
const HOLD_AT_100_MS = 480
const SPLIT_DURATION_MS = 680

function getRotorAngle(t: number): number {
  if (t >= 1) return 0
  if (t <= 0) return -45
  // Heavy mechanical deceleration from -45deg to 0deg with subtle 0.9deg detent settle
  if (t < 0.92) {
    const u = t / 0.92
    const eased = 1 - Math.pow(1 - u, 2.2)
    return -45 + eased * 45.9
  }
  const settle = (t - 0.92) / 0.08
  return 0.9 * (1 - settle * settle)
}

type Phase = "idle" | "booting" | "locked" | "splitting"

const DEGREE_TICKS = Array.from({ length: 72 }, (_, idx) => ({
  angle: idx * 5,
  isMajor: idx % 6 === 0,
}))

const MINIMAL_SIGNALS = [
  { at: 12, label: "HBM3", state: "SYNC" },
  { at: 48, label: "NVLINK", state: "LOCK" },
  { at: 84, label: "CORE", state: "IGNITE" },
]

export function EndfieldIntro() {
  const pathname = usePathname()
  const [phase, setPhase] = useState<Phase>("idle")
  const [progress, setProgress] = useState(0)
  const [angleDeg, setAngleDeg] = useState(-45)
  const rafRef = useRef<number | null>(null)
  const timersRef = useRef<number[]>([])
  const coreRotorRef = useRef<HTMLDivElement | null>(null)
  const outerRingRef = useRef<SVGGElement | null>(null)
  const innerRingRef = useRef<SVGGElement | null>(null)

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
      setAngleDeg(-45)
      setPhase("booting")

      const startTime = performance.now()

      const tick = (now: number) => {
        const elapsed = now - startTime
        const t = Math.min(1, elapsed / BOOT_DURATION_MS)
        const easedProgress = 1 - Math.pow(1 - t, 2.2)
        const nextVal = Math.min(100, Math.round(easedProgress * 100))
        const nextAngle = getRotorAngle(t)

        if (coreRotorRef.current) {
          coreRotorRef.current.style.transform = `rotate(${nextAngle.toFixed(3)}deg)`
        }
        if (outerRingRef.current) {
          const ringAngle = -(nextAngle * 0.5)
          outerRingRef.current.style.transform = `rotate(${ringAngle.toFixed(3)}deg)`
        }
        if (innerRingRef.current) {
          const innerAngle = nextAngle * 0.75
          innerRingRef.current.style.transform = `rotate(${innerAngle.toFixed(3)}deg)`
        }

        setProgress(nextVal)
        setAngleDeg(nextAngle)

        if (t < 1) {
          rafRef.current = requestAnimationFrame(tick)
        } else {
          if (coreRotorRef.current) {
            coreRotorRef.current.style.transform = "rotate(0deg)"
          }
          if (outerRingRef.current) {
            outerRingRef.current.style.transform = "rotate(0deg)"
          }
          if (innerRingRef.current) {
            innerRingRef.current.style.transform = "rotate(0deg)"
          }
          setProgress(100)
          setAngleDeg(0)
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
    progress < 36
      ? "CALIBRATING PROTOCOL"
      : progress < 76
        ? "SPOOLING CORE"
        : progress < 100
          ? "UNLOCKING GATE"
          : "ACCESS GRANTED"

  return (
    <div
      role="presentation"
      aria-label="Endfield 启动动画"
      className={`fixed inset-0 z-[100] overflow-hidden select-none ${
        isLocked ? "animate-endfield-impact" : ""
      }`}
    >
      {/* SECONDARY STAGGERED INNER AIRLOCK FLAPS (PEEL 75ms AFTER MAIN CAD DOORS) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1/2 border-b-[3px] border-accent bg-[#14171D] transition-transform duration-[640ms] delay-[75ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transform: isSplitting ? "translateY(-106%)" : "translateY(0%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 border-t-[3px] border-accent bg-[#14171D] transition-transform duration-[640ms] delay-[75ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transform: isSplitting ? "translateY(106%)" : "translateY(0%)",
        }}
      />

      {/* UPPER STYLIZED TECHNICAL-CAD BLAST SHUTTER */}
      <div
        className="absolute inset-x-0 top-0 z-20 h-1/2 overflow-hidden border-b-2 border-strong bg-canvas transition-transform duration-[660ms] ease-[cubic-bezier(0.76,0,0.24,1)] dark:border-accent/70"
        style={{
          transform: isSplitting ? "translateY(-106%)" : "translateY(0%)",
        }}
      >
        {/* Seamless top half of stylized CAD blast-gate illustration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[200%] w-full bg-cover bg-center"
          style={{ backgroundImage: "var(--intro-gate-img)" }}
        />
        {/* Clean blueprint mist to keep foreground crisp & minimalist */}
        <div
          aria-hidden="true"
          className="bg-endfield-grid pointer-events-none absolute inset-0 bg-canvas/28 dark:bg-[#0D1016]/32"
        />

        {/* Top Marching Caution Belt */}
        <div className="relative z-10 flex h-3.5 w-full items-center justify-between border-b border-strong bg-[#15171D] px-5 sm:px-8">
          <span className="hidden font-mono text-[9px] font-semibold tracking-[0.22em] text-accent uppercase md:inline">
            GATE-01 {"//"} SEALED
          </span>
          <div className="bg-hazard-endfield animate-hazard-march mx-auto h-full w-full max-w-2xl" />
          <span className="hidden font-mono text-[9px] font-semibold tracking-[0.22em] text-white/75 uppercase md:inline">
            TALOS-SPEC
          </span>
        </div>

        {/* Minimalist Corner Blueprint Callouts (Frameless) */}
        <div className="relative z-10 mx-auto flex max-w-[1600px] items-start justify-between px-6 pt-5 font-mono text-[11px] tracking-[0.16em] uppercase sm:px-10">
          <div className="border-l-[3px] border-strong bg-surface/82 px-3 py-1 backdrop-blur-xs dark:border-accent dark:bg-[#11141B]/80">
            <p className="font-bold text-ink">
              TALOS-II {"//"} AI.INFRA
            </p>
            <p className="text-[10px] text-ink-secondary">
              {isLocked ? "PROTOCOL UNLOCKED" : "SYSTEM ENGAGED"}
            </p>
          </div>

          <div className="hidden border-r-[3px] border-strong bg-surface/82 px-3 py-1 text-right backdrop-blur-xs sm:block dark:border-accent dark:bg-[#11141B]/80">
            <p className="font-bold text-ink">
              ALIGN: {angleDeg > 0 ? "+" : ""}
              {angleDeg.toFixed(1)}° {"//"} 0{seqCode}
            </p>
            <p className="text-[10px] text-ink-secondary">L14nY1 FIELD LOG</p>
          </div>
        </div>

        {/* Ultra-Clean Minimal Telemetry Ticks (Left Margin, Desktop) */}
        <div className="pointer-events-none absolute bottom-5 left-10 z-10 hidden space-y-1 font-mono text-[10px] tracking-[0.16em] uppercase lg:block">
          {MINIMAL_SIGNALS.map((sig) => {
            const active = progress >= sig.at
            return (
              <div
                key={sig.label}
                className={`inline-flex items-center gap-2 bg-surface/82 px-2.5 py-0.5 backdrop-blur-xs transition-opacity duration-200 dark:bg-[#11141B]/80 ${
                  active ? "opacity-100" : "opacity-30"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 ${
                    active ? "bg-accent" : "bg-ink-muted"
                  }`}
                />
                <span className="font-semibold text-ink">{sig.label}</span>
                <span className="text-ink-muted">{"//"}</span>
                <span className="font-bold text-accent-text">{sig.state}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* LOWER STYLIZED TECHNICAL-CAD BLAST SHUTTER */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 h-1/2 overflow-hidden border-t-2 border-strong bg-canvas transition-transform duration-[660ms] ease-[cubic-bezier(0.76,0,0.24,1)] dark:border-accent/70"
        style={{
          transform: isSplitting ? "translateY(106%)" : "translateY(0%)",
        }}
      >
        {/* Seamless bottom half of stylized CAD blast-gate illustration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[200%] w-full bg-cover bg-center"
          style={{ backgroundImage: "var(--intro-gate-img)" }}
        />
        <div
          aria-hidden="true"
          className="bg-endfield-grid pointer-events-none absolute inset-0 bg-canvas/28 dark:bg-[#0D1016]/32"
        />

        {/* Minimalist Bottom-Left Sector Stamp */}
        <div className="absolute bottom-8 left-6 z-10 font-mono text-[10px] tracking-[0.16em] uppercase sm:left-10">
          <div className="border-l-[3px] border-strong bg-surface/82 px-3 py-1 backdrop-blur-xs dark:border-accent dark:bg-[#11141B]/80">
            <span className="font-bold text-ink">
              SECTOR: TALOS-II {"//"} 44-09-E
            </span>
          </div>
        </div>

        {/* Bottom Marching Caution Belt (Reverse) */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex h-3.5 w-full items-center justify-between border-t border-strong bg-[#15171D] px-5 sm:px-8">
          <span className="hidden font-mono text-[9px] font-semibold tracking-[0.22em] text-white/75 uppercase md:inline">
            HYDRAULIC GATE
          </span>
          <div className="bg-hazard-endfield animate-hazard-march-rev mx-auto h-full w-full max-w-2xl" />
          <span className="hidden font-mono text-[9px] font-semibold tracking-[0.22em] text-accent uppercase md:inline">
            ENDFIELD OS
          </span>
        </div>
      </div>

      {/* VERTICAL OPTICAL SCANLINE SWEEP */}
      {!isSplitting && (
        <div
          aria-hidden="true"
          className="animate-endfield-scanline pointer-events-none absolute inset-x-0 top-0 z-25 h-12 bg-gradient-to-b from-transparent via-accent/18 to-accent/45"
        >
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-accent shadow-[0_0_14px_2px_rgba(255,230,0,0.8)]" />
        </div>
      )}

      {/* FULL-WIDTH LUMINOUS YELLOW OPTICAL CUTTING LASER + IGNITION FLASH */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 transition-opacity duration-250"
        style={{ opacity: isSplitting ? 0 : 1 }}
      >
        <div
          className={`animate-endfield-laser absolute inset-x-0 top-1/2 -translate-y-1/2 transition-all duration-200 ${
            isLocked
              ? "h-12 bg-accent/65 blur-[12px]"
              : "h-3.5 bg-accent/35 blur-[6px]"
          }`}
        />
        <div
          className={`animate-endfield-laser relative w-full transition-all duration-200 ${
            isLocked
              ? "h-[5px] bg-white shadow-[0_0_30px_8px_rgba(255,230,0,1)]"
              : "h-[3px] bg-accent shadow-[0_0_18px_3px_rgba(255,230,0,0.9),0_0_1px_1px_rgba(21,23,29,0.4)]"
          }`}
        />
        {isLocked && (
          <div className="animate-endfield-flash absolute inset-x-0 top-1/2 h-32 -translate-y-1/2 bg-gradient-to-b from-transparent via-accent/70 to-transparent" />
        )}
      </div>

      {/* CENTERPIECE: OCTAGONAL AVATAR-STYLE CAD CORE + 4 YELLOW DIAMONDS + HYDRAULIC CLAMPS */}
      <div
        className="pointer-events-none absolute inset-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          opacity: isSplitting ? 0 : 1,
          transform: isSplitting ? "scale(1.85)" : "scale(1)",
        }}
      >
        {/* Sleek Left Hydraulic Clamp */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 hidden h-24 w-12 -translate-y-1/2 items-center transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] sm:flex"
          style={{
            transform: `translate(${isLocked || isSplitting ? "-292px" : "-236px"}, -50%)`,
          }}
        >
          <div className="flex h-full w-full items-center justify-end gap-1.5">
            <div className="h-16 w-1.5 bg-accent" />
            <div className="flex h-24 w-7 flex-col justify-between border-2 border-strong bg-surface p-1 dark:border-accent dark:bg-[#14171F]">
              <span className="h-2 w-full bg-strong dark:bg-accent" />
              <span className="h-2 w-full bg-strong dark:bg-accent" />
            </div>
          </div>
        </div>

        {/* Sleek Right Hydraulic Clamp */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 hidden h-24 w-12 -translate-y-1/2 items-center transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] sm:flex"
          style={{
            transform: `translate(${isLocked || isSplitting ? "244px" : "188px"}, -50%)`,
          }}
        >
          <div className="flex h-full w-full items-center justify-start gap-1.5">
            <div className="flex h-24 w-7 flex-col justify-between border-2 border-strong bg-surface p-1 dark:border-accent dark:bg-[#14171F]">
              <span className="h-2 w-full bg-strong dark:bg-accent" />
              <span className="h-2 w-full bg-strong dark:bg-accent" />
            </div>
            <div className="h-16 w-1.5 bg-accent" />
          </div>
        </div>

        {/* Central Octagonal Medallion — Directly Echoes Operator Avatar */}
        <div className="absolute top-1/2 left-1/2 flex h-60 w-60 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-80 sm:w-80">
          {/* Triple Clean Shockwave Explosion Rings at 100% */}
          {isLocked && (
            <>
              <span
                aria-hidden="true"
                className="animate-endfield-shockwave absolute inset-2 rounded-full border-[3px] border-accent shadow-[0_0_24px_rgba(255,230,0,0.9)]"
              />
              <span
                aria-hidden="true"
                className="animate-endfield-shockwave absolute inset-6 rounded-full border-2 border-white/95"
                style={{ animationDelay: "85ms" }}
              />
              <span
                aria-hidden="true"
                className="animate-endfield-shockwave absolute inset-10 rounded-full border-2 border-accent"
                style={{ animationDelay: "170ms" }}
              />
            </>
          )}

          {/* 4 Minimalist Viewfinder Corner Brackets */}
          <div className="animate-endfield-bracket pointer-events-none absolute -inset-3">
            <span className="absolute top-0 left-0 h-7 w-7 border-t-[3px] border-l-[3px] border-accent" />
            <span className="absolute top-1.5 left-1.5 h-4 w-4 border-t-2 border-l-2 border-strong dark:border-white" />

            <span className="absolute top-0 right-0 h-7 w-7 border-t-[3px] border-r-[3px] border-accent" />
            <span className="absolute top-1.5 right-1.5 h-4 w-4 border-t-2 border-r-2 border-strong dark:border-white" />

            <span className="absolute bottom-0 left-0 h-7 w-7 border-b-[3px] border-l-[3px] border-accent" />
            <span className="absolute bottom-1.5 left-1.5 h-4 w-4 border-b-2 border-l-2 border-strong dark:border-white" />

            <span className="absolute right-0 bottom-0 h-7 w-7 border-r-[3px] border-b-[3px] border-accent" />
            <span className="absolute right-1.5 bottom-1.5 h-4 w-4 border-r-2 border-b-2 border-strong dark:border-white" />
          </div>

          {/* Recessed Precision Circular Bearing Chamber (Theme-Adaptive) + Rigid Rotating Octagonal Core (-45deg → 0deg Lock) */}
          <div
            className={`relative flex h-[78%] w-[78%] items-center justify-center rounded-full border-2 border-strong/55 bg-[#ECEFF4] p-2 shadow-[inset_0_4px_14px_rgba(24,26,31,0.14)] transition-all duration-250 dark:border-accent/55 dark:bg-[#1A1E26] dark:shadow-[inset_0_6px_20px_rgba(0,0,0,0.65)] ${
              isLocked
                ? "scale-[1.03] border-strong shadow-[inset_0_0_20px_rgba(255,230,0,0.32),0_0_28px_rgba(255,230,0,0.5)] dark:border-accent dark:shadow-[inset_0_0_24px_rgba(255,230,0,0.35),0_0_32px_rgba(255,230,0,0.5)]"
                : ""
            }`}
          >
            {/* Rigid Rotating Octagonal Rotor (turns freely inside circular bearing with zero corner clipping) */}
            <div
              ref={coreRotorRef}
              style={{ transform: "rotate(-45deg)" }}
              className={`relative flex h-[90%] w-[90%] items-center justify-center will-change-transform ${
                isLocked
                  ? "drop-shadow-[0_0_18px_rgba(255,230,0,0.85)]"
                  : "drop-shadow-[0_4px_10px_rgba(24,26,31,0.22)] dark:drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)]"
              }`}
            >
              <div className="clip-octagon relative h-full w-full overflow-hidden bg-strong/85 p-[2.5px] dark:bg-[#232730]">
                <div
                  aria-hidden="true"
                  className={`clip-octagon h-full w-full bg-cover bg-center transition-[filter] duration-300 ${
                    isLocked
                      ? "brightness-115 contrast-115 saturate-130"
                      : "brightness-100 contrast-105"
                  }`}
                  style={{
                    backgroundImage: 'url("/images/intro/core-reactor.jpg")',
                  }}
                />
                {/* Machined metallic sheen + central yellow core ignition bloom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,230,0,0.58) 0%, rgba(255,230,0,0.1) 34%, transparent 66%)",
                    opacity: isLocked ? 1 : 0.18 + (progress / 100) * 0.4,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Crisp Graphic Octagon Frame + Progress-Synced CAD Calibration Rings + 4 Signature Yellow Diamonds */}
          <svg
            aria-hidden="true"
            viewBox="0 0 340 340"
            className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]"
            fill="none"
          >
            {/* Bold Clean Octagonal Outline (matching Avatar Frame) */}
            <polygon
              points="104,22 236,22 318,104 318,236 236,318 104,318 22,236 22,104"
              stroke="var(--border-strong)"
              strokeWidth="3.5"
              className="dark:stroke-white/90"
            />
            <polygon
              points="110,31 230,31 309,110 309,230 230,309 110,309 31,230 31,110"
              stroke="var(--border-hairline)"
              strokeWidth="1.2"
              className="dark:stroke-accent/55"
            />

            {/* Progress-Synced Counter-Rotating 72-Tick Calibration Ring (+22.5deg → 0deg Lock) */}
            <g
              ref={outerRingRef}
              style={{
                transformOrigin: "170px 170px",
                transform: "rotate(22.5deg)",
              }}
            >
              {DEGREE_TICKS.map(({ angle, isMajor }) => (
                <line
                  key={angle}
                  x1="170"
                  y1={isMajor ? "38" : "42"}
                  x2="170"
                  y2="47"
                  stroke={isMajor ? "var(--accent-text)" : "var(--ink-muted)"}
                  strokeWidth={isMajor ? "2" : "1"}
                  strokeOpacity={isMajor ? "0.95" : "0.55"}
                  transform={`rotate(${angle} 170 170)`}
                />
              ))}
            </g>

            {/* Progress-Synced Inner Optical Aperture Ring (-33.75deg → 0deg Lock) */}
            <g
              ref={innerRingRef}
              style={{
                transformOrigin: "170px 170px",
                transform: "rotate(-33.75deg)",
              }}
            >
              <circle
                cx="170"
                cy="170"
                r="118"
                stroke="var(--accent-text)"
                strokeWidth="1.5"
                strokeDasharray="44 26 12 26"
                strokeOpacity="0.85"
              />
            </g>

            {/* 4 Signature Yellow Diamond Lock-Nodes (N / S / E / W — directly from Avatar!) */}
            {/* Top Diamond */}
            <polygon
              points="170,8 184,22 170,36 156,22"
              fill="#FFE600"
              stroke="#15171D"
              strokeWidth="2.4"
              className="transition-transform duration-300"
              style={{
                transform: isLocked ? "translateY(-14px)" : "translateY(0px)",
              }}
            />
            {/* Bottom Diamond */}
            <polygon
              points="170,304 184,318 170,332 156,318"
              fill="#FFE600"
              stroke="#15171D"
              strokeWidth="2.4"
              className="transition-transform duration-300"
              style={{
                transform: isLocked ? "translateY(14px)" : "translateY(0px)",
              }}
            />
            {/* Left Diamond */}
            <polygon
              points="8,170 22,156 36,170 22,184"
              fill="#FFE600"
              stroke="#15171D"
              strokeWidth="2.4"
              className="transition-transform duration-300"
              style={{
                transform: isLocked ? "translateX(-14px)" : "translateX(0px)",
              }}
            />
            {/* Right Diamond */}
            <polygon
              points="304,170 318,156 332,170 318,184"
              fill="#FFE600"
              stroke="#15171D"
              strokeWidth="2.4"
              className="transition-transform duration-300"
              style={{
                transform: isLocked ? "translateX(14px)" : "translateX(0px)",
              }}
            />
          </svg>
        </div>

        {/* Clean Architectural Branding + Calibrated Progress Plate */}
        <div className="cut-sm absolute top-[calc(50%+144px)] left-1/2 w-[calc(100%-2.5rem)] max-w-sm -translate-x-1/2 border-2 border-strong bg-surface/95 px-6 py-3.5 text-center backdrop-blur-xs sm:top-[calc(50%+182px)] dark:border-accent/65 dark:bg-[#11141B]/94">
          <div className="flex items-center justify-center gap-2.5">
            <h1 className="animate-endfield-title font-display text-3xl font-bold tracking-[0.08em] text-ink sm:text-4xl">
              L14nY1
            </h1>
            {isLocked && (
              <span className="bg-accent px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-[0.18em] text-accent-ink uppercase">
                UNLOCKED
              </span>
            )}
          </div>

          <p className="animate-endfield-title mt-0.5 font-mono text-[10px] tracking-[0.24em] text-ink-secondary uppercase">
            AI INFRASTRUCTURE {"//"} FIELD LOG
          </p>

          {/* Crisp Graphic Progress Gauge */}
          <div className="relative mt-3 h-3 w-full overflow-hidden border border-strong bg-elevated p-0.5 dark:border-hairline dark:bg-[#1A1E27]">
            <div
              className="h-full bg-accent transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
            <span className="font-medium text-ink-secondary">{stageText}</span>
            <span className="font-bold text-ink">
              {progress.toString().padStart(3, "0")}%
            </span>
          </div>
        </div>
      </div>

      {/* CLEAN FLOATING [SKIP] BUTTON (FADES OUT AS DOORS SPLIT) */}
      <button
        type="button"
        onClick={finishImmediately}
        style={{
          opacity: isSplitting ? 0 : 1,
          pointerEvents: isSplitting ? "none" : "auto",
        }}
        className="group fixed right-6 bottom-8 z-50 cursor-pointer border-2 border-strong bg-surface/95 px-4 py-1.5 font-mono text-xs font-bold tracking-[0.2em] text-ink transition-all duration-200 hover:bg-accent hover:text-accent-ink sm:right-10 dark:border-accent/70 dark:bg-[#11141B]/94"
      >
        [SKIP]
      </button>
    </div>
  )
}
