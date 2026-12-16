import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PostCard } from "@/components/post/PostCard";
import { ChamferCard } from "@/components/ui/ChamferCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { locales } from "@/config/site";
import { getDictionary, isLocale, localizePath } from "@/i18n";
import { getAllPosts, getAllTags } from "@/lib/content/posts";

type TagPageProps = {
  params: Promise<{ locale: string; tag: string }>;
};

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllTags(locale).map(({ tag }) => ({ locale, tag }))
  );
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { locale, tag: rawTag } = await params;
  if (!isLocale(locale)) return {};

  const tag = safeDecode(rawTag);
  const dict = await getDictionary(locale);

  return {
    title: `#${tag} — ${dict.tags.title}`,
    description: dict.tags.subtitle,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { locale, tag: rawTag } = await params;
  if (!isLocale(locale)) notFound();

  const tag = safeDecode(rawTag);
  const dict = await getDictionary(locale);
  const normalized = tag.toLowerCase();
  const matched = getAllPosts(locale).filter((post) =>
    post.frontmatter.tags.some((item) => item.toLowerCase() === normalized)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        href={localizePath(locale, "/archive")}
        className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-ink-secondary transition-colors hover:text-accent-text"
      >
        <span aria-hidden="true">←</span>
        {dict.common.backToArchive}
      </Link>

      <SectionHeader
        index="TAG"
        title={`#${tag}`}
        subtitle={dict.tags.subtitle}
        code={`${matched.length} ${dict.tags.postsTagged}`}
      />

      {matched.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {matched.map((post) => (
            <PostCard key={post.slug} post={post} locale={locale} dict={dict} />
          ))}
        </div>
      ) : (
        <ChamferCard>
          <div className="p-6">
            <p className="font-mono text-sm text-ink-muted">
              {dict.common.noResults}
            </p>
          </div>
        </ChamferCard>
      )}
    </div>
  );
}
