import ArticleExplorer from "@/components/articles/ArticleExplorer";
import ArticlesHero from "@/components/articles/ArticlesHero";
import ArticlesNavigation from "@/components/articles/ArticlesNavigation";
import EducationalNotice from "@/components/articles/EducationalNotice";
import FeaturedArticle from "@/components/articles/FeaturedArticle";
import {
  getActiveCategories,
  getIndexableArticles,
  getOrderedArticles,
  toSummary,
} from "@/data/articles";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Legal Articles",
  description:
    "Educational articles on Indian law: civil litigation, property documentation, legal notices and consumer rights, explained in plain language.",
  path: "/articles",
  // Kept out of search results until at least one article is approved.
  noIndex: getIndexableArticles().length === 0,
});

export default function ArticlesPage() {
  const ordered = getOrderedArticles();
  const categories = getActiveCategories();
  const [featured] = ordered;

  return (
    <>
      <ArticlesHero articleCount={ordered.length} categoryCount={categories.length} />
      {featured ? <FeaturedArticle article={featured} /> : null}
      <ArticleExplorer articles={ordered.map(toSummary)} categories={categories} />
      <EducationalNotice />
      <ArticlesNavigation />
    </>
  );
}
