import { cn } from "@/lib/utils"

const BARS = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 2, 1, 3]

export interface BarcodeStampProps {
  serial?: string
  className?: string
  compact?: boolean
}

export function BarcodeStamp({
  serial = "SN-2026-END",
  className,
  compact = false,
}: BarcodeStampProps) {
  let cursor = 0
  const rects: { x: number; w: number }[] = []
  for (const w of BARS) {
    rects.push({ x: cursor, w })
    cursor += w + 1.5
  }

  return (
    <div
      className={cn(
        "inline-flex select-none items-center gap-2.5",
        !compact && "flex-col items-start gap-1",
        className
      )}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${cursor} 16`}
        className={cn("text-ink/75", compact ? "h-3.5 w-14" : "h-4 w-24")}
        preserveAspectRatio="none"
      >
        {rects.map((r, idx) => (
          <rect
            key={idx}
            x={r.x}
            y={0}
            width={r.w}
            height={16}
            fill="currentColor"
          />
        ))}
      </svg>
      <span className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
        {serial}
      </span>
    </div>
  )
}
