import { cn } from "@/lib/utils";

export interface BarcodeStampProps {
  serial?: string;
  className?: string;
  compact?: boolean;
}

const BAR_WIDTHS = [
  2, 1, 1, 3, 1, 2, 1, 4, 1, 2, 1, 1, 3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 1, 2, 1, 4,
  1, 2, 1, 1, 3, 1, 2, 1,
] as const;

const BARS = (() => {
  let x = 0;
  return BAR_WIDTHS.map((width, index) => {
    const short =
      index > 0 &&
      index < BAR_WIDTHS.length - 1 &&
      (index % 5 === 2 || index % 7 === 4);
    const bar = {
      x,
      width,
      y: short ? 3 : 0,
      height: short ? 11 : 14,
    };
    x += width + 1;
    return bar;
  });
})();

export function BarcodeStamp({
  serial,
  className,
  compact = false,
}: BarcodeStampProps) {
  const label = serial ?? "SN-2026-END";

  return (
    <div
      className={cn(
        "inline-flex select-none",
        compact
          ? "flex-row items-center gap-2"
          : "flex-col items-start gap-1",
        className
      )}
    >
      <svg
        viewBox="0 0 92 14"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="h-3.5 w-[92px] shrink-0 text-ink/75"
      >
        {BARS.map((bar, index) => (
          <rect
            key={`${bar.x}-${index}`}
            x={bar.x}
            y={bar.y}
            width={bar.width}
            height={bar.height}
            fill="currentColor"
          />
        ))}
      </svg>
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-muted">
        {label}
      </span>
    </div>
  );
}
