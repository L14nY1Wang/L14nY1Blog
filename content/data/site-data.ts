export interface ProjectItem {
  id: string
  code: string
  name: string
  status: "active" | "experimental" | "archived"
  summary: string
  highlights: string
  stack: string[]
  repoUrl: string
  demoUrl?: string
}

export interface StackGroup {
  id: string
  code: string
  title: string
  items: string[]
}

export interface PrincipleItem {
  code: string
  title: string
  body: string
}

export interface LinkItem {
  name: string
  url: string
  tag: string
  description: string
}

export const projectsData: ProjectItem[] = [
  {
    id: "cliplite",
    code: "PRJ.01",
    name: "ClipLite",
    status: "active",
    summary:
      "一款极致轻量的 macOS 截图、贴图、标注与 OCR 工具，以极低内存占用完成后台常驻与日常截屏工作流。",
    highlights:
      "原生 Swift 与 AppKit 打造，支持区域截图、钉图置顶、快速标注，以及基于 Vision OCR 的本地离线文字识别。",
    stack: ["Swift", "macOS", "AppKit", "Vision OCR"],
    repoUrl: "https://github.com/L14nY1Wang/ClipLite",
  },
  {
    id: "pourops",
    code: "PRJ.02",
    name: "PourOps",
    status: "active",
    summary:
      "面向单店酒吧的运营管理系统，覆盖库存管理、酒桶成本核算（P&L）、POS 收银与双因素认证。",
    highlights:
      "打通进销存与酒桶折旧、毛利核算，提供 2FA 登录保护；附带零依赖的 TV Taplist，可在任意浏览器中实时展示酒单与余量。",
    stack: ["Go", "PostgreSQL", "POS", "2FA"],
    repoUrl: "https://github.com/L14nY1Wang/PourOps",
  },
  {
    id: "ap2d-ble-patch",
    code: "PRJ.03",
    name: "ap2d-ble-patch",
    status: "active",
    summary:
      "针对 Anne Pro 2D 键盘 BLE 固件 2.13 的续航修复补丁，同时提供开源的免焊接 IAP 引导程序。",
    highlights:
      "修正 BLE 模式下的电量计算与异常耗电问题，配套基于 TI CC2541 的 Bootloader，无需拆焊即可完成固件升级。",
    stack: ["C", "BLE", "TI CC2541", "Bootloader"],
    repoUrl: "https://github.com/L14nY1Wang/ap2d-ble-patch",
  },
  {
    id: "hexcore-link-for-silicon",
    code: "PRJ.04",
    name: "hexcore-link-for-silicon",
    status: "experimental",
    summary:
      "Hexcore Link 2.5.9 的非官方 Apple Silicon（arm64）构建，为 M 系列 Mac 重新实现主进程。",
    highlights:
      "面向 arm64 架构重写主进程逻辑，摆脱 x86 兼容层与 Rosetta 依赖，让 Hexcore Link 在 Apple Silicon 上原生运行。",
    stack: ["C", "Apple Silicon", "arm64", "macOS"],
    repoUrl: "https://github.com/L14nY1Wang/hexcore-link-for-silicon",
  },
]

export const aboutData: {
  bio: string[]
  stackGroups: StackGroup[]
  principles: PrincipleItem[]
} = {
  bio: [
    "我是一名 AI Infra 工程师，平时工作主要和底层系统与工程打交道。",
    "这里不是什么严肃的技术笔记或知识库，只是个人的记录与分享——想到什么写什么，把平时折腾的过程、零碎的想法和值得留档的片段记下来。",
  ],
  stackGroups: [
    {
      id: "compute",
      code: "01",
      title: "计算与算子",
      items: ["CUDA", "Triton", "PTX", "CUTLASS", "C++"],
    },
    {
      id: "serving",
      code: "02",
      title: "推理与服务",
      items: ["vLLM", "SGLang", "TensorRT-LLM", "模型量化"],
    },
    {
      id: "distributed",
      code: "03",
      title: "分布式与通信",
      items: ["PyTorch", "Megatron-LM", "NCCL", "RDMA / RoCE"],
    },
    {
      id: "systems",
      code: "04",
      title: "集群与系统",
      items: ["Kubernetes", "Slurm", "Linux 内核", "Rust", "性能剖析"],
    },
  ],
  principles: [
    {
      code: "01",
      title: "先测量，再优化",
      body: "在硬件计数器证实之前，任何性能判断都只是假设。从 Roofline 上限与实测停顿出发，而不是凭直觉猜测。",
    },
    {
      code: "02",
      title: "软硬件协同视角",
      body: "算子实现、内存布局与调度策略必须贴合真实运行的存储层次与互联拓扑，而非停留在抽象纸面。",
    },
    {
      code: "03",
      title: "可复现的可观测性",
      body: "无法复现的抖动就无法根治。基准测试、Tracing 与回归验证都应保持确定性与可追踪。",
    },
  ],
}

export const linksData: { friends: LinkItem[]; tools: LinkItem[] } = {
  friends: [
    {
      name: "GPU MODE",
      url: "https://www.gpumode.com/",
      tag: "社区",
      description: "高质量 GPU Kernel 工程社区，汇聚底层性能优化讲座、挑战赛与内核讨论。",
    },
    {
      name: "PyTorch Dev Blog",
      url: "https://pytorch.org/blog/",
      tag: "工程博客",
      description: "PyTorch 官方深度工程更新，覆盖编译器、分布式训练与算子性能实践。",
    },
    {
      name: "SemiAnalysis",
      url: "https://semianalysis.com/",
      tag: "行业研究",
      description: "深度半导体与 AI 基础设施分析，关注加速器架构、集群互联与数据中心经济学。",
    },
  ],
  tools: [
    {
      name: "Nsight Compute",
      url: "https://developer.nvidia.com/nsight-compute",
      tag: "性能剖析",
      description: "NVIDIA 官方内核级 Profiler，用于分析 SM 占用率、访存吞吐与 Warp 停顿原因。",
    },
    {
      name: "Roofline Calculator",
      url: "https://rooflinecalculator.com/",
      tag: "性能建模",
      description: "交互式 Roofline 建模工具，快速评估算子受限于算力还是显存带宽。",
    },
    {
      name: "NCCL Tests",
      url: "https://github.com/NVIDIA/nccl-tests",
      tag: "通信压测",
      description: "NVIDIA 官方集合通信基准测试套件，用于验证多卡与多机 RDMA 有效带宽。",
    },
    {
      name: "vLLM Docs",
      url: "https://docs.vllm.ai/",
      tag: "技术文档",
      description: "vLLM 推理引擎文档，涵盖 PagedAttention、Chunked Prefill 与分布式部署实践。",
    },
  ],
}
