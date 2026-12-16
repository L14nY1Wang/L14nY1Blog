import { cn } from "@/lib/utils"

export interface CrosshairDividerProps {
  label?: string
  className?: string
}

export function CrosshairDivider({ label, className }: CrosshairDividerProps) {
  return (
    <div
      role="separator"
      className={cn("flex items-center gap-2 font-mono text-[10px] leading-none text-ink-muted", className)}
    >
      <span aria-hidden="true" className="select-none">
        +
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
      {label && (
        <span className="shrink-0 uppercase tracking-[0.2em]">{label}</span>
      )}
      <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
      <span aria-hidden="true" className="select-none">
        +
      </span>
    </div>
  )
}
