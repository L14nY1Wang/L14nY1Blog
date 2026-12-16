import type { Metadata } from "next"
import type { ReactNode } from "react"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import { defaultLocale, siteConfig } from "@/config/site"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s // ${siteConfig.shortName}`,
  },
  description: siteConfig.description[defaultLocale],
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.github }],
  creator: siteConfig.author.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description[defaultLocale],
    url: siteConfig.url,
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    creator: `@${siteConfig.author.handle}`,
    title: siteConfig.name,
    description: siteConfig.description[defaultLocale],
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="bg-canvas bg-endfield-grid text-ink min-h-screen font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
