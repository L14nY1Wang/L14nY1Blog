import type { ComponentPropsWithoutRef } from "react";
import NextLink from "next/link";
import { cn } from "@/lib/utils";
import type { MdxComponentMap } from "@/lib/content/mdx";
import { TechBadge } from "@/components/ui/TechBadge";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
import { MdxImage } from "./MdxImage";
import { MermaidDiagram } from "./MermaidDiagram";
import { MetricGrid } from "./MetricGrid";

const EXTERNAL_HREF = /^(?:https?:)?\/\/|^mailto:/i;

const linkClass =
  "font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-accent-text hover:decoration-accent";

function MdxLink({
  href = "",
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"a">) {
  if (EXTERNAL_HREF.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(linkClass, className)}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={cn(linkClass, className)} {...rest}>
      {children}
    </NextLink>
  );
}

function MdxTable({
  className,
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="endfield-spec-table my-7">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-strong dark:bg-accent" />
          <span>SPEC // MATRIX</span>
        </span>
        <span>DATA SHEET</span>
      </div>
      <div className="overflow-x-auto border-y-2 border-strong bg-surface dark:border-hairline">
        <table className={cn("w-full", className)} {...props} />
      </div>
    </div>
  )
}

export const mdxComponents: MdxComponentMap = {
  pre: CodeBlock,
  table: MdxTable,
  a: MdxLink,
  img: MdxImage,
  "mermaid-diagram": MermaidDiagram,
  Callout,
  MetricGrid,
  TechBadge,
};

export default mdxComponents;
