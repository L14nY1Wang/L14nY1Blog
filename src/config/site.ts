export interface SiteAuthor {
  name: string
  handle: string
  role: string
  bio: string
  location: string
  email: string
  github: string
  x: string
}

export type NavKey = "home" | "archive" | "photos" | "projects" | "about" | "links"

export interface NavItem {
  key: NavKey
  href: string
  label: string
}

export interface GiscusConfig {
  repo: string
  repoId: string
  category: string
  categoryId: string
  mapping: "pathname"
  reactionsEnabled: "1" | "0"
  inputPosition: "top" | "bottom"
  lang: "zh-CN"
}

export interface SiteConfig {
  name: string
  shortName: string
  tagline: string
  description: string
  author: SiteAuthor
  url: string
  navigation: NavItem[]
  giscus: GiscusConfig
}

export const siteConfig = {
  name: "L14nY1",
  shortName: "L14nY1",
  tagline: "个人记录与分享",
  description:
    "L14nY1 的个人博客，记录日常思考、折腾过程与值得分享的片段。",
  author: {
    name: "L14nY1",
    handle: "l14ny1",
    role: "AI Infra 工程师",
    bio: "这里只是个人的记录与分享。随手写下平时看到、想到和折腾过的东西，留个存档。",
    location: "China",
    email: "hello@l14ny1.dev",
    github: "https://github.com/l14ny1",
    x: "https://x.com/l14ny1",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://l14ny1.dev",
  navigation: [
    { key: "home", href: "/", label: "首页" },
    { key: "archive", href: "/archive", label: "归档" },
    { key: "photos", href: "/photos", label: "照片墙" },
    { key: "projects", href: "/projects", label: "项目" },
    { key: "about", href: "/about", label: "关于" },
    { key: "links", href: "/links", label: "友链" },
  ],
  giscus: {
    repo: process.env.NEXT_PUBLIC_GISCUS_REPO ?? "",
    repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID ?? "",
    category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY ?? "",
    categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ?? "",
    mapping: "pathname",
    reactionsEnabled: "1",
    inputPosition: "top",
    lang: "zh-CN",
  },
} satisfies SiteConfig

export function isGiscusConfigured(): boolean {
  const { repo, repoId, category, categoryId } = siteConfig.giscus
  return Boolean(repo && repoId && category && categoryId)
}
