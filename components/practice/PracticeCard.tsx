import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { getPracticeCategory, type PracticeArea } from "@/data/practice-areas";
import { cn } from "@/lib/cn";

interface PracticeCardProps {
  area: PracticeArea;
  /** Show the category label above the title. */
  showCategory?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}

/** Reusable practice-area card. The whole card is clickable via a stretched link. */
export default function PracticeCard({
  area,
  showCategory = false,
  headingLevel: Heading = "h3",
  className,
}: PracticeCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col border border-line bg-white p-7 transition-all duration-500 ease-refined hover:-translate-y-1 hover:border-gold/50 hover:shadow-lift md:p-8",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 ease-refined group-hover:scale-x-100"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center border border-line bg-ivory text-gold-deep transition-colors duration-500 group-hover:border-navy group-hover:bg-navy group-hover:text-gold-light">
          <Icon name={area.icon} size={22} />
        </span>
        {showCategory ? (
          <span className="pt-1 text-right text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-muted">
            {getPracticeCategory(area.category).title}
          </span>
        ) : null}
      </div>

      <Heading className="mt-7 font-heading text-[1.55rem] leading-snug text-navy">
        <Link
          href={`/practice-areas/${area.slug}`}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {area.title}
        </Link>
      </Heading>

      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{area.summary}</p>

      <span className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium text-navy transition-colors group-hover:text-gold-deep">
        View practice area
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 ease-refined group-hover:translate-x-1"
        />
      </span>

      {/* Visible focus ring for keyboard users on the stretched link */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-gold ring-offset-2 group-has-[a:focus-visible]:ring-2"
      />
    </article>
  );
}
