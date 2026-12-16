"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import type { TocHeading } from "@/lib/content/types";
import { cn } from "@/lib/utils";

interface TableOfContentsProps {
  headings: TocHeading[];
  title: string;
  backToTopLabel: string;
}

export function TableOfContents({ headings, title, backToTopLabel }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const top = visible.reduce((current, entry) =>
          entry.boundingClientRect.top < current.boundingClientRect.top ? entry : current,
        );
        setActiveId(top.target.id);
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );

    for (const heading of headings) {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label={title} className="border-l border-hairline">
      <p className="mb-3 pl-3 text-xs font-medium uppercase tracking-widest text-ink/50">
        {title}
      </p>
      <ul>
        {headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-1.5 pr-3 text-sm transition-colors",
                  heading.level === 3 ? "pl-6" : "pl-3",
                  active
                    ? "border-accent font-medium text-ink"
                    : "border-transparent text-ink/60 hover:text-ink",
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="ml-3 mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-accent-text"
      >
        <ArrowUp className="size-3.5" aria-hidden="true" />
        {backToTopLabel}
      </button>
    </nav>
  );
}
