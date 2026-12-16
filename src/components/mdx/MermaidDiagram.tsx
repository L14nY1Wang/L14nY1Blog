"use client";

import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";

const FONT_FAMILY = "JetBrains Mono Variable, monospace";

const LIGHT_THEME_VARIABLES = {
  background: "#ffffff",
  primaryColor: "#f2f3f5",
  primaryTextColor: "#111215",
  primaryBorderColor: "#181a1f",
  lineColor: "#4a4f5b",
  secondaryColor: "#e7e9ee",
  tertiaryColor: "#fff8bf",
  fontFamily: FONT_FAMILY,
};

const DARK_THEME_VARIABLES = {
  background: "#131519",
  primaryColor: "#1b1e24",
  primaryTextColor: "#eceef2",
  primaryBorderColor: "#ffe600",
  lineColor: "#9ca3b2",
  secondaryColor: "#252a34",
  tertiaryColor: "#131519",
  fontFamily: FONT_FAMILY,
};

type RenderState = { key: string; svg: string; failed: boolean };

export function MermaidDiagram({ chart = "" }: { chart?: string }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const reactId = useId();
  const [state, setState] = useState<RenderState | null>(null);

  const source = chart.trim();
  const key = `${isDark ? "dark" : "light"}:${source}`;
  const current = state?.key === key ? state : null;

  useEffect(() => {
    if (!source) return;

    let cancelled = false;
    const renderId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}-${isDark ? "dark" : "light"}`;

    async function renderDiagram() {
      try {
        // mermaid touches browser globals at module load, so it must stay client-side/dynamic.
        const { default: mermaid } = await import("mermaid");
        if (cancelled) return;

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: isDark
            ? DARK_THEME_VARIABLES
            : LIGHT_THEME_VARIABLES,
        });

        const { svg } = await mermaid.render(renderId, source);
        if (!cancelled) setState({ key, svg, failed: false });
      } catch {
        document.getElementById(renderId)?.remove();
        if (!cancelled) setState({ key, svg: "", failed: true });
      }
    }

    void renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [isDark, key, reactId, source]);

  return (
    <figure className="my-6 overflow-hidden rounded-none border border-hairline bg-surface">
      <figcaption className="flex items-center gap-2 border-b border-hairline bg-elevated/80 px-3.5 py-2 font-mono text-[11px] uppercase tracking-widest text-ink-secondary">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-accent" />
        <span>MERMAID // DIAGRAM</span>
      </figcaption>

      {!source || current?.failed ? (
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink-secondary">
          <code>{chart}</code>
        </pre>
      ) : current?.svg ? (
        <div
          className="overflow-x-auto p-4 [&_svg]:mx-auto [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: current.svg }}
        />
      ) : (
        <div
          className="animate-pulse space-y-2 p-4"
          aria-busy="true"
          aria-label="Rendering diagram"
        >
          <div className="h-3 w-1/3 bg-elevated" />
          <div className="h-24 w-full bg-elevated/60" />
          <div className="h-3 w-2/3 bg-elevated" />
        </div>
      )}
    </figure>
  );
}

export default MermaidDiagram;
