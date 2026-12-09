import { ChevronDown } from "lucide-react";

export interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
}

function TocList({ items }: TableOfContentsProps) {
  return (
    <ol className="space-y-1">
      {items.map((item, index) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="group flex gap-3 py-1.5 text-[14px] leading-snug text-ink/75 transition-colors hover:text-navy"
          >
            <span className="w-5 shrink-0 font-heading text-[13px] text-gold-deep">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="link-underline">{item.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Desktop: sticky sidebar list. */
export function TableOfContentsSidebar({ items }: TableOfContentsProps) {
  return (
    <nav aria-label="Table of contents" className="sticky top-[calc(var(--header-height)+40px)]">
      <p className="border-b border-line pb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-navy">
        In this article
      </p>
      <div className="mt-4">
        <TocList items={items} />
      </div>
    </nav>
  );
}

/** Mobile and tablet: collapsible list (native <details>, no JavaScript needed). */
export function TableOfContentsCollapsible({ items }: TableOfContentsProps) {
  return (
    <nav aria-label="Table of contents" className="border border-line bg-ivory">
      <details className="group">
        <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-navy">
          In this article
          <ChevronDown size={18} aria-hidden="true" className="text-gold-deep transition-transform duration-300 group-open:rotate-180" />
        </summary>
        <div className="border-t border-line px-5 py-4">
          <TocList items={items} />
        </div>
      </details>
    </nav>
  );
}
