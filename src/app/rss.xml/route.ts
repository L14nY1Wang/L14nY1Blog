import { siteConfig } from "@/config/site";
import { getAllPosts } from "@/lib/content/posts";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822Date(date: string): string {
  return new Date(`${date}T00:00:00.000Z`).toUTCString();
}

export async function GET(): Promise<Response> {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const posts = getAllPosts();
  const lastBuildDate =
    posts.length > 0
      ? toRfc822Date(posts[0].frontmatter.updated ?? posts[0].frontmatter.date)
      : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = `${baseUrl}/posts/${post.slug}`;
      const categories = Array.from(
        new Set([post.frontmatter.category, ...post.frontmatter.tags]),
      )
        .map((category) => `      <category>${escapeXml(category)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(post.frontmatter.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${toRfc822Date(post.frontmatter.date)}</pubDate>`,
        `      <description>${escapeXml(post.frontmatter.summary)}</description>`,
        categories,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>zh-CN</language>
    <atom:link href="${escapeXml(`${baseUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${items ? `${items}\n` : ""}  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
