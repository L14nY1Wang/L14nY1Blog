import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export type ChamferCut = "none" | "sm" | "md" | "tr"

const cutClasses: Record<ChamferCut, string> = {
  none: "",
  sm: "cut-sm",
  md: "cut-md",
  tr: "cut-tr",
}

export interface ChamferCardProps extends HTMLAttributes<HTMLDivElement> {
  indexLabel?: string
  cornerMarks?: boolean
  interactive?: boolean
  cut?: ChamferCut
}

export function ChamferCard({
  indexLabel,
  cornerMarks = false,
  interactive = false,
  cut = "none",
  className,
  children,
  ...props
}: ChamferCardProps) {
  return (
    <div
      className={cn(
        "group relative border border-hairline bg-surface p-5 text-ink transition-colors duration-200",
        indexLabel && "pt-9",
        interactive && "hover:border-strong",
        cutClasses[cut],
        className
      )}
      {...props}
    >
      {interactive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-1 w-12 origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100"
        />
      )}
      {cornerMarks && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1.5 top-1.5 select-none font-mono text-[10px] leading-none text-ink-muted"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 right-1.5 select-none font-mono text-[10px] leading-none text-ink-muted"
          >
            +
          </span>
        </>
      )}
      {indexLabel && (
        <span className="pointer-events-none absolute right-3 top-3 font-mono text-[10px] leading-none tracking-[0.2em] text-ink-muted">
          {indexLabel}
        </span>
      )}
      {children}
    </div>
  )
}
