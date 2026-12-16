"use client";

import { isValidElement, useRef, useState } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CodeBlockProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
  "data-title"?: string;
};

function languageFromChildren(children: ReactNode): string | undefined {
  const child = Array.isArray(children) ? children[0] : children;
  if (!isValidElement<{ className?: string; "data-language"?: string }>(child)) {
    return undefined;
  }
  const attr = child.props["data-language"];
  if (attr) return attr;

  const match = /language-([\w-]+)/.exec(child.props.className ?? "");
  return match?.[1];
}

export function CodeBlock({
  children,
  className,
  title,
  "data-language": dataLanguage,
  "data-title": dataTitle,
  ...props
}: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const language = (
    dataLanguage ??
    languageFromChildren(children) ??
    "text"
  ).toUpperCase();
  const fileTitle = dataTitle ?? title;

  async function copyCode() {
    const text = preRef.current?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable — leave the button idle.
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-none border border-hairline bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-hairline bg-elevated/80 px-3.5 py-2 font-mono text-[11px]">
        <div className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-accent" />
          <span className="uppercase tracking-widest text-ink-secondary">
            {language}
          </span>
          {fileTitle ? (
            <span className="truncate text-ink-muted">{fileTitle}</span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={copyCode}
          aria-label={copied ? "Copied" : "Copy code"}
          className="flex shrink-0 items-center gap-1.5 border border-transparent px-1.5 py-0.5 uppercase tracking-widest text-ink-muted transition-colors hover:border-hairline hover:text-ink"
        >
          {copied ? (
            <Check aria-hidden="true" className="h-3.5 w-3.5 text-signal" />
          ) : (
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          )}
          <span>{copied ? "COPIED" : "COPY"}</span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <pre
          ref={preRef}
          {...props}
          className={cn(
            "m-0 bg-transparent py-4 font-mono text-[13px] leading-[1.7]",
            className,
          )}
        >
          {children}
        </pre>
      </div>
    </div>
  );
}

export default CodeBlock;
