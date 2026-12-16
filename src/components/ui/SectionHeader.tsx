import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export interface SectionHeaderProps {
  index: string
  title: string
  subtitle?: string
  code?: string
  action?: ReactNode
  className?: string
}

export function SectionHeader({
  index,
  title,
  subtitle,
  code,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-xs font-semibold tracking-[0.25em] text-accent-text">
            {index}
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink uppercase sm:text-3xl">
            {title}
          </h2>
          {code && (
            <span className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
              {code}
            </span>
          )}
        </div>
        {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
      </div>
      {subtitle && <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">{subtitle}</p>}
      <div className="mt-4 flex items-center gap-2">
        <span aria-hidden="true" className="h-[2px] w-6 bg-accent" />
        <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
      </div>
    </div>
  )
}
