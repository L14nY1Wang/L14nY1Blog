import { ChamferCard } from "@/components/ui/ChamferCard"
import { CrosshairDivider } from "@/components/ui/CrosshairDivider"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { TechBadge } from "@/components/ui/TechBadge"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { defaultLocale, siteConfig } from "@/config/site"
import { formatDate } from "@/lib/utils"

const swatches = [
  { token: "--bg-canvas", label: "bg-canvas", note: "#F2F3F5 / #0B0C0E" },
  { token: "--bg-surface", label: "bg-surface", note: "#FFFFFF / #131519" },
  { token: "--bg-elevated", label: "bg-elevated", note: "#E7E9EE / #1B1E24" },
  { token: "--border-hairline", label: "border-hairline", note: "#D2D5DC / #252A34" },
  { token: "--border-strong", label: "border-strong", note: "#181A1F / #3E4554" },
  { token: "--ink-primary", label: "ink", note: "#111215 / #ECEEF2" },
  { token: "--ink-secondary", label: "ink-secondary", note: "#4A4F5B / #9CA3B2" },
  { token: "--ink-muted", label: "ink-muted", note: "#7A8190 / #646B7A" },
  { token: "--accent-yellow", label: "accent", note: "#FFE600 / #FFE600" },
  { token: "--accent-text", label: "accent-text", note: "#B47E00 / #FFE600" },
  { token: "--accent-signal", label: "signal", note: "#009B72 / #10B981" },
  { token: "--accent-danger", label: "danger", note: "#DC2626 / #EF4444" },
  { token: "--accent-cyan", label: "cyan", note: "#0284C7 / #38BDF8" },
] as const

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <header className="border-hairline flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-3">
          <span className="bg-accent text-accent-ink px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider uppercase">
            M1
          </span>
          <span className="font-display text-ink text-sm font-bold tracking-widest uppercase">
            {siteConfig.name}
          </span>
        </div>
        <ThemeToggle />
      </header>

      <section className="pt-12 pb-4 sm:pt-16">
        <p className="text-accent-text font-mono text-[11px] tracking-[0.25em] uppercase">
          Endfield Design System Preview
        </p>
        <h1 className="font-display text-ink mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          TALOS-SPEC <span className="text-accent-text">{"//"}</span> Surface Kit
        </h1>
        <p className="text-ink-secondary mt-4 max-w-2xl text-base leading-relaxed">
          {siteConfig.description[defaultLocale]}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <TechBadge variant="accent">System Online</TechBadge>
          <TechBadge variant="telemetry">Latency 0.4ms</TechBadge>
          <TechBadge variant="solid">v0.1.0</TechBadge>
          <TechBadge variant="outline">AI Infra</TechBadge>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <div className="bg-hazard-stripe border-hairline h-2 w-40 border" />
          <span className="text-ink-muted font-mono text-[10px] tracking-[0.2em] uppercase">
            Caution // Blueprint Zone
          </span>
        </div>
      </section>

      <section className="pt-12">
        <SectionHeader
          index="01"
          title="Design Tokens"
          code="TOKENS / CSS-VARS"
          subtitle="Semantic color tokens mapped through @theme inline. Switch theme to see both profiles."
          action={<TechBadge variant="outline">13 tokens</TechBadge>}
        />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {swatches.map((swatch) => (
            <ChamferCard key={swatch.token} cut="sm" className="p-3 pt-3">
              <div
                className="border-hairline h-12 w-full border"
                style={{ backgroundColor: `var(${swatch.token})` }}
              />
              <p className="text-ink mt-2 font-mono text-[11px] tracking-wider">
                {swatch.label}
              </p>
              <p className="text-ink-muted mt-0.5 font-mono text-[10px]">{swatch.note}</p>
            </ChamferCard>
          ))}
        </div>
      </section>

      <section className="pt-12">
        <SectionHeader
          index="02"
          title="Surfaces & Geometry"
          code="CHAMFER / CUT / MARKS"
          subtitle="Crisp hairline borders, chamfered clip paths, and registration marks."
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ChamferCard cornerMarks>
            <h3 className="font-display text-ink text-lg font-semibold">Plain Surface</h3>
            <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
              Standard hairline card with corner registration crosshairs in the top-left and
              bottom-right.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <TechBadge variant="outline">hairline</TechBadge>
              <TechBadge variant="telemetry">1px</TechBadge>
            </div>
          </ChamferCard>

          <ChamferCard cut="sm" indexLabel="SYS/02">
            <h3 className="font-display text-ink text-lg font-semibold">Chamfer SM</h3>
            <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
              8px corner cuts with an indexed label rendered in mono telemetry type.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <TechBadge variant="accent">cut-sm</TechBadge>
              <TechBadge variant="outline">indexed</TechBadge>
            </div>
          </ChamferCard>

          <ChamferCard cut="md" interactive>
            <h3 className="font-display text-ink text-lg font-semibold">Interactive MD</h3>
            <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
              Hover me: the border shifts to strong and a sharp yellow bar wipes in from the top
              left.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <TechBadge variant="accent">hover</TechBadge>
              <TechBadge variant="solid">cut-md</TechBadge>
            </div>
          </ChamferCard>

          <ChamferCard cut="tr">
            <h3 className="font-display text-ink text-lg font-semibold">Top-Right Cut</h3>
            <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
              Single diagonal chamfer on the top-right corner for lighter emphasis blocks.
            </p>
          </ChamferCard>

          <ChamferCard interactive indexLabel="SYS/05">
            <h3 className="font-display text-ink text-lg font-semibold">Interactive Plain</h3>
            <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
              No clip path; hover reveals the accent bar and strong border.
            </p>
          </ChamferCard>

          <ChamferCard className="bg-elevated">
            <h3 className="font-display text-ink text-lg font-semibold">Elevated Surface</h3>
            <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
              Uses bg-elevated for nested or telemetry panels.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <TechBadge variant="telemetry">signal</TechBadge>
              <TechBadge variant="solid">solid</TechBadge>
            </div>
          </ChamferCard>
        </div>
      </section>

      <section className="pt-12">
        <SectionHeader
          index="03"
          title="Typography & Dividers"
          code="DISPLAY / SANS / MONO"
          subtitle="Space Grotesk for display, Inter for body copy, JetBrains Mono for telemetry."
        />
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <ChamferCard cornerMarks>
            <p className="text-ink-muted font-mono text-[10px] tracking-[0.2em] uppercase">
              Font Display
            </p>
            <p className="font-display text-ink mt-2 text-3xl font-bold tracking-tight">
              From Silicon to Cluster
            </p>
            <p className="text-ink-muted mt-6 font-mono text-[10px] tracking-[0.2em] uppercase">
              Font SANS
            </p>
            <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
              Full-stack AI infrastructure: kernels, distributed training, inference engines,
              cluster scheduling, and high-speed networking.
            </p>
            <p className="text-ink-muted mt-6 font-mono text-[10px] tracking-[0.2em] uppercase">
              Font MONO
            </p>
            <p className="text-ink mt-2 font-mono text-xs">[12:00:52] NODE-07 STATUS: ONLINE</p>
            <p className="text-accent-text mt-1 font-mono text-xs">2026.12.16 / DEC 16, 2026</p>
          </ChamferCard>

          <div className="flex flex-col gap-6">
            <div>
              <CrosshairDivider label="Telemetry Divider" />
            </div>
            <div>
              <CrosshairDivider />
            </div>
            <ChamferCard cut="sm" className="flex-1">
              <h3 className="font-display text-ink text-lg font-semibold">Date Formatting</h3>
              <div className="mt-3 space-y-2 font-mono text-xs">
                <p className="text-ink-secondary">
                  zh: <span className="text-ink">{formatDate("2026-12-16", "zh")}</span>
                </p>
                <p className="text-ink-secondary">
                  en: <span className="text-ink">{formatDate("2026-12-16", "en")}</span>
                </p>
              </div>
              <p className="text-ink-muted mt-4 text-xs leading-relaxed">
                Section headers, crosshair dividers, and badges share the same mono tracking
                language across both themes.
              </p>
            </ChamferCard>
          </div>
        </div>
      </section>

      <footer className="pt-14 pb-4">
        <CrosshairDivider label={`${siteConfig.shortName} // M1 PREVIEW`} />
      </footer>
    </main>
  )
}
