import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { PracticeArea } from "@/data/practice-areas";

interface ArticleFooterNavProps {
  practiceAreas: PracticeArea[];
}

/** "Back to Articles" plus links to related practice areas. */
export default function ArticleFooterNav({ practiceAreas }: ArticleFooterNavProps) {
  return (
    <nav aria-label="Article navigation" className="border-t border-line pt-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <Link
          href="/articles"
          className="group inline-flex items-center gap-2 text-[15px] font-medium text-navy transition-colors hover:text-gold-deep"
        >
          <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
          <span className="link-underline">Back to Legal Articles</span>
        </Link>
        {practiceAreas.length > 0 ? (
          <div className="sm:text-right">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Related practice areas</p>
            <ul className="mt-3 space-y-2">
              {practiceAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="group inline-flex items-center gap-2 font-heading text-[1.05rem] text-navy transition-colors hover:text-gold-deep"
                  >
                    {area.title}
                    <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
