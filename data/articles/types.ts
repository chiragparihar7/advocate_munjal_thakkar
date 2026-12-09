import type { ImageAsset } from "@/data/home";
import type { ContentSection } from "@/data/rich-content";

export type ArticleCategoryId =
  | "civil-law"
  | "property-law"
  | "family-law"
  | "criminal-law"
  | "consumer-law"
  | "legal-procedures";

export interface ArticleCategory {
  id: ArticleCategoryId;
  label: string;
}

/**
 * Editorial review status. Only "approved" articles are indexed by search
 * engines and listed in the sitemap. Never mark an article "approved"
 * unless it has actually been reviewed by the advocate.
 */
export type ReviewStatus = "draft" | "under-review" | "approved";

/** Original line-art illustration used when no photograph is supplied. */
export type ArticleIllustration = "courthouse" | "document" | "notice" | "scales";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  /** <title> text, without the site-name suffix. */
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: ArticleCategoryId;
  /** Optional override; otherwise estimated from the word count. */
  readingTime?: number;
  /** ISO date (YYYY-MM-DD). Set only when actually published. Never invent. */
  publicationDate?: string;
  /** Author name. Set only when verified. */
  author?: string;
  reviewStatus: ReviewStatus;
  /** Specific statements the reviewing advocate should verify. */
  reviewNotes?: string[];
  featuredImage?: ImageAsset;
  illustration: ArticleIllustration;
  introduction: string[];
  sections: ContentSection[];
  faqs?: ArticleFaq[];
  /** Statutes and rules referred to, listed for general reference. */
  legalReferences?: string[];
  relatedSlugs?: string[];
  /** Practice-area slugs from data/practice-areas.ts. */
  relatedPracticeAreas?: string[];
}

/** Lightweight, serialisable article data for cards and client-side filtering. */
export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategoryId;
  categoryLabel: string;
  readingTime: number;
  publicationDate?: string;
  reviewStatus: ReviewStatus;
}
