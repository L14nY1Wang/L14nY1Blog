import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-5 py-24 sm:px-8">
      <span className="bg-accent px-2.5 py-1 font-mono text-xs font-semibold text-accent-ink">
        404 · NOT FOUND
      </span>
      <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        页面未找到
      </h1>
      <p className="mt-3 text-base leading-relaxed text-ink-secondary">
        目标路径不存在，或对应文章已被移动。
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-accent-ink"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        <span>返回首页</span>
      </Link>
    </div>
  )
}
