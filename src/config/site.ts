export type Locale = "zh" | "en"

export const locales = ["zh", "en"] as const satisfies readonly Locale[]
export const defaultLocale: Locale = "zh"

export interface LocalizedText {
  zh: string
  en: string
}

export interface SiteAuthor {
  name: string
  handle: string
  role: LocalizedText
  location: string
  email: string
  github: string
  x: string
}

export type NavKey = "home" | "archive" | "projects" | "about" | "links"

export interface NavItem {
  href: string
  label: LocalizedText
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
  tagline: LocalizedText
  description: LocalizedText
  author: SiteAuthor
  url: string
  navigation: Record<NavKey, NavItem>
  giscus: GiscusConfig
}

export const siteConfig = {
  name: "L14nY1 // PROTOCOL",
  shortName: "L14nY1",
  tagline: {
    zh: "全栈 AI 基础设施技术笔记 —— 从芯片到集群",
    en: "Full-stack AI infrastructure notes — from silicon to cluster",
  },
  description: {
    zh: "L14nY1 // PROTOCOL 是一个聚焦全栈 AI 基础设施的技术博客，内容覆盖系统架构、硬件、内核、分布式训练、推理引擎、集群调度与高速网络。",
    en: "L14nY1 // PROTOCOL is a technical blog covering full-stack AI infrastructure: systems, hardware, kernels, distributed training, inference engines, cluster scheduling, and high-speed networking.",
  },
  author: {
    name: "L14nY1",
    handle: "l14ny1",
    role: {
      zh: "AI 基础设施工程师",
      en: "AI Infrastructure Engineer",
    },
    location: "China",
    email: "hello@l14ny1.dev",
    github: "https://github.com/l14ny1",
    x: "https://x.com/l14ny1",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://l14ny1.dev",
  navigation: {
    home: {
      href: "/",
      label: { zh: "首页", en: "Home" },
    },
    archive: {
      href: "/archive",
      label: { zh: "归档", en: "Archive" },
    },
    projects: {
      href: "/projects",
      label: { zh: "项目", en: "Projects" },
    },
    about: {
      href: "/about",
      label: { zh: "关于", en: "About" },
    },
    links: {
      href: "/links",
      label: { zh: "友链", en: "Links" },
    },
  },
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
