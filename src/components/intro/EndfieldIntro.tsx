"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"

const STORAGE_KEY = "l14ny1-endfield-intro-seen"
const BOOT_DURATION_MS = 1650
const HOLD_AT_100_MS = 380
const SPLIT_DURATION_MS = 720

type Phase = "idle" | "booting" | "locked" | "splitting"

const DEGREE_TICKS = Array.from({ length: 72 }, (_, idx) => ({
  angle: idx * 5,
  isMajor: idx % 6 === 0,
}))

const KERNEL_LOGS = [
  { at: 6, code: "MEM.01", text: "MOUNT HBM3 // 3.35 TB/S" },
  { at: 24, code: "NET.02", text: "NVLINK TOPOLOGY SYNC" },
  { at: 46, code: "INF.03", text: "PAGED KV-CACHE LOCKED" },
  { at: 68, code: "COL.04", text: "ALLREDUCE RING VERIFIED" },
  { at: 88, code: "SYS.05", text: "REACTOR CORE IGNITION" },
]

const EQ_BARS = [
  { delay: "0ms", height: "58%" },
  { delay: "90ms", height: "86%" },
  { delay: "180ms", height: "42%" },
  { delay: "60ms", height: "96%" },
  { delay: "220ms", height: "68%" },
  { delay: "140ms", height: "100%" },
  { delay: "40ms", height: "74%" },
  { delay: "190ms", height: "88%" },
  { delay: "110ms", height: "54%" },
  { delay: "260ms", height: "78%" },
]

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
        // Aggressive kinetic ease-out curve
        const eased = 1 - Math.pow(1 - t, 2.6)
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
  const rpm = Math.round(1200 + (progress / 100) * 6480)
  const tempK = (284.2 + (progress / 100) * 44.6).toFixed(1)
  const stageText =
    progress < 34
      ? "ENGAGING HYDRAULIC LOCKS"
      : progress < 68
        ? "SPOOLING OPTICAL REACTOR"
        : progress < 100
          ? "PRESSURIZING AIRLOCK GATE"
          : "PROTOCOL ONLINE // BREACH OPEN"

  return (
    <div
      role="presentation"
      aria-label="Endfield 启动动画"
      className={`fixed inset-0 z-[100] overflow-hidden select-none ${
        isLocked ? "animate-endfield-impact" : ""
      }`}
    >
      {/* SECONDARY STAGGERED INNER AIRLOCK FLAPS (PEEL 75ms AFTER MAIN ARMOR) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1/2 border-b-2 border-accent bg-[#111318] transition-transform duration-[660ms] delay-[75ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transform: isSplitting ? "translateY(-106%)" : "translateY(0%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 border-t-2 border-accent bg-[#111318] transition-transform duration-[660ms] delay-[75ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transform: isSplitting ? "translateY(106%)" : "translateY(0%)",
        }}
      />

      {/* UPPER 3D ARMORED BLAST SHUTTER */}
      <div
        className="absolute inset-x-0 top-0 z-20 h-1/2 overflow-hidden border-b-2 border-strong/70 bg-canvas shadow-[0_14px_38px_rgba(0,0,0,0.28)] transition-transform duration-[680ms] ease-[cubic-bezier(0.76,0,0.24,1)] dark:border-accent/60"
        style={{
          transform: isSplitting ? "translateY(-106%)" : "translateY(0%)",
        }}
      >
        {/* Seamless top half of 2K 3D blast-door artwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[200%] w-full bg-cover bg-center"
          style={{ backgroundImage: "var(--intro-gate-img)" }}
        />
        {/* Subtle technical grid & atmospheric HUD vignette */}
        <div
          aria-hidden="true"
          className="bg-endfield-grid pointer-events-none absolute inset-0 bg-gradient-to-b from-canvas/45 via-canvas/15 to-canvas/30 dark:from-[#090B0E]/65 dark:via-[#090B0E]/20 dark:to-[#090B0E]/50"
        />

        {/* Top Marching Hazard Caution Belt */}
        <div className="relative z-10 flex h-4 w-full items-center justify-between border-b border-strong/80 bg-[#111215] px-4 sm:px-8">
          <span className="hidden font-mono text-[9px] font-semibold tracking-[0.22em] text-accent uppercase md:inline">
            GATE-01 {"//"} SEALED
          </span>
          <div className="bg-hazard-endfield animate-hazard-march mx-auto h-full w-full max-w-3xl" />
          <span className="hidden font-mono text-[9px] font-semibold tracking-[0.22em] text-white/75 uppercase md:inline">
            CLASS-IV ARMOR
          </span>
        </div>

        {/* Top HUD Corner Telemetry Plates */}
        <div className="relative z-10 mx-auto flex max-w-[1600px] items-start justify-between px-5 pt-4 font-mono text-[11px] tracking-[0.16em] uppercase sm:px-10 sm:pt-5">
          <div className="cut-sm border border-strong/40 border-l-[3px] border-l-accent bg-surface/88 px-3.5 py-2 shadow-sm backdrop-blur-xs dark:border-hairline dark:border-l-accent dark:bg-[#0D0F14]/84">
            <p className="font-bold text-ink">
              TALOS-II {"//"} AI.INFRA {"//"} PROTOCOL
            </p>
            <p className="mt-0.5 text-[10px] text-ink-secondary">
              GATE STATUS:{" "}
              <span className="font-semibold text-accent-text">
                {isLocked ? "OVERRIDE UNLOCKED" : "HYDRAULIC ENGAGED"}
              </span>
            </p>
          </div>

          <div className="cut-sm hidden border border-strong/40 border-r-[3px] border-r-strong bg-surface/88 px-3.5 py-2 text-right shadow-sm backdrop-blur-xs sm:block dark:border-hairline dark:border-r-accent dark:bg-[#0D0F14]/84">
            <p className="font-bold text-ink">
              SYS.BOOT {"//"} SEQ: 0{seqCode}
            </p>
            <p className="mt-0.5 text-[10px] text-ink-secondary">
              TURBINE: {rpm.toString().padStart(5, "0")} RPM · {tempK}K
            </p>
          </div>
        </div>

        {/* Left Flank Cascading AI Infra Kernel Boot Log (Desktop) */}
        <div className="pointer-events-none absolute bottom-6 left-6 z-10 hidden w-72 border border-strong/35 bg-surface/85 p-3 font-mono text-[10px] tracking-[0.1em] backdrop-blur-xs lg:left-10 lg:block dark:border-hairline dark:bg-[#0D0F14]/82">
          <div className="mb-2 flex items-center justify-between border-b border-hairline pb-1 text-[9px] font-semibold tracking-[0.18em] text-ink-muted uppercase">
            <span>KERNEL // TELEMETRY</span>
            <span className="inline-flex items-center gap-1 text-signal">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              LIVE
            </span>
          </div>
          <ul className="space-y-1">
            {KERNEL_LOGS.map((item) => {
              const active = progress >= item.at
              return (
                <li
                  key={item.code}
                  className={`flex items-center justify-between transition-opacity duration-200 ${
                    active ? "opacity-100" : "opacity-25"
                  }`}
                >
                  <span className="text-ink-muted">[{item.code}]</span>
                  <span className="ml-2 flex-1 truncate text-ink">
                    {item.text}
                  </span>
                  <span
                    className={`ml-2 font-bold ${
                      active ? "text-accent-text" : "text-ink-muted"
                    }`}
                  >
                    {active ? "OK" : ".."}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Right Flank Reactor Output Spectrum Meter (Desktop) */}
        <div className="pointer-events-none absolute right-6 bottom-6 z-10 hidden w-56 border border-strong/35 bg-surface/85 p-3 font-mono text-[10px] backdrop-blur-xs lg:right-10 lg:block dark:border-hairline dark:bg-[#0D0F14]/82">
          <div className="mb-2 flex items-center justify-between text-[9px] font-semibold tracking-[0.18em] text-ink-muted uppercase">
            <span>CORE // FLUX</span>
            <span className="font-bold text-ink">{progress}%</span>
          </div>
          <div className="flex h-11 items-end gap-1.5">
            {EQ_BARS.map((bar, idx) => (
              <span
                key={idx}
                className="animate-endfield-eq flex-1 bg-strong dark:bg-accent"
                style={{
                  height: bar.height,
                  animationDelay: bar.delay,
                  opacity: progress > idx * 9 ? 0.95 : 0.2,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* LOWER 3D ARMORED BLAST SHUTTER */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 h-1/2 overflow-hidden border-t-2 border-strong/70 bg-canvas shadow-[0_-14px_38px_rgba(0,0,0,0.28)] transition-transform duration-[680ms] ease-[cubic-bezier(0.76,0,0.24,1)] dark:border-accent/60"
        style={{
          transform: isSplitting ? "translateY(106%)" : "translateY(0%)",
        }}
      >
        {/* Seamless bottom half of 2K 3D blast-door artwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[200%] w-full bg-cover bg-center"
          style={{ backgroundImage: "var(--intro-gate-img)" }}
        />
        {/* Subtle technical grid & atmospheric HUD vignette */}
        <div
          aria-hidden="true"
          className="bg-endfield-grid pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/55 via-canvas/15 to-canvas/30 dark:from-[#090B0E]/70 dark:via-[#090B0E]/20 dark:to-[#090B0E]/50"
        />

        {/* Bottom-Left Coordinates Plate */}
        <div className="absolute bottom-8 left-5 z-10 font-mono text-[11px] tracking-[0.16em] uppercase sm:left-10">
          <div className="cut-sm border border-strong/40 border-l-[3px] border-l-accent bg-surface/88 px-3.5 py-2 shadow-sm backdrop-blur-xs dark:border-hairline dark:border-l-accent dark:bg-[#0D0F14]/84">
            <p className="font-bold text-ink">
              SECTOR: TALOS-II {"//"} GRID: 44-09-E
            </p>
            <p className="mt-0.5 text-[10px] text-ink-secondary">
              OPTICAL HANDSHAKE · 60HZ · PRESS ESC TO SKIP
            </p>
          </div>
        </div>

        {/* Bottom Marching Hazard Caution Belt (Reverse Direction) */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex h-4 w-full items-center justify-between border-t border-strong/80 bg-[#111215] px-4 sm:px-8">
          <span className="hidden font-mono text-[9px] font-semibold tracking-[0.22em] text-white/75 uppercase md:inline">
            HYDRAULIC RAIL // 02
          </span>
          <div className="bg-hazard-endfield animate-hazard-march-rev mx-auto h-full w-full max-w-3xl" />
          <span className="hidden font-mono text-[9px] font-semibold tracking-[0.22em] text-accent uppercase md:inline">
            ENDFIELD OS
          </span>
        </div>
      </div>

      {/* VERTICAL OPTICAL RADAR SCANLINE SWEEP */}
      {!isSplitting && (
        <div
          aria-hidden="true"
          className="animate-endfield-scanline pointer-events-none absolute inset-x-0 top-0 z-25 h-16 bg-gradient-to-b from-transparent via-accent/20 to-accent/55"
        >
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-accent shadow-[0_0_16px_2px_rgba(255,230,0,0.85)]" />
        </div>
      )}

      {/* FULL-WIDTH LUMINOUS YELLOW OPTICAL PLASMA SEAM + OVERDRIVE FLASH */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 transition-opacity duration-250"
        style={{ opacity: isSplitting ? 0 : 1 }}
      >
        {/* Wide luminous plasma bloom */}
        <div
          className={`animate-endfield-laser absolute inset-x-0 top-1/2 -translate-y-1/2 transition-all duration-200 ${
            isLocked
              ? "h-12 bg-accent/65 blur-[14px]"
              : "h-4 bg-accent/35 blur-[7px]"
          }`}
        />
        {/* Core cutting beam */}
        <div
          className={`animate-endfield-laser relative w-full transition-all duration-200 ${
            isLocked
              ? "h-[5px] bg-white shadow-[0_0_32px_8px_rgba(255,230,0,1)]"
              : "h-[3px] bg-accent shadow-[0_0_20px_3px_rgba(255,230,0,0.95),0_0_1px_1px_rgba(17,18,21,0.45)]"
          }`}
        />
        {/* Ignition overexposure flash */}
        {isLocked && (
          <div className="animate-endfield-flash absolute inset-x-0 top-1/2 h-36 -translate-y-1/2 bg-gradient-to-b from-transparent via-accent/70 to-transparent" />
        )}
      </div>

      {/* CENTERPIECE: HYDRAULIC CLAMPS + 3D TURBINE REACTOR CORE + CAD RETICLE + L14nY1 PLATE */}
      <div
        className="pointer-events-none absolute inset-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          opacity: isSplitting ? 0 : 1,
          transform: isSplitting ? "scale(1.85)" : "scale(1)",
        }}
      >
        {/* Left Hydraulic Locking Clamp (hugs outer octagon cleanly, recoils outward on unlock) */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 hidden h-28 w-16 -translate-y-1/2 items-center transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] sm:flex"
          style={{
            transform: `translate(${isLocked || isSplitting ? "-304px" : "-238px"}, -50%)`,
          }}
        >
          <div className="flex h-full w-full items-center justify-end gap-1.5">
            <div className="h-20 w-2 bg-accent shadow-[0_0_12px_rgba(255,230,0,0.75)]" />
            <div className="flex h-28 w-10 flex-col justify-between border-2 border-strong bg-[#15171D]/92 p-1.5 dark:border-accent/80">
              <span className="h-2 w-full bg-accent" />
              <span className="h-1 w-full bg-white/30" />
              <span className="h-1 w-full bg-white/30" />
              <span className="h-2 w-full bg-accent" />
            </div>
          </div>
        </div>

        {/* Right Hydraulic Locking Clamp (hugs outer octagon cleanly, recoils outward on unlock) */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 hidden h-28 w-16 -translate-y-1/2 items-center transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] sm:flex"
          style={{
            transform: `translate(${isLocked || isSplitting ? "240px" : "174px"}, -50%)`,
          }}
        >
          <div className="flex h-full w-full items-center justify-start gap-1.5">
            <div className="flex h-28 w-10 flex-col justify-between border-2 border-strong bg-[#15171D]/92 p-1.5 dark:border-accent/80">
              <span className="h-2 w-full bg-accent" />
              <span className="h-1 w-full bg-white/30" />
              <span className="h-1 w-full bg-white/30" />
              <span className="h-2 w-full bg-accent" />
            </div>
            <div className="h-20 w-2 bg-accent shadow-[0_0_12px_rgba(255,230,0,0.75)]" />
          </div>
        </div>

        {/* Central Octagonal Reactor Assembly — Dead-Center on 50% Laser Seam */}
        <div className="absolute top-1/2 left-1/2 flex h-60 w-60 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-80 sm:w-80">
          {/* Triple Staggered Shockwave Explosion Rings on 100% Ignition */}
          {isLocked && (
            <>
              <span
                aria-hidden="true"
                className="animate-endfield-shockwave absolute inset-2 rounded-full border-[3px] border-accent shadow-[0_0_24px_rgba(255,230,0,0.9)]"
              />
              <span
                aria-hidden="true"
                className="animate-endfield-shockwave absolute inset-6 rounded-full border-2 border-white/90"
                style={{ animationDelay: "90ms" }}
              />
              <span
                aria-hidden="true"
                className="animate-endfield-shockwave absolute inset-10 rounded-full border-2 border-accent"
                style={{ animationDelay: "180ms" }}
              />
            </>
          )}

          {/* 4 Dual-Layered Viewfinder Corner Brackets */}
          <div className="animate-endfield-bracket pointer-events-none absolute -inset-2">
            <span className="absolute top-0 left-0 h-8 w-8 border-t-[3px] border-l-[3px] border-accent shadow-[-2px_-2px_10px_rgba(255,230,0,0.65)]" />
            <span className="absolute top-1.5 left-1.5 h-5 w-5 border-t-2 border-l-2 border-strong dark:border-white" />

            <span className="absolute top-0 right-0 h-8 w-8 border-t-[3px] border-r-[3px] border-accent shadow-[2px_-2px_10px_rgba(255,230,0,0.65)]" />
            <span className="absolute top-1.5 right-1.5 h-5 w-5 border-t-2 border-r-2 border-strong dark:border-white" />

            <span className="absolute bottom-0 left-0 h-8 w-8 border-b-[3px] border-l-[3px] border-accent shadow-[-2px_2px_10px_rgba(255,230,0,0.65)]" />
            <span className="absolute bottom-1.5 left-1.5 h-5 w-5 border-b-2 border-l-2 border-strong dark:border-white" />

            <span className="absolute right-0 bottom-0 h-8 w-8 border-r-[3px] border-b-[3px] border-accent shadow-[2px_2px_10px_rgba(255,230,0,0.65)]" />
            <span className="absolute right-1.5 bottom-1.5 h-5 w-5 border-r-2 border-b-2 border-strong dark:border-white" />
          </div>

          {/* 3D Generated Mechanical Optical Reactor Core (Spins + Ignites at 100%) */}
          <div
            className={`relative flex h-[76%] w-[76%] items-center justify-center overflow-hidden rounded-full border-2 border-strong bg-[#121418] shadow-[0_0_40px_rgba(0,0,0,0.55)] transition-all duration-200 dark:border-accent/80 ${
              isLocked
                ? "scale-105 shadow-[0_0_65px_rgba(255,230,0,0.85)]"
                : ""
            }`}
          >
            <div
              aria-hidden="true"
              className={`h-[106%] w-[106%] bg-cover bg-center transition-[filter] duration-200 ${
                isLocked
                  ? "animate-endfield-core-overdrive brightness-125 contrast-125 saturate-150"
                  : "animate-endfield-core brightness-105 contrast-110"
              }`}
              style={{
                backgroundImage: 'url("/images/intro/core-reactor.jpg")',
              }}
            />
            {/* Core incandescent energy bloom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-200"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,230,0,0.55) 0%, rgba(255,230,0,0.12) 32%, transparent 65%)",
                opacity: isLocked ? 1 : 0.35 + (progress / 100) * 0.45,
              }}
            />
          </div>

          {/* Precision Multi-Ring SVG CAD Reticle Overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 320"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            {/* Outer Octagonal Tactical Frame */}
            <polygon
              points="96,12 224,12 308,96 308,224 224,308 96,308 12,224 12,96"
              stroke="var(--border-strong)"
              strokeWidth="2.5"
              className="dark:stroke-white/80"
            />
            <polygon
              points="102,20 218,20 300,102 300,218 218,300 102,300 20,218 20,102"
              stroke="#FFE600"
              strokeWidth="1.2"
              strokeOpacity="0.85"
            />

            {/* 4 Heavy Armor Edge Locks */}
            <line x1="128" y1="14" x2="192" y2="14" stroke="#FFE600" strokeWidth="5" />
            <line x1="128" y1="306" x2="192" y2="306" stroke="#FFE600" strokeWidth="5" />
            <line x1="14" y1="128" x2="14" y2="192" stroke="#FFE600" strokeWidth="5" />
            <line x1="306" y1="128" x2="306" y2="192" stroke="#FFE600" strokeWidth="5" />

            {/* Clockwise Rotating 72-Tick Calibration Ring */}
            <g className="animate-endfield-cw">
              <circle
                cx="160"
                cy="160"
                r="134"
                stroke="#FFE600"
                strokeWidth="1.1"
                strokeOpacity="0.65"
              />
              {DEGREE_TICKS.map(({ angle, isMajor }) => (
                <line
                  key={angle}
                  x1="160"
                  y1={isMajor ? "26" : "30"}
                  x2="160"
                  y2="37"
                  stroke={isMajor ? "#FFE600" : "#FFFFFF"}
                  strokeWidth={isMajor ? "2" : "1"}
                  strokeOpacity={isMajor ? "0.95" : "0.65"}
                  transform={`rotate(${angle} 160 160)`}
                />
              ))}
            </g>

            {/* Counter-Clockwise Optical Aperture Ring */}
            <g className="animate-endfield-ccw">
              <circle
                cx="160"
                cy="160"
                r="102"
                stroke="#FFE600"
                strokeWidth="1.6"
                strokeDasharray="52 24 14 24"
                strokeOpacity="0.85"
              />
              <circle
                cx="160"
                cy="160"
                r="68"
                stroke="#FFFFFF"
                strokeWidth="1"
                strokeDasharray="6 6"
                strokeOpacity="0.6"
              />
            </g>

            {/* Precision Center Crosshair */}
            <line x1="160" y1="108" x2="160" y2="142" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.9" />
            <line x1="160" y1="178" x2="160" y2="212" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.9" />
            <line x1="108" y1="160" x2="142" y2="160" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.9" />
            <line x1="178" y1="160" x2="212" y2="160" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.9" />
            <polygon
              points="160,142 178,160 160,178 142,160"
              stroke="#FFE600"
              strokeWidth="2"
              fill="rgba(17,18,21,0.35)"
            />
            <rect x="155" y="155" width="10" height="10" fill="#FFE600" />
          </svg>
        </div>

        {/* High-Contrast Frosted Tactical Branding + Power Gauge Plate (Anchored Below Reticle) */}
        <div className="cut-md absolute top-[calc(50%+136px)] left-1/2 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 border border-strong/55 bg-surface/92 px-6 py-4 text-center shadow-[0_12px_32px_rgba(0,0,0,0.22)] backdrop-blur-md sm:top-[calc(50%+172px)] dark:border-accent/45 dark:bg-[#0D0F14]/90">
          <div className="flex items-center justify-center gap-3">
            <h1 className="animate-endfield-title font-display text-4xl font-bold tracking-[0.08em] text-ink sm:text-[2.75rem]">
              L14nY1
            </h1>
            {isLocked && (
              <span className="bg-accent px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-[0.18em] text-accent-ink uppercase shadow-[0_0_16px_rgba(255,230,0,0.85)]">
                UNLOCKED
              </span>
            )}
          </div>

          <p className="animate-endfield-title mt-0.5 font-mono text-[10px] font-medium tracking-[0.26em] text-ink-secondary uppercase">
            AI INFRASTRUCTURE {"//"} FIELD LOG
          </p>

          {/* Calibrated Endfield Power Gauge */}
          <div className="relative mt-3.5 h-3.5 w-full overflow-hidden border border-strong/80 bg-[#1B1E24] p-0.5 dark:border-accent/60">
            <div
              className="h-full bg-accent shadow-[0_0_14px_rgba(255,230,0,0.85)] transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
            <span className="font-semibold text-ink-secondary">{stageText}</span>
            <span className="font-bold text-ink">
              {progress.toString().padStart(3, "0")}%
            </span>
          </div>
        </div>
      </div>

      {/* FLOATING HIGH-CONTRAST [SKIP] TRIGGER (FADES OUT AS DOORS SPLIT) */}
      <button
        type="button"
        onClick={finishImmediately}
        style={{
          opacity: isSplitting ? 0 : 1,
          pointerEvents: isSplitting ? "none" : "auto",
        }}
        className="group fixed right-5 bottom-8 z-50 cursor-pointer border border-strong/70 bg-surface/92 px-4 py-2 font-mono text-xs font-bold tracking-[0.2em] text-ink shadow-md backdrop-blur-xs transition-all duration-200 hover:border-accent hover:bg-accent hover:text-accent-ink sm:right-10 dark:border-accent/60 dark:bg-[#0D0F14]/90"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-px -bottom-px h-2.5 w-2.5 border-r-2 border-b-2 border-accent"
        />
        [SKIP]
      </button>
    </div>
  )
}
