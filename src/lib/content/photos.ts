import { getAllPosts, getPostBySlug } from "@/lib/content/posts"

export interface PhotoItem {
  id: string
  src: string
  alt: string
  postSlug: string
  postTitle: string
  postDate: string
  postCode?: string
  postTags: string[]
}

export interface PhotoAlbumSummary {
  slug: string
  title: string
  date: string
  count: number
}

const PHOTOGRAPHY_TAG = "摄影"

function stripCodeSegments(markdown: string): string {
  // Remove fenced code blocks (``` or ~~~) and inline code spans so doc examples aren't harvested
  return markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/~~~[\s\S]*?~~~/g, "")
    .replace(/`[^`\n]+`/g, "")
}

function cleanCaption(rawAlt: string, rawTitle: string, fallback: string): string {
  const candidate = (rawTitle || rawAlt || "").trim()
  if (!candidate) return fallback
  // Treat auto-generated placeholder names like "clip" or "image" as empty
  if (/^(image|clip|img|screenshot|untitled)(\.\w+)?$/i.test(candidate)) {
    return fallback
  }
  return candidate
}

function extractImagesFromMarkdown(
  markdown: string,
  fallbackCaption: string
): { src: string; alt: string }[] {
  const cleaned = stripCodeSegments(markdown)
  const found: { src: string; alt: string }[] = []

  // Match Markdown images: ![alt](url) or ![alt](<url> "title") or ![alt](url 'title')
  const mdImageRegex =
    /!\[([^\]]*)\]\(\s*(?:<([^>\n]+)>|([^\s)"']+))(?:\s+(?:"([^"]*)"|'([^']*)'))?\s*\)/g

  for (const match of cleaned.matchAll(mdImageRegex)) {
    const rawAlt = match[1] ?? ""
    const src = (match[2] ?? match[3] ?? "").trim()
    const rawTitle = match[4] ?? match[5] ?? ""
    if (!src) continue
    found.push({
      src,
      alt: cleanCaption(rawAlt, rawTitle, fallbackCaption),
    })
  }

  // Also match plain HTML <img src="..." alt="..." /> tags
  const htmlImgRegex = /<img\b[^>]*>/gi
  for (const match of cleaned.matchAll(htmlImgRegex)) {
    const tag = match[0]
    const srcMatch = tag.match(/\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/i)
    const src = (srcMatch?.[1] ?? srcMatch?.[2] ?? "").trim()
    if (!src) continue
    const altMatch = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
    const titleMatch = tag.match(/\btitle\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
    const rawAlt = altMatch?.[1] ?? altMatch?.[2] ?? ""
    const rawTitle = titleMatch?.[1] ?? titleMatch?.[2] ?? ""
    found.push({
      src,
      alt: cleanCaption(rawAlt, rawTitle, fallbackCaption),
    })
  }

  return found
}

function hasPhotographyTag(tags: string[]): boolean {
  return tags.some(
    (tag) => tag.trim().replace(/^#/, "") === PHOTOGRAPHY_TAG
  )
}

export function getPhotographyWallData(): {
  photos: PhotoItem[]
  albums: PhotoAlbumSummary[]
  subTags: { tag: string; count: number }[]
} {
  const posts = getAllPosts().filter((post) =>
    hasPhotographyTag(post.frontmatter.tags)
  )

  const photos: PhotoItem[] = []
  const albums: PhotoAlbumSummary[] = []
  const subTagCounts = new Map<string, number>()

  for (const meta of posts) {
    const fullPost = getPostBySlug(meta.slug)
    if (!fullPost) continue

    const seenSrc = new Set<string>()
    const postImages: { src: string; alt: string }[] = []

    const bodyImages = extractImagesFromMarkdown(
      fullPost.content,
      fullPost.frontmatter.title
    )

    for (const img of bodyImages) {
      if (seenSrc.has(img.src)) continue
      seenSrc.add(img.src)
      postImages.push(img)
    }

    // If cover is set and not already included in body, prepend it so cover shots aren't missed
    const cover = fullPost.frontmatter.cover?.trim()
    if (cover && !seenSrc.has(cover)) {
      seenSrc.add(cover)
      postImages.unshift({
        src: cover,
        alt: fullPost.frontmatter.title,
      })
    }

    if (postImages.length === 0) continue

    albums.push({
      slug: fullPost.slug,
      title: fullPost.frontmatter.title,
      date: fullPost.frontmatter.date,
      count: postImages.length,
    })

    for (const rawTag of fullPost.frontmatter.tags) {
      const normalized = rawTag.trim().replace(/^#/, "")
      if (!normalized || normalized === PHOTOGRAPHY_TAG) continue
      subTagCounts.set(
        normalized,
        (subTagCounts.get(normalized) ?? 0) + postImages.length
      )
    }

    postImages.forEach((img, idx) => {
      photos.push({
        id: `${fullPost.slug}-${idx}`,
        src: img.src,
        alt: img.alt,
        postSlug: fullPost.slug,
        postTitle: fullPost.frontmatter.title,
        postDate: fullPost.frontmatter.date,
        postCode: fullPost.frontmatter.code,
        postTags: fullPost.frontmatter.tags,
      })
    })
  }

  const subTags = Array.from(subTagCounts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))

  return { photos, albums, subTags }
}
