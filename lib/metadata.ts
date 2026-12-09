import type { Metadata } from "next";
import { site } from "@/data/site";
import { getDefaultSocialImages, getSiteUrl } from "@/lib/site-url";

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Route path beginning with "/", used for the canonical URL. */
  path: string;
  /** Exclude the page from search engines (e.g. unreviewed drafts). */
  noIndex?: boolean;
  /** Open Graph type. Defaults to "website". */
  type?: "website" | "article";
}

/**
 * Builds consistent per-page metadata: title, description, Open Graph and
 * Twitter tags. Canonical and Open Graph URLs are included only when a real
 * production domain is configured in `site.url`, so that no placeholder
 * domain is ever published.
 */
export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  type = "website",
}: PageMetadataOptions): Metadata {
  const hasDomain = getSiteUrl() !== null;
  const images = getDefaultSocialImages();

  return {
    title,
    description,
    ...(hasDomain ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type,
      locale: site.locale,
      siteName: site.name,
      ...(hasDomain ? { url: path } : {}),
      title: `${title} | ${site.name}`,
      description,
      ...(images.length > 0 ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      ...(images.length > 0 ? { images } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
