import type { Metadata } from "next"
import type { ReactNode } from "react"

import { EndfieldIntro } from "@/components/intro/EndfieldIntro"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import { CommandPalette } from "@/components/search/CommandPalette"
import { EndfieldBackdrop } from "@/components/ui/EndfieldBackdrop"
import { siteConfig } from "@/config/site"
import { getSearchIndex } from "@/lib/content/posts"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.github }],
  creator: siteConfig.author.name,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} · ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    locale: "zh_CN",
    images: [
      {
        url: `/api/og?title=L14nY1&code=INDEX&category=${encodeURIComponent(siteConfig.tagline)}`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const searchItems = getSearchIndex()

  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen bg-canvas bg-endfield-grid font-sans text-ink antialiased">
        <ThemeProvider>
          <EndfieldIntro />
          <div className="relative flex min-h-screen flex-col">
            <EndfieldBackdrop />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CommandPalette items={searchItems} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
