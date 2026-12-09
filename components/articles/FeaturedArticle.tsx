import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import ArticleArtwork from "@/components/articles/ArticleArtwork";
import { formatDate, getCategoryLabel, getReadingTime, type Article } from "@/data/articles";

interface FeaturedArticleProps {
  article: Article;
}

/** Large editorial card for the featured article. */
export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <section aria-labelledby="featured-article-heading" className="bg-white pt-16 md:pt-24">
      <div className="container-site">
        <p className="eyebrow">Featured Article</p>
        <article className="group relative mt-8 grid overflow-hidden border border-line bg-white transition-shadow duration-500 hover:shadow-lift lg:grid-cols-12">
          <div className="relative aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[420px]">
            {article.featuredImage ? (
              <Image
                src={article.featuredImage.src}
                alt={article.featuredImage.alt}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            ) : (
              <ArticleArtwork illustration={article.illustration} className="absolute inset-0" />
            )}
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
              {getCategoryLabel(article.category)}
            </p>
            <h2 id="featured-article-heading" className="mt-5 font-heading text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.15] text-navy">
              <Link
                href={`/articles/${article.slug}`}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {article.title}
              </Link>
            </h2>
            <p className="mt-5 text-[16.5px] leading-[1.8] text-muted">{article.excerpt}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-[14px]">
              <span className="flex items-center gap-2 text-muted">
                <Clock size={15} aria-hidden="true" />
                {getReadingTime(article)} min read
              </span>
              {article.publicationDate ? (
                <time dateTime={article.publicationDate} className="text-muted">
                  {formatDate(article.publicationDate)}
                </time>
              ) : null}
              <span className="ml-auto inline-flex items-center gap-2 font-medium text-navy transition-colors group-hover:text-gold-deep">
                Read Article
                <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-gold ring-offset-2 group-has-[a:focus-visible]:ring-2"
          />
        </article>
      </div>
    </section>
  );
}
