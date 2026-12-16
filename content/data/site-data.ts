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
    id: "roofline-lab",
    code: "PRJ.01",
    name: "Roofline Lab",
    status: "active",
    summary:
      "一套 GPU Roofline 建模与微基准测试套件，将算子的实测带宽、算力与占用率映射到硬件理论上限。",
    highlights:
      "自动扫描 SM 与 Warp 配置下的内核表现；基于 Nsight Compute 计数器生成 Roofline 图并维护回归基线。",
    stack: ["CUDA", "Triton", "PTX", "Nsight Compute", "Python"],
    repoUrl: "https://github.com/l14ny1/roofline-lab",
  },
  {
    id: "kvscope",
    code: "PRJ.02",
    name: "KVScope",
    status: "experimental",
    summary:
      "面向 LLM 推理的轻量级性能分析器，追踪每个请求的 KV-Cache 增长、前缀缓存命中率与 Prefill/Decode 延迟。",
    highlights:
      "低开销追踪流式服务中的显存碎片与块复用行为，输出可直接用于调度器调优的时序剖析报告。",
    stack: ["Python", "vLLM", "SGLang", "PyTorch", "OpenTelemetry"],
    repoUrl: "https://github.com/l14ny1/kvscope",
  },
  {
    id: "collective-probe",
    code: "PRJ.03",
    name: "Collective Probe",
    status: "active",
    summary:
      "面向多机多卡互联拓扑的集合通信基准工具，测量 AllReduce、AllGather 与 All-to-All 在真实集群中的有效带宽。",
    highlights:
      "支持 NVLink、InfiniBand 与 RoCE 的拓扑感知矩阵扫描，快速定位慢节点与链路争用。",
    stack: ["NCCL", "RDMA", "Go", "Python", "Kubernetes"],
    repoUrl: "https://github.com/l14ny1/collective-probe",
  },
]

export const aboutData: {
  bio: string[]
  stackGroups: StackGroup[]
  principles: PrincipleItem[]
} = {
  bio: [
    "我是一名 AI 基础设施工程师，长期在计算硬件、底层算子、推理服务与大规模分布式训练系统之间工作。",
    "这个博客是一本持续更新的工程笔记：记录从第一性原理出发的性能建模、真实线上系统的调优实录，以及在硬件限制与软件抽象之间做出的权衡。",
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
