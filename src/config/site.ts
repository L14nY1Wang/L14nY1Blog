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

export type NavKey = "home" | "archive" | "projects" | "about" | "links"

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
  tagline: "AI 基础设施技术笔记",
  description:
    "记录 AI 基础设施的工程实践与系统拆解，覆盖 GPU 算子、推理引擎、分布式训练与集群网络。",
  author: {
    name: "L14nY1",
    handle: "l14ny1",
    role: "AI Infra 工程师",
    bio: "写给未来的工程笔记。长期关注计算架构、推理系统、算子优化与大规模集群通信。",
    location: "China",
    email: "hello@l14ny1.dev",
    github: "https://github.com/l14ny1",
    x: "https://x.com/l14ny1",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://l14ny1.dev",
  navigation: [
    { key: "home", href: "/", label: "首页" },
    { key: "archive", href: "/archive", label: "归档" },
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
