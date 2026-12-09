import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/articles/ArticleBody";
import ArticleHeader from "@/components/articles/ArticleHeader";
import ArticleStructuredData from "@/components/articles/ArticleStructuredData";
import RelatedArticles from "@/components/articles/RelatedArticles";
import { articles, getArticle, getRelatedArticles } from "@/data/articles";
import { createPageMetadata } from "@/lib/metadata";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return createPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/articles/${article.slug}`,
    type: "article",
    // Unreviewed sample articles must not be indexed.
    noIndex: article.reviewStatus !== "approved",
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <ArticleStructuredData article={article} />
      <ArticleHeader article={article} />
      <ArticleBody article={article} />
      <RelatedArticles articles={getRelatedArticles(article)} />
    </>
  );
}
