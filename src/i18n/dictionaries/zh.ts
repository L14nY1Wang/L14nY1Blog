export interface Dictionary {
  nav: {
    home: string
    archive: string
    projects: string
    about: string
    links: string
    search: string
    menu: string
  }
  common: {
    readMore: string
    minRead: string
    words: string
    views: string
    all: string
    backToHome: string
    backToArchive: string
    copied: string
    copy: string
    loading: string
    noResults: string
    systemOnline: string
    themeLight: string
    themeDark: string
  }
  home: {
    eyebrow: string
    headline: string
    subheadline: string
    featuredTitle: string
    latestTitle: string
    viewAll: string
    categoriesTitle: string
    statsPosts: string
    statsTopics: string
    statsUpdated: string
    exploreArchive: string
    aboutLink: string
  }
  post: {
    toc: string
    publishedAt: string
    updatedAt: string
    readingTime: string
    category: string
    tags: string
    prevPost: string
    nextPost: string
    commentsTitle: string
    giscusUnconfigured: string
    fallbackTitle: string
    fallbackBody: string
    backToTop: string
    shareLink: string
  }
  archive: {
    title: string
    subtitle: string
    totalPosts: string
    filterByCategory: string
    allCategories: string
    tagsTitle: string
  }
  tags: {
    title: string
    subtitle: string
    postsTagged: string
  }
  projects: {
    title: string
    subtitle: string
    source: string
    demo: string
    statusActive: string
    statusExperimental: string
    statusArchived: string
  }
  about: {
    title: string
    subtitle: string
    bioTitle: string
    stackTitle: string
    principlesTitle: string
    contactTitle: string
  }
  links: {
    title: string
    subtitle: string
    friendsTitle: string
    toolsTitle: string
    visit: string
  }
  search: {
    placeholder: string
    empty: string
    sectionPosts: string
    sectionActions: string
    sectionNavigation: string
    toggleTheme: string
    switchLocale: string
    shortcutHint: string
    escHint: string
  }
  footer: {
    tagline: string
    rss: string
    sitemap: string
    builtWith: string
    coordinates: string
  }
  notFound: {
    code: string
    title: string
    description: string
    action: string
  }
}

export const zhDictionary: Dictionary = {
  nav: {
    home: "首页",
    archive: "归档",
    projects: "项目",
    about: "关于",
    links: "友链",
    search: "搜索",
    menu: "菜单",
  },
  common: {
    readMore: "阅读全文",
    minRead: "分钟阅读",
    words: "字",
    views: "阅读",
    all: "全部",
    backToHome: "返回首页",
    backToArchive: "返回归档",
    copied: "已复制",
    copy: "复制",
    loading: "加载中…",
    noResults: "未检索到匹配档案",
    systemOnline: "系统在线",
    themeLight: "浅色模式",
    themeDark: "深色模式",
  },
  home: {
    eyebrow: "终末地工业 // AI 基础设施终端",
    headline: "从硅片到集群，构建可观测的 AI 基础设施",
    subheadline:
      "记录内核、分布式训练、推理引擎与集群调度的工程实践，在协议与硬件之间寻找确定性。",
    featuredTitle: "精选档案",
    latestTitle: "最新传输",
    viewAll: "查看全部",
    categoriesTitle: "主题矩阵",
    statsPosts: "篇档案",
    statsTopics: "个主题",
    statsUpdated: "最近更新",
    exploreArchive: "进入归档",
    aboutLink: "了解作者",
  },
  post: {
    toc: "目录",
    publishedAt: "发布于",
    updatedAt: "更新于",
    readingTime: "预计阅读",
    category: "分类",
    tags: "标签",
    prevPost: "上一篇",
    nextPost: "下一篇",
    commentsTitle: "通讯频道",
    giscusUnconfigured: "评论链路尚未接入，Giscus 配置完成后即可建立通讯。",
    fallbackTitle: "暂未提供当前语言译本",
    fallbackBody: "该档案目前仅发布了原文版本，以下为你展示原始语言内容。",
    backToTop: "返回顶部",
    shareLink: "分享链接",
  },
  archive: {
    title: "归档",
    subtitle: "全部技术档案与传输记录，按时间顺序排列。",
    totalPosts: "档案总数",
    filterByCategory: "按分类筛选",
    allCategories: "全部分类",
    tagsTitle: "标签索引",
  },
  tags: {
    title: "标签",
    subtitle: "按技术主题检索档案，快速定位相关工程记录。",
    postsTagged: "关联档案",
  },
  projects: {
    title: "项目",
    subtitle: "正在运行的工程实验与开源协议实现。",
    source: "源码",
    demo: "演示",
    statusActive: "运行中",
    statusExperimental: "实验阶段",
    statusArchived: "已归档",
  },
  about: {
    title: "关于",
    subtitle: "协议维护者、AI 基础设施工程师与终末地工业管理员。",
    bioTitle: "身份档案",
    stackTitle: "技术栈",
    principlesTitle: "工程原则",
    contactTitle: "通讯信道",
  },
  links: {
    title: "友链",
    subtitle: "值得持续监听的节点与外部信道。",
    friendsTitle: "节点互联",
    toolsTitle: "常用工具",
    visit: "访问",
  },
  search: {
    placeholder: "搜索档案、标签或命令…",
    empty: "没有匹配的档案，换个关键词试试。",
    sectionPosts: "档案",
    sectionActions: "操作",
    sectionNavigation: "导航",
    toggleTheme: "切换主题",
    switchLocale: "切换语言",
    shortcutHint: "按 ⌘K 或 Ctrl+K 打开搜索",
    escHint: "按 Esc 关闭",
  },
  footer: {
    tagline: "全栈 AI 基础设施技术笔记 —— 从芯片到集群",
    rss: "RSS 订阅",
    sitemap: "站点地图",
    builtWith: "由 Next.js 与可持续供电的集群构建",
    coordinates: "协议坐标 // 塔卫二",
  },
  notFound: {
    code: "404 // 信号丢失",
    title: "档案不存在",
    description: "目标路径未在索引中登记，可能已被迁移或协议已失效。",
    action: "返回主控台",
  },
}
