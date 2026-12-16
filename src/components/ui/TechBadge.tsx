import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export type TechBadgeVariant = "solid" | "accent" | "outline" | "telemetry"

const variantClasses: Record<TechBadgeVariant, string> = {
  solid: "border border-ink bg-ink text-canvas",
  accent: "border border-accent bg-accent text-accent-ink",
  outline: "border border-hairline bg-transparent text-ink-secondary",
  telemetry: "border border-hairline bg-elevated text-ink-secondary",
}

export interface TechBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TechBadgeVariant
}

export function TechBadge({ variant = "outline", className, children, ...props }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 font-mono text-[11px] uppercase leading-4 tracking-wider",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {variant === "telemetry" && (
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-signal" />
      )}
      {children}
    </span>
  )
}
