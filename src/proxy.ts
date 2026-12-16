import { NextRequest, NextResponse } from "next/server"
import { defaultLocale, type Locale } from "@/config/site"
import { isLocale, stripLocalePrefix } from "@/i18n"

const SKIP_PREFIXES = [
  "/api",
  "/_next",
  "/rss.xml",
  "/sitemap.xml",
  "/robots.txt",
  "/favicon.ico",
]

function detectLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get("NEXT_LOCALE")?.value
  if (cookie && isLocale(cookie)) return cookie

  const preferred = (request.headers.get("accept-language") ?? "")
    .toLowerCase()
    .split(",")
    .map((part) => part.trim().split(";")[0].trim())
    .find((tag) => tag.startsWith("en") || tag.startsWith("zh"))

  return preferred?.startsWith("en") ? "en" : defaultLocale
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    SKIP_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    /\.[^/]+$/.test(pathname) ||
    stripLocalePrefix(pathname) !== pathname
  ) {
    return NextResponse.next()
  }

  const locale = detectLocale(request)
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`
  return NextResponse.redirect(url, 307)
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|rss\\.xml|sitemap\\.xml|robots\\.txt|.*\\..*).*)",
  ],
}
