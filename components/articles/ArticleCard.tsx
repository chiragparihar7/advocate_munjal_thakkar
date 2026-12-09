import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { formatDate } from "@/data/articles/format";
import type { ArticleSummary } from "@/data/articles/types";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

interface ArticleCardProps {
  article: ArticleSummary;
  headingLevel?: "h2" | "h3";
  className?: string;
}

/**
 * Article card with a stretched link. Works in both server and client
 * components (it receives a plain, serialisable summary).
 */
export default function ArticleCard({ article, headingLevel: Heading = "h3", className }: ArticleCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col border border-line bg-white p-7 transition-all duration-500 ease-refined hover:-translate-y-1 hover:border-gold/50 hover:shadow-lift md:p-8",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 ease-refined group-hover:scale-x-100"
      />

      <div className="flex items-center justify-between gap-4 text-[12px]">
        <span className="font-semibold uppercase tracking-[0.16em] text-gold-deep">{article.categoryLabel}</span>
        {site.showReviewNotes && article.reviewStatus !== "approved" ? (
          <span className="border border-dashed border-gold/60 px-2 py-0.5 text-[11px] text-ink/70">Draft</span>
        ) : null}
      </div>

      <Heading className="mt-5 font-heading text-[1.45rem] leading-[1.3] text-navy">
        <Link
          href={`/articles/${article.slug}`}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {article.title}
        </Link>
      </Heading>

      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{article.excerpt}</p>

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-line pt-5 text-[13px]">
        <span className="flex items-center gap-2 text-muted">
          <Clock size={14} aria-hidden="true" />
          {article.readingTime} min read
          {article.publicationDate ? (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publicationDate}>{formatDate(article.publicationDate)}</time>
            </>
          ) : null}
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-navy transition-colors group-hover:text-gold-deep">
          Read article
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-300 ease-refined group-hover:translate-x-1"
          />
        </span>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-gold ring-offset-2 group-has-[a:focus-visible]:ring-2"
      />
    </article>
  );
}
