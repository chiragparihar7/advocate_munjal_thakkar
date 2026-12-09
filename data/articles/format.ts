/**
 * Dependency-free helpers safe to import from client components
 * (they do not pull article content into the browser bundle).
 */

/** Formats an ISO date as e.g. "9 December 2026" (fixed locale and time zone). */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
