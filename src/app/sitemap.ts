import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllPosts, getAllTags } from "@/lib/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const posts = getAllPosts();
  const tags = getAllTags();

  return [
    { url: `${baseUrl}/` },
    { url: `${baseUrl}/archive` },
    { url: `${baseUrl}/photos` },
    { url: `${baseUrl}/projects` },
    { url: `${baseUrl}/about` },
    { url: `${baseUrl}/links` },
    ...posts.map((post) => ({
      url: `${baseUrl}/posts/${post.slug}`,
      lastModified: post.frontmatter.updated ?? post.frontmatter.date,
    })),
    ...tags.map(({ tag }) => ({
      url: `${baseUrl}/tags/${encodeURIComponent(tag)}`,
    })),
  ];
}
