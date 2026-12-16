import { siteConfig, defaultLocale, type Locale } from "@/config/site";
import { isLocale } from "@/i18n";
import { getAllPosts } from "@/lib/content/posts";

const CHANNEL_DESCRIPTION: Record<Locale, string> = {
  zh: "AI 基础设施技术档案",
  en: "AI INFRASTRUCTURE ARCHIVE",
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const requestedLocale = searchParams.get("locale");
  const locale: Locale =
    requestedLocale && isLocale(requestedLocale) ? requestedLocale : defaultLocale;

  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const localizedBase = `${baseUrl}/${locale}`;
  const selfUrl = `${baseUrl}/rss.xml?locale=${locale}`;
  const language = locale === "zh" ? "zh-CN" : "en";

  const items = getAllPosts(locale).map((post) => {
    const url = `${localizedBase}/posts/${post.slug}`;
    const pubDate = new Date(post.frontmatter.date).toUTCString();

    return [
      "    <item>",
      `      <title>${escapeXml(post.frontmatter.title)}</title>`,
      `      <link>${escapeXml(url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      <pubDate>${pubDate}</pubDate>`,
      `      <description>${escapeXml(post.frontmatter.summary)}</description>`,
      `      <category>${escapeXml(post.frontmatter.category)}</category>`,
      "    </item>",
    ].join("\n");
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(siteConfig.name)}</title>`,
    `    <link>${escapeXml(localizedBase)}</link>`,
    `    <description>${escapeXml(CHANNEL_DESCRIPTION[locale])}</description>`,
    `    <language>${language}</language>`,
    `    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />`,
    ...items,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
