import type { Metadata } from "next"
import type { ReactNode } from "react"
import { notFound } from "next/navigation"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { CommandPalette } from "@/components/search/CommandPalette"
import { EndfieldBackdrop } from "@/components/ui/EndfieldBackdrop"
import { locales, siteConfig } from "@/config/site"
import { getDictionary, isLocale } from "@/i18n"
import { getSearchIndex } from "@/lib/content/posts"

interface LocaleLayoutProps {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const localizedTitle =
    locale === "zh" ? siteConfig.name : `${siteConfig.shortName} // PROTOCOL`
  const description = siteConfig.description[locale]

  return {
    title: {
      default: localizedTitle,
      template: `%s // ${siteConfig.shortName}`,
    },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        zh: "/zh",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: localizedTitle,
      description,
      url: `/${locale}`,
      locale: locale === "zh" ? "zh_CN" : "en_US",
    },
  }
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dict = getDictionary(locale)
  const searchItems = getSearchIndex(locale)

  return (
    <div className="relative flex min-h-screen flex-col">
      <EndfieldBackdrop />
      <Header locale={locale} dict={dict} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} dict={dict} />
      <CommandPalette locale={locale} dict={dict} items={searchItems} />
    </div>
  )
}
