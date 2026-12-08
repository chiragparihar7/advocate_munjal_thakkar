import { Clock } from "lucide-react";
import { isPlaceholder, site } from "@/data/site";

/** Office hours panel. */
export default function OfficeHours() {
  return (
    <section aria-labelledby="hours-heading" className="bg-navy p-8 text-white md:p-10">
      <div className="flex items-center gap-3">
        <Clock size={20} strokeWidth={1.5} aria-hidden="true" className="text-gold-light" />
        <h2 id="hours-heading" className="text-[12px] font-semibold uppercase tracking-eyebrow text-gold-light">
          Office Hours
        </h2>
      </div>
      <dl className="mt-7 divide-y divide-white/10 border-y border-white/10">
        {site.officeHours.map((entry) => (
          <div key={entry.days} className="flex items-baseline justify-between gap-6 py-4">
            <dt className="text-[15px] text-white/80">{entry.days}</dt>
            <dd
              className={
                isPlaceholder(entry.hours) && site.showReviewNotes
                  ? "text-right font-heading text-[1.05rem] text-gold-light"
                  : "text-right font-heading text-[1.05rem] text-white"
              }
            >
              {entry.hours}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-[14px] leading-relaxed text-white/65">{site.officeHoursNote}</p>
    </section>
  );
}
