"use client"

import { isValidElement, useRef, useState } from "react"
import type { ComponentPropsWithoutRef, ReactNode } from "react"
import { Check, Copy, Terminal } from "lucide-react"

import { cn } from "@/lib/utils"

type CodeBlockProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string
  "data-title"?: string
}

function languageFromChildren(children: ReactNode): string | undefined {
  const child = Array.isArray(children) ? children[0] : children
  if (!isValidElement<{ className?: string; "data-language"?: string }>(child)) {
    return undefined
  }
  const attr = child.props["data-language"]
  if (attr) return attr

  const match = /language-([\w-]+)/.exec(child.props.className ?? "")
  return match?.[1]
}

export function CodeBlock({
  children,
  className,
  title,
  "data-language": dataLanguage,
  "data-title": dataTitle,
  ...props
}: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  const language = (
    dataLanguage ??
    languageFromChildren(children) ??
    "text"
  ).toUpperCase()
  const fileTitle = dataTitle ?? title

  async function copyCode() {
    const text = preRef.current?.textContent ?? ""
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable — leave idle
    }
  }

  return (
    <div className="endfield-code-block cut-tr relative my-7 overflow-hidden border border-hairline border-l-[3px] border-l-strong bg-[#F8F9FB] dark:border-[#2C313E] dark:border-l-accent dark:bg-[#0F1116]">
      {/* Architectural Code Header — Light Titanium / Dark Obsidian */}
      <div className="flex items-center justify-between gap-3 border-b border-hairline bg-[#EEF0F4] px-4 py-2 font-mono text-[11px] dark:border-[#252A34] dark:bg-[#171A21]">
        <div className="flex min-w-0 items-center gap-2.5">
          <Terminal
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-ink-secondary dark:text-accent"
          />
          <span className="bg-strong px-1.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-canvas uppercase dark:bg-accent dark:text-accent-ink">
            {language}
          </span>
          {fileTitle ? (
            <span className="truncate text-ink-secondary">{fileTitle}</span>
          ) : (
            <span className="hidden text-[10px] tracking-[0.16em] text-ink-muted uppercase sm:inline">
              SOURCE // EXEC
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={copyCode}
          aria-label={copied ? "已复制代码" : "复制代码"}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-hairline bg-surface px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-ink-secondary uppercase transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink dark:border-[#2C3240] dark:bg-[#1F242E] dark:text-[#D2D5DC] dark:hover:border-accent dark:hover:bg-accent dark:hover:text-[#0B0C0E]"
        >
          {copied ? (
            <Check aria-hidden="true" className="h-3 w-3 text-signal" />
          ) : (
            <Copy aria-hidden="true" className="h-3 w-3" />
          )}
          <span>{copied ? "COPIED" : "COPY"}</span>
        </button>
      </div>

      {/* Code Viewport */}
      <div className="overflow-x-auto">
        <pre
          ref={preRef}
          {...props}
          className={cn(
            "m-0 bg-transparent py-4 font-mono text-[13px] leading-[1.72] text-ink",
            className
          )}
        >
          {children}
        </pre>
      </div>
    </div>
  )
}

export default CodeBlock
