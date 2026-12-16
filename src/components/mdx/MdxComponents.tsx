import type { ComponentPropsWithoutRef } from "react";
import NextLink from "next/link";
import { cn } from "@/lib/utils";
import type { MdxComponentMap } from "@/lib/content/mdx";
import { TechBadge } from "@/components/ui/TechBadge";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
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
    <div className="my-6 overflow-x-auto border border-hairline">
      <table className={cn("w-full", className)} {...props} />
    </div>
  );
}

export const mdxComponents: MdxComponentMap = {
  pre: CodeBlock,
  table: MdxTable,
  a: MdxLink,
  "mermaid-diagram": MermaidDiagram,
  Callout,
  MetricGrid,
  TechBadge,
};

export default mdxComponents;
