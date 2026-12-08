import { BookOpen } from "lucide-react";
import Section from "@/components/ui/Section";
import type { PracticeArea } from "@/data/practice-areas";

interface PracticeOverviewProps {
  area: PracticeArea;
}

/** Overview text with a sidebar of relevant legislation. */
export default function PracticeOverview({ area }: PracticeOverviewProps) {
  return (
    <Section labelledBy="overview-heading">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow">Overview</p>
          <h2 id="overview-heading" className="heading-section mt-5">
            What this area of practice covers
          </h2>
          <div className="prose-legal mt-8">
            {area.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <aside aria-labelledby="legislation-heading" className="lg:col-span-5">
          <div className="border border-line bg-ivory p-8 lg:sticky lg:top-[calc(var(--header-height)+40px)]">
            <div className="flex items-center gap-3">
              <BookOpen size={20} strokeWidth={1.5} aria-hidden="true" className="text-gold-deep" />
              <h3 id="legislation-heading" className="text-[12px] font-semibold uppercase tracking-eyebrow text-gold-deep">
                Relevant Legislation
              </h3>
            </div>
            <ul className="mt-6 divide-y divide-line">
              {area.keyLegislation.map((law) => (
                <li key={law} className="py-3.5 font-heading text-[1.05rem] leading-snug text-navy">
                  {law}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[13px] leading-relaxed text-ink/70">
              Listed for general reference. The law applicable to a matter depends on its facts and may
              change over time.
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
