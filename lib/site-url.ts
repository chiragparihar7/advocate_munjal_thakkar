import { site } from "@/data/site";

/** The configured production origin, or null while the domain is unconfirmed. */
export function getSiteUrl(): string | null {
  const url = site.url?.trim();
  return url ? url.replace(/\/+$/, "") : null;
}

/** Absolute URL for a route path, or null when no domain is configured. */
export function absoluteUrl(path: string): string | null {
  const origin = getSiteUrl();
  if (!origin) return null;
  return path === "/" ? `${origin}/` : `${origin}${path}`;
}

/** Default social image, only when an absolute URL can be built. */
export function getDefaultSocialImages(): Array<{ url: string; width: number; height: number; alt: string }> {
  const url = absoluteUrl("/og-image");
  return url ? [{ url, width: 1200, height: 630, alt: site.title }] : [];
}
