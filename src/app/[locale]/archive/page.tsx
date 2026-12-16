import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArchiveFilter } from "@/components/post/ArchiveFilter";
import { ChamferCard } from "@/components/ui/ChamferCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getDictionary, isLocale, localizePath } from "@/i18n";
import { getAllCategories, getAllPosts, getAllTags } from "@/lib/content/posts";

type ArchivePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ArchivePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);

  return {
    title: dict.archive.title,
    description: dict.archive.subtitle,
  };
}

export default async function ArchivePage({ params }: ArchivePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const posts = getAllPosts(locale);
  const categories = getAllCategories(locale);
  const tags = getAllTags(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeader
        index="01"
        title={dict.archive.title}
        subtitle={dict.archive.subtitle}
        code={`${posts.length} ${dict.archive.totalPosts}`}
      />

      <ArchiveFilter
        posts={posts}
        categories={categories}
        locale={locale}
        dict={dict}
      />

      <section className="mt-16">
        <SectionHeader index="02" title={dict.archive.tagsTitle} code="TAGS" />
        <ChamferCard>
          <div className="p-6">
            <div className="flex flex-wrap gap-3">
              {tags.map(({ tag, count }) => (
                <Link
                  key={tag}
                  href={localizePath(locale, `/tags/${encodeURIComponent(tag)}`)}
                  className="cut-sm inline-flex items-center gap-2 border border-hairline bg-surface px-3 py-1.5 font-mono text-sm text-ink-secondary transition-colors hover:border-strong hover:text-accent-text"
                >
                  <span>{tag}</span>
                  <span className="text-ink-muted">{count}</span>
                </Link>
              ))}
            </div>
          </div>
        </ChamferCard>
      </section>
    </div>
  );
}
