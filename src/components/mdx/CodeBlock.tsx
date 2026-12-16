"use client"

import { isValidElement, useRef, useState } from "react"
import type { ComponentPropsWithoutRef, ReactNode } from "react"
import { Check, Copy } from "lucide-react"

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
    <div className="endfield-code-block relative my-7 overflow-hidden border border-hairline bg-[#FAFBFD] dark:border-[#262B36] dark:bg-[#0F1116]">
      {/* Crisp Endfield yellow top-left accent segment */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 h-[2px] w-14 bg-accent"
      />

      {/* Refined Engineering Editor Header */}
      <div className="flex items-center justify-between gap-3 border-b border-hairline bg-[#F1F3F6] px-4 py-2 font-mono text-[11px] dark:border-[#222631] dark:bg-[#151820]">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-3 w-[3px] shrink-0 bg-accent"
          />
          <span className="font-semibold tracking-[0.14em] text-ink uppercase">
            {language}
          </span>
          {fileTitle ? (
            <>
              <span aria-hidden="true" className="text-ink-muted/60">
                /
              </span>
              <span className="truncate text-ink-secondary">{fileTitle}</span>
            </>
          ) : null}
        </div>

        <button
          type="button"
          onClick={copyCode}
          aria-label={copied ? "已复制代码" : "复制代码"}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-transparent px-2 py-1 text-[11px] text-ink-muted transition-colors hover:border-hairline hover:bg-surface hover:text-ink dark:hover:border-[#323846] dark:hover:bg-[#1D212B]"
        >
          {copied ? (
            <Check aria-hidden="true" className="h-3.5 w-3.5 text-signal" />
          ) : (
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          )}
          <span>{copied ? "已复制" : "复制"}</span>
        </button>
      </div>

      {/* Code Viewport with subtle custom horizontal scrollbar */}
      <div className="code-scroll overflow-x-auto">
        <pre
          ref={preRef}
          {...props}
          className={cn(
            "m-0 bg-transparent py-4 font-mono text-[13px] leading-[1.75] text-ink",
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
