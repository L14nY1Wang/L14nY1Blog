import { notFound } from "next/navigation"

import { HomeFeedClient } from "@/components/blog/HomeFeedClient"
import { OperatorSidebar } from "@/components/blog/OperatorSidebar"
import { getDictionary, isLocale } from "@/i18n"
import {
  getAllCategories,
  getAllPosts,
  getAllTags,
} from "@/lib/content/posts"

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dict = getDictionary(locale)
  const posts = getAllPosts(locale)
  const categories = getAllCategories(locale)
  const tags = getAllTags(locale)
  const totalWords = posts.reduce((acc, post) => acc + post.wordCount, 0)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Primary Editorial Field-Log Stream */}
        <section aria-label={dict.home.latestTitle} className="min-w-0">
          <HomeFeedClient
            posts={posts}
            categories={categories}
            locale={locale}
            dict={dict}
          />
        </section>

        {/* Persistent Personal Operator Dossier Rail */}
        <div className="lg:sticky lg:top-24">
          <OperatorSidebar
            locale={locale}
            dict={dict}
            posts={posts}
            tags={tags}
            totalWords={totalWords}
          />
        </div>
      </div>
    </div>
  )
}
