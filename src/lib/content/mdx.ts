import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { ComponentType } from "react";
import type { Element, ElementContent, Root } from "hast";
import { visit } from "unist-util-visit";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import {
  transformerNotationDiff,
  transformerNotationFocus,
  transformerNotationHighlight,
} from "@shikijs/transformers";
import type { ContentFormat, TocHeading } from "./types";

export type MdxComponentMap = Record<string, ComponentType<never>>;

function hastText(nodes: ElementContent[]): string {
  let out = "";
  for (const node of nodes) {
    if (node.type === "text") out += node.value;
    else if (node.type === "element") out += hastText(node.children);
  }
  return out;
}

function rehypeMermaidPre() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "pre") return;

      const elements = node.children.filter(
        (child): child is Element => child.type === "element",
      );
      if (elements.length !== 1) return;

      const [code] = elements;
      if (code.tagName !== "code") return;

      const className: unknown = code.properties?.className;
      const classes = Array.isArray(className)
        ? className.map(String)
        : typeof className === "string"
          ? className.split(/\s+/)
          : [];
      if (!classes.includes("language-mermaid")) return;

      Object.assign(node, {
        type: "element",
        tagName: "mermaid-diagram",
        properties: { chart: hastText(node.children).trim() },
        children: [],
      });
    });
  };
}

function rehypeCollectHeadings(headings: TocHeading[]) {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "h2" && node.tagName !== "h3") return;
      const id = node.properties?.id;
      if (typeof id !== "string" || id.length === 0) return;

      headings.push({
        id,
        text: hastText(node.children).trim(),
        level: node.tagName === "h2" ? 2 : 3,
      });
    });
  };
}

export async function compileMdx(
  source: string,
  format: ContentFormat = "mdx",
): Promise<{
  Content: ComponentType<{ components?: MdxComponentMap }>;
  headings: TocHeading[];
}> {
  const headings: TocHeading[] = [];

  const mod = await evaluate(source, {
    ...runtime,
    format,
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [
      rehypeMermaidPre,
      rehypeSlug,
      [rehypeCollectHeadings, headings],
      [
        rehypeAutolinkHeadings,
        {
          behavior: "append",
          properties: { className: ["heading-anchor"], ariaLabel: "Link to section" },
          content: { type: "text", value: "#" },
        },
      ],
      rehypeKatex,
      [
        rehypePrettyCode,
        {
          theme: { light: "github-light", dark: "github-dark-dimmed" },
          keepBackground: false,
          defaultLang: "plaintext",
          transformers: [
            transformerNotationDiff(),
            transformerNotationHighlight(),
            transformerNotationFocus(),
          ],
        },
      ],
    ],
  });

  return {
    Content: mod.default as ComponentType<{ components?: MdxComponentMap }>,
    headings,
  };
}
