import type { LocalizedText } from "@/config/site";

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  status: "active" | "experimental" | "archived";
  summary: LocalizedText;
  highlights: LocalizedText;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
}

export interface StackGroup {
  id: string;
  code: string;
  title: LocalizedText;
  items: string[];
}

export interface PrincipleItem {
  code: string;
  title: LocalizedText;
  body: LocalizedText;
}

export interface LinkItem {
  name: string;
  url: string;
  tag: string;
  description: LocalizedText;
}

export const projectsData: ProjectItem[] = [
  {
    id: "roofline-lab",
    code: "PRJ-01",
    name: "Roofline Lab",
    status: "active",
    summary: {
      en: "A GPU roofline modeling and microbenchmark suite that maps kernel achieved bandwidth, compute throughput, and occupancy against hardware ceilings.",
      zh: "一套 GPU Roofline 建模与微基准测试套件，将 Kernel 的实测带宽、算力与占用率映射到硬件性能上限。",
    },
    highlights: {
      en: "Automated kernel sweeps across SM and warp configurations; roofline plots built from Nsight Compute counters; per-architecture regression baselines.",
      zh: "自动扫描 SM 与 Warp 配置下的 Kernel 表现；基于 Nsight Compute 计数器生成 Roofline 图；按架构维护性能回归基线。",
    },
    stack: ["CUDA", "Triton", "PTX", "Nsight Compute", "Python"],
    repoUrl: "https://github.com/l14ny1/roofline-lab",
  },
  {
    id: "kvscope",
    code: "PRJ-02",
    name: "KVScope",
    status: "experimental",
    summary: {
      en: "A lightweight serving profiler for LLM inference that traces KV-cache growth, prefix-cache hit rates, and prefill/decode latency per request.",
      zh: "面向 LLM 推理的轻量级 Serving 性能分析器，追踪每个请求的 KV Cache 增长、前缀缓存命中率与 Prefill/Decode 延迟。",
    },
    highlights: {
      en: "Zero-instrumentation tracing through serving engine hooks; per-request TTFT and TPOT breakdown; KV-cache memory timelines with prefix-sharing analysis.",
      zh: "通过推理引擎 Hook 实现零侵入追踪；逐请求拆分 TTFT 与 TPOT；带前缀共享分析的 KV Cache 内存时间线。",
    },
    stack: ["Python", "vLLM", "SGLang", "Rust", "OpenTelemetry"],
    repoUrl: "https://github.com/l14ny1/kvscope",
    demoUrl: "https://l14ny1.github.io/kvscope/",
  },
  {
    id: "collective-probe",
    code: "PRJ-03",
    name: "Collective Probe",
    status: "active",
    summary: {
      en: "A cluster topology and collective communication benchmark toolkit that measures all-reduce, all-gather, and all-to-all throughput across GPU fabrics.",
      zh: "面向集群拓扑与集合通信的基准测试工具，测量跨 GPU 互联网络的 All-Reduce、All-Gather 与 All-to-All 吞吐。",
    },
    highlights: {
      en: "Topology-aware bandwidth matrices for NVLink, InfiniBand, and RoCE; NCCL test harness with automatic message-size sweeps; straggler and link-contention detection.",
      zh: "面向 NVLink、InfiniBand 与 RoCE 的拓扑感知带宽矩阵；自动遍历消息大小的 NCCL 测试框架；慢节点与链路争用检测。",
    },
    stack: ["NCCL", "RDMA", "Go", "Python", "Kubernetes"],
    repoUrl: "https://github.com/l14ny1/collective-probe",
  },
];

export const stackGroups: StackGroup[] = [
  {
    id: "compute",
    code: "STK-01",
    title: { en: "Compute & Kernels", zh: "计算与 Kernel" },
    items: ["CUDA", "Triton", "PTX", "CUTLASS", "C++"],
  },
  {
    id: "serving",
    code: "STK-02",
    title: { en: "Inference & Serving", zh: "推理与 Serving" },
    items: ["vLLM", "SGLang", "TensorRT-LLM", "Quantization"],
  },
  {
    id: "distributed",
    code: "STK-03",
    title: { en: "Distributed Training & Comms", zh: "分布式训练与通信" },
    items: ["PyTorch", "Megatron-LM", "NCCL", "RDMA/RoCE"],
  },
  {
    id: "systems",
    code: "STK-04",
    title: { en: "Cluster & Systems", zh: "集群与系统" },
    items: ["Kubernetes", "Slurm", "Linux Kernel", "Rust", "Profiling"],
  },
];

