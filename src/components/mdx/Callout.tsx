import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb, Terminal } from "lucide-react";

const VARIANTS = {
  note: {
    tag: "NOTE //",
    icon: Info,
    stripe: "border-l-cyan",
    tone: "text-cyan",
  },
  tip: {
    tag: "TIP //",
    icon: Lightbulb,
    stripe: "border-l-signal",
    tone: "text-signal",
  },
  warning: {
    tag: "WARNING //",
    icon: AlertTriangle,
    stripe: "border-l-danger",
    tone: "text-danger",
  },
  spec: {
    tag: "SPEC //",
    icon: Terminal,
    stripe: "border-l-accent",
    tone: "text-accent-text",
  },
} as const;

type CalloutType = keyof typeof VARIANTS;

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  const { tag, icon: Icon, stripe, tone } = VARIANTS[type] ?? VARIANTS.note;

  return (
    <aside
      className={`my-6 rounded-none border border-hairline border-l-4 ${stripe} bg-surface p-4`}
    >
      <div className="mb-2 flex items-center gap-2">
        <Icon aria-hidden="true" className={`h-4 w-4 shrink-0 ${tone}`} />
        <span className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${tone}`}>
          {tag}
        </span>
        {title ? (
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            {title}
          </span>
        ) : null}
      </div>
      <div className="text-sm leading-relaxed [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

export default Callout;
