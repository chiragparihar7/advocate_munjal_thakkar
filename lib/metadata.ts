import type { Metadata } from "next";
import { site } from "@/data/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Route path beginning with "/", used for the canonical URL. */
  path: string;
}

/**
 * Builds consistent per-page metadata: title, description, canonical URL
 * and Open Graph / Twitter tags. `metadataBase` is set in the root layout,
 * so relative paths resolve against `site.url`.
 */
export function createPageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: `${title} | ${site.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
    },
  };
}
