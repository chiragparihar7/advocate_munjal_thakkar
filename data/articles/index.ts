/**
 * Legal articles registry.
 *
 * To add an article: create a data file exporting an `Article`, then
 * register it in `articles` below. Routes, listing, filters, sitemap and
 * related-article links are derived automatically.
 *
 * All sample articles are DRAFTS. They are noindex and excluded from the
 * sitemap until their `reviewStatus` is set to "approved" by the advocate.
 */

import { civilLitigationArticle } from "@/data/articles/civil-litigation";
import { consumerRightsArticle } from "@/data/articles/consumer-rights";
import { legalNoticesArticle } from "@/data/articles/legal-notices";
import { propertyDocumentationArticle } from "@/data/articles/property-documentation";
import type {
  Article,
  ArticleCategory,
  ArticleCategoryId,
  ArticleSummary,
  ReviewStatus,
} from "@/data/articles/types";
import { countWords } from "@/data/rich-content";

export type * from "@/data/articles/types";
export { formatDate } from "@/data/articles/format";

export const articles: Article[] = [
  civilLitigationArticle,
  propertyDocumentationArticle,
  legalNoticesArticle,
  consumerRightsArticle,
];

/**
 * Display order while articles have no verified publication dates.
 * The first entry is the featured article on /articles.
 */
export const featuredOrder: string[] = [
  "understanding-civil-litigation-in-india",
  "property-documentation-in-india",
  "legal-notices-in-india",
  "consumer-rights-in-india",
];

export const articleCategories: ArticleCategory[] = [
  { id: "civil-law", label: "Civil Law" },
  { id: "property-law", label: "Property Law" },
  { id: "family-law", label: "Family Law" },
  { id: "criminal-law", label: "Criminal Law" },
  { id: "consumer-law", label: "Consumer Law" },
  { id: "legal-procedures", label: "Legal Procedures" },
];

export const reviewStatusLabels: Record<ReviewStatus, string> = {
  draft: "Draft — pending legal review",
  "under-review": "Under legal review",
  approved: "Reviewed",
};

const WORDS_PER_MINUTE = 200;

export function getArticleWordCount(article: Article): number {
  const extra = [
    article.title,
    ...article.introduction,
    ...(article.faqs ?? []).flatMap((faq) => [faq.question, faq.answer]),
  ];
  return countWords(article.sections, extra);
}

/** Estimated reading time in whole minutes. */
export function getReadingTime(article: Article): number {
  return article.readingTime ?? Math.max(1, Math.round(getArticleWordCount(article) / WORDS_PER_MINUTE));
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getCategoryLabel(id: ArticleCategoryId): string {
  return articleCategories.find((category) => category.id === id)?.label ?? id;
}

/**
 * Articles in display order: newest first when every article has a verified
 * publication date, otherwise the editorial `featuredOrder`.
 */
export function getOrderedArticles(): Article[] {
  const allDated = articles.every((article) => Boolean(article.publicationDate));
  if (allDated) {
    return [...articles].sort((a, b) => (b.publicationDate ?? "").localeCompare(a.publicationDate ?? ""));
  }
  const rank = (slug: string) => {
    const index = featuredOrder.indexOf(slug);
    return index === -1 ? Number.MAX_SAFE_INTEGER : index;
  };
  return [...articles].sort((a, b) => rank(a.slug) - rank(b.slug));
}

/** Categories that contain at least one article, in the defined order. */
export function getActiveCategories(): ArticleCategory[] {
  return articleCategories.filter((category) =>
    articles.some((article) => article.category === category.id),
  );
}

/** Related articles: explicit links first, then same-category, then others. */
export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const others = getOrderedArticles().filter((item) => item.slug !== article.slug);
  const explicit = (article.relatedSlugs ?? [])
    .map((slug) => others.find((item) => item.slug === slug))
    .filter((item): item is Article => item !== undefined);
  const sameCategory = others.filter(
    (item) => item.category === article.category && !explicit.includes(item),
  );
  const rest = others.filter((item) => !explicit.includes(item) && !sameCategory.includes(item));
  return [...explicit, ...sameCategory, ...rest].slice(0, limit);
}

/** Articles approved for publication (indexed and included in the sitemap). */
export function getIndexableArticles(): Article[] {
  return articles.filter((article) => article.reviewStatus === "approved");
}

export function toSummary(article: Article): ArticleSummary {
  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    categoryLabel: getCategoryLabel(article.category),
    readingTime: getReadingTime(article),
    ...(article.publicationDate ? { publicationDate: article.publicationDate } : {}),
    reviewStatus: article.reviewStatus,
  };
}

