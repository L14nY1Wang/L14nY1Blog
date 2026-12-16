import { locales, type Locale } from "@/config/site"
import { enDictionary } from "./dictionaries/en"
import { zhDictionary, type Dictionary } from "./dictionaries/zh"

export type { Dictionary }

const dictionaries: Record<Locale, Dictionary> = {
  zh: zhDictionary,
  en: enDictionary,
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export function localizePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`
}

export function stripLocalePrefix(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return "/"
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1)
  }
  return pathname
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  return localizePath(targetLocale, stripLocalePrefix(pathname))
}
