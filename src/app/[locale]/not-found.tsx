import Link from "next/link"
import { ChamferCard } from "@/components/ui/ChamferCard"
import { defaultLocale } from "@/config/site"

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl items-center px-4 py-16 sm:px-6">
      <ChamferCard cut="md" cornerMarks className="w-full px-6 py-10 sm:px-10">
        <p className="font-mono text-xs tracking-[0.25em] text-danger uppercase">
          ERR 404 {"//"} SIGNAL LOST
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          404 {"//"} SIGNAL LOST
        </h1>
        <h2 className="mt-2 font-mono text-sm text-ink-secondary">
          FILE.NOT.FOUND
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
          The requested path is not registered in the index. Check the address or return to the
          command console.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/${defaultLocale}`}
            className="inline-flex items-center bg-accent px-4 py-2 font-mono text-xs font-semibold tracking-wider text-accent-ink uppercase transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
          >
            RETURN TO /{defaultLocale.toUpperCase()}
          </Link>
        </div>
      </ChamferCard>
    </div>
  )
}