export const aboutData: {
  bio: LocalizedText[];
  stackGroups: StackGroup[];
  principles: PrincipleItem[];
} = {
  bio: [
    {
      en: "I work on AI infrastructure systems, spanning GPU kernels and inference serving through distributed training and cluster operations.",
      zh: "我专注于 AI 基础设施系统，工作范围覆盖 GPU Kernel、推理 Serving、分布式训练与集群运维。",
    },
    {
      en: "This site is a working notebook: microbenchmark notes, kernel and serving deep dives, and lessons from keeping large-scale AI systems fast, observable, and reliable.",
      zh: "这个站点是一本工作笔记：记录微基准测试、Kernel 与 Serving 的深入分析，以及让大规模 AI 系统保持高性能、可观测与可靠的经验。",
    },
  ],
  stackGroups,
  principles: [
    {
      code: "PRN-01",
      title: { en: "Profile Before Optimizing", zh: "先测量，再优化" },
      body: {
        en: "Every performance assumption is a hypothesis until hardware counters confirm it. Start from roofline limits and measured stalls, not intuition.",
        zh: "在硬件计数器证实之前，任何性能假设都只是猜测。从 Roofline 上限和实测停顿出发，而不是凭直觉。",
      },
    },
    {
      code: "PRN-02",
      title: { en: "Hardware–Software Co-Design", zh: "软硬件协同设计" },
      body: {
        en: "Kernels, memory layouts, and scheduling should be shaped around the memory hierarchy and interconnect topology they actually run on.",
        zh: "Kernel、内存布局与调度策略应围绕真实运行的存储层次与互联拓扑来设计。",
      },
    },
    {
      code: "PRN-03",
      title: { en: "Deterministic Observability", zh: "确定性可观测性" },
      body: {
        en: "A system you cannot reproduce is a system you cannot fix. Traces, benchmarks, and regression checks should be deterministic and reproducible.",
        zh: "无法复现的系统就无法修复。追踪、基准测试与回归检查都应保持确定性和可复现性。",
      },
    },
  ],
};

export const linksData: { friends: LinkItem[]; tools: LinkItem[] } = {
  friends: [
    {
      name: "GPU MODE",
      url: "https://www.gpumode.com/",
      tag: "Community",
      description: {
        en: "GPU kernel engineering community with leaderboards, lectures, and deep dives on low-level performance.",
        zh: "GPU Kernel 工程社区，提供排行榜、课程以及底层性能优化的深入讨论。",
      },
    },
    {
      name: "PyTorch Dev Blog",
      url: "https://pytorch.org/blog/",
      tag: "Engineering Blog",
      description: {
        en: "Official PyTorch engineering updates on compilers, distributed training, and kernel-level performance work.",
        zh: "PyTorch 官方工程动态，覆盖编译器、分布式训练与 Kernel 级性能优化。",
      },
    },
    {
      name: "SemiAnalysis",
      url: "https://semianalysis.com/",
      tag: "Industry Research",
      description: {
        en: "Deep semiconductor and AI infrastructure analysis covering accelerators, datacenter economics, and deployment trends.",
        zh: "深度半导体与 AI 基础设施分析，覆盖加速器、数据中心经济性与部署趋势。",
      },
    },
  ],
  tools: [
    {
      name: "Nsight Compute",
      url: "https://developer.nvidia.com/nsight-compute",
      tag: "Profiler",
      description: {
        en: "NVIDIA kernel-level profiler for inspecting achieved occupancy, memory throughput, and stall reasons on the GPU.",
        zh: "NVIDIA Kernel 级性能分析器，用于检查 GPU 占用率、访存吞吐与停顿原因。",
      },
    },
    {
      name: "Roofline Calculator",
      url: "https://rooflinecalculator.com/",
      tag: "Modeling",
      description: {
        en: "Interactive roofline model calculator for estimating attainable performance from compute throughput and memory bandwidth ceilings.",
        zh: "交互式 Roofline 模型计算器，根据算力吞吐与内存带宽上限估算可达性能。",
      },
    },
    {
      name: "NCCL Tests",
      url: "https://github.com/NVIDIA/nccl-tests",
      tag: "Benchmark",
      description: {
        en: "Reference benchmark suite from NVIDIA for measuring collective communication bandwidth and latency across multi-GPU systems.",
        zh: "NVIDIA 官方基准测试套件，测量多 GPU 系统的集合通信带宽与延迟。",
      },
    },
    {
      name: "vLLM Docs",
      url: "https://docs.vllm.ai/",
      tag: "Documentation",
      description: {
        en: "Documentation for the vLLM inference engine, covering PagedAttention, serving, quantization, and distributed deployment.",
        zh: "vLLM 推理引擎文档，涵盖 PagedAttention、Serving、量化与分布式部署。",
      },
    },
  ],
};
