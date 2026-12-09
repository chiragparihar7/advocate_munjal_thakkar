import type { MetadataRoute } from "next";
import { getIndexableArticles } from "@/data/articles";
import { practiceAreas } from "@/data/practice-areas";
import { absoluteUrl } from "@/lib/site-url";

/**
 * Sitemap of indexable pages. Sitemap entries must be absolute URLs, so the
 * sitemap is empty until `site.url` is configured. Articles are listed only
 * once their review status is "approved" (unreviewed drafts are noindex).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{ path: string; priority: number; changeFrequency: "monthly" | "yearly" }> = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "yearly" },
    { path: "/practice-areas", priority: 0.9, changeFrequency: "monthly" },
    ...practiceAreas.map((area) => ({
      path: `/practice-areas/${area.slug}`,
      priority: 0.7,
      changeFrequency: "yearly" as const,
    })),
    ...(getIndexableArticles().length > 0
      ? [{ path: "/articles", priority: 0.7, changeFrequency: "monthly" as const }]
      : []),
    ...getIndexableArticles().map((article) => ({
      path: `/articles/${article.slug}`,
      priority: 0.6,
      changeFrequency: "yearly" as const,
    })),
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    // FOR REVIEW: add /privacy-policy, /terms and /disclaimer here once their
    // draft text is finalised and noIndex is removed from those pages.
  ];

  return routes.flatMap(({ path, priority, changeFrequency }) => {
    const url = absoluteUrl(path);
    return url ? [{ url, priority, changeFrequency }] : [];
  });
}
