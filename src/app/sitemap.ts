import type { MetadataRoute } from "next";
import { siteConfig, locales } from "@/config/site";
import { getAllPosts, getAllTags } from "@/lib/content/posts";

const STATIC_ROUTES = ["", "/archive", "/projects", "/about", "/links"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of STATIC_ROUTES) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        alternates: {
          languages: Object.fromEntries(
            locales.map((alt) => [alt, `${baseUrl}/${alt}${route}`]),
          ),
        },
      });
    }

    for (const post of getAllPosts(locale)) {
      entries.push({
        url: `${baseUrl}/${locale}/posts/${post.slug}`,
        lastModified: new Date(post.frontmatter.updated ?? post.frontmatter.date),
      });
    }

    for (const { tag } of getAllTags(locale)) {
      entries.push({
        url: `${baseUrl}/${locale}/tags/${encodeURIComponent(tag)}`,
      });
    }
  }

  return entries;
}
