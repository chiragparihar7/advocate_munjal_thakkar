import ArticleCard from "@/components/articles/ArticleCard";
import { toSummary, type Article } from "@/data/articles";

interface RelatedArticlesProps {
  articles: Article[];
}

/** Grid of related articles shown after the article body. */
export default function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="related-articles-heading" className="bg-ivory py-16 md:py-24">
      <div className="container-site">
        <p className="eyebrow">Continue Reading</p>
        <h2 id="related-articles-heading" className="heading-section mt-5">
          Related articles
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={toSummary(article)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
