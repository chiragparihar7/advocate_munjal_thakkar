import JsonLd from "@/components/ui/JsonLd";
import { getArticleWordCount, getCategoryLabel, type Article } from "@/data/articles";
import { absoluteUrl } from "@/lib/site-url";

interface ArticleStructuredDataProps {
  article: Article;
}

/**
 * schema.org Article data. Only verified facts are included: no publication
 * date or author unless set, and no URL unless a real domain is configured.
 */
export default function ArticleStructuredData({ article }: ArticleStructuredDataProps) {
  const url = absoluteUrl(`/articles/${article.slug}`);

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.metaDescription,
        articleSection: getCategoryLabel(article.category),
        inLanguage: "en-IN",
        wordCount: getArticleWordCount(article),
        isAccessibleForFree: true,
        ...(article.publicationDate ? { datePublished: article.publicationDate } : {}),
        ...(article.author ? { author: { "@type": "Person", name: article.author } } : {}),
        ...(url ? { url, mainEntityOfPage: url } : {}),
      }}
    />
  );
}
