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
    <div className="endfield-code-terminal cut-tr my-7 overflow-hidden border border-[#262A34] bg-[#0F1116] text-[#ECEEF2] shadow-[0_6px_20px_rgba(11,12,14,0.12)] dark:border-[#323846] dark:shadow-none">
      {/* Protocol-7 Obsidian Terminal Header */}
      <div className="relative flex items-center justify-between gap-3 border-b border-[#252A34] bg-[#171A21] px-4 py-2.5 pl-5 font-mono text-[11px]">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1 bg-accent"
        />
        <div className="flex min-w-0 items-center gap-2.5">
          <Terminal aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span className="bg-accent px-1.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#0B0C0E] uppercase">
            {language}
          </span>
          {fileTitle ? (
            <span className="truncate text-[#9CA3B2]">{fileTitle}</span>
          ) : (
            <span className="hidden text-[10px] tracking-[0.16em] text-[#646B7A] uppercase sm:inline">
              CONSOLE // EXEC
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={copyCode}
          aria-label={copied ? "已复制代码" : "复制代码"}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[#2C3240] bg-[#1F242E] px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#D2D5DC] uppercase transition-colors hover:border-accent hover:bg-accent hover:text-[#0B0C0E]"
        >
          {copied ? (
            <Check aria-hidden="true" className="h-3 w-3 text-[#10B981]" />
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
            "m-0 bg-transparent py-4 font-mono text-[13px] leading-[1.72] text-[#E6E9EF]",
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
