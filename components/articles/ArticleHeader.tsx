import { Clock, FileWarning, UserRound } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  formatDate,
  getCategoryLabel,
  getReadingTime,
  reviewStatusLabels,
  type Article,
} from "@/data/articles";

interface ArticleHeaderProps {
  article: Article;
}

/** Breadcrumb, category, title, standfirst and verified metadata. */
export default function ArticleHeader({ article }: ArticleHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden bg-ivory">
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 h-[480px] w-[480px] rounded-full border border-gold/15" />
      <div className="container-site pb-40 pt-10 md:pb-48 md:pt-14">
        <Breadcrumb
          items={[{ label: "Legal Articles", href: "/articles" }, { label: article.title }]}
          tone="dark"
          className="mb-12 md:mb-16"
        />

        <div className="mx-auto max-w-[860px] text-center">
          <p className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-eyebrow text-gold-deep">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            {getCategoryLabel(article.category)}
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
          </p>
          <h1 className="mt-7 font-heading text-[clamp(2.2rem,4.6vw,3.6rem)] font-medium leading-[1.1] tracking-[-0.02em] text-navy">
            {article.title}
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-[17px] leading-[1.8] text-muted md:text-lg">{article.excerpt}</p>

          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[14px] text-ink/75">
            {article.author ? (
              <li className="flex items-center gap-2">
                <UserRound size={15} aria-hidden="true" className="text-gold-deep" />
                <span>By {article.author}</span>
              </li>
            ) : null}
            {article.publicationDate ? (
              <li>
                <time dateTime={article.publicationDate}>{formatDate(article.publicationDate)}</time>
              </li>
            ) : null}
            <li className="flex items-center gap-2">
              <Clock size={15} aria-hidden="true" className="text-gold-deep" />
              {getReadingTime(article)} min read
            </li>
            {article.reviewStatus !== "approved" ? (
              <li className="flex items-center gap-2 border border-dashed border-gold/70 px-3 py-1 text-[13px] text-ink/80">
                <FileWarning size={14} aria-hidden="true" className="text-gold-deep" />
                {reviewStatusLabels[article.reviewStatus]}
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </header>
  );
}
