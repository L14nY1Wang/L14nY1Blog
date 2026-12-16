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
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_272px] xl:gap-16">
        <section aria-label="文章列表" className="min-w-0">
          <HomeFeedClient posts={posts} categories={categories} />
        </section>

        <div className="lg:sticky lg:top-24">
          <OperatorSidebar
            postCount={posts.length}
            totalWords={totalWords}
            latestDate={posts[0]?.frontmatter.date}
            tags={tags}
          />
        </div>
      </div>
    </div>
  )
}
