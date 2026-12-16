import { HomeFeedClient } from "@/components/blog/HomeFeedClient"
import { OperatorSidebar } from "@/components/blog/OperatorSidebar"
import {
  getAllCategories,
  getAllPosts,
  getAllTags,
} from "@/lib/content/posts"

export default function HomePage() {
  const posts = getAllPosts()
  const categories = getAllCategories()
  const tags = getAllTags()
  const totalWords = posts.reduce((acc, post) => acc + post.wordCount, 0)

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 sm:py-10">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_312px]">
        <section aria-label="文章列表" className="min-w-0">
          <HomeFeedClient posts={posts} categories={categories} />
        </section>

        <div className="lg:sticky lg:top-24">
          <OperatorSidebar
            posts={posts}
            totalWords={totalWords}
            tags={tags}
          />
        </div>
      </div>
    </div>
  )
}
