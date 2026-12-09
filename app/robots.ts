import type { MetadataRoute } from "next";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const sitemapUrl = absoluteUrl("/sitemap.xml");
  const host = getSiteUrl();

  return {
    rules: { userAgent: "*", allow: "/" },
    ...(sitemapUrl ? { sitemap: sitemapUrl } : {}),
    ...(host ? { host } : {}),
  };
}
