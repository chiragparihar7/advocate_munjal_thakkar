import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/ui/JsonLd";
import { cn } from "@/lib/cn";
import { absoluteUrl } from "@/lib/site-url";

export interface BreadcrumbItem {
  label: string;
  /** Omit for the current page. */
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: "dark" | "light";
  className?: string;
}

/** Accessible breadcrumb trail with BreadcrumbList structured data. */
export default function Breadcrumb({ items, tone = "light", className }: BreadcrumbProps) {
  const light = tone === "light";
  const trail: BreadcrumbItem[] = [{ label: "Home", href: "/" }, ...items];

  // Structured data needs absolute URLs, so it is emitted only once a real
  // production domain is configured in site.url.
  const canEmitStructuredData = absoluteUrl("/") !== null;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] tracking-wide">
        {trail.map((item, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    "link-underline transition-colors",
                    light ? "text-white/70 hover:text-white" : "text-muted hover:text-navy",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className={light ? "text-gold-light" : "text-gold-deep"}>
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <ChevronRight
                  size={13}
                  aria-hidden="true"
                  className={light ? "text-white/40" : "text-muted/60"}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
      {canEmitStructuredData ? <JsonLd data={structuredData} /> : null}
    </nav>
  );
}
