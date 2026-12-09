import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArticleCard from "@/components/articles/ArticleCard";
import { getOrderedArticles, toSummary } from "@/data/articles";

/**
 * Three articles: newest first when every article has a verified
 * publication date, otherwise the editorial order in data/articles.
 */
export default function LegalArticlesPreview() {
  const articles = getOrderedArticles().slice(0, 3);
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="articles-preview-heading" className="section-padding bg-white">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Legal Articles</p>
            <h2 id="articles-preview-heading" className="heading-section mt-6">
              Legal perspectives &amp; insights
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16.5px] leading-relaxed text-muted">
              Educational articles explaining legal principles and procedures relevant to Indian law, written in
              plain language.
            </p>
            <Link
              href="/articles"
              className="group mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-navy transition-colors hover:text-gold-deep"
            >
              <span className="link-underline">View all articles</span>
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug} className="reveal">
              <ArticleCard article={toSummary(article)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
