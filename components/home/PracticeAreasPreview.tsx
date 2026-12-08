import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { getPracticeAreasByCategory, practiceCategories } from "@/data/practice-areas";

/**
 * Practice-area showcase grouped by the four categories in
 * data/practice-areas.ts. Every area links to its detail page.
 */
export default function PracticeAreasPreview() {
  return (
    <section aria-labelledby="practice-showcase-heading" className="relative isolate overflow-hidden bg-navy py-20 text-white md:py-28">
      <div aria-hidden="true" className="bg-architectural absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="absolute -right-48 -top-48 -z-10 h-[560px] w-[560px] rounded-full border border-gold/15" />

      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-light">Areas of Practice</p>
            <h2 id="practice-showcase-heading" className="heading-section mt-6 text-white">
              Legal assistance across four areas of practice
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16.5px] leading-relaxed text-white/70">
              Advice and representation are provided in the matters below. The scope of any engagement is
              discussed and agreed at the outset.
            </p>
            <Link
              href="/practice-areas"
              className="group mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-gold-light transition-colors hover:text-white"
            >
              <span className="link-underline">View all practice areas</span>
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
          {practiceCategories.map((category, index) => {
            const areas = getPracticeAreasByCategory(category.id);
            return (
              <article key={category.id} aria-labelledby={`showcase-${category.id}`} className="reveal flex flex-col bg-navy p-7 md:p-10">
                <div className="flex items-baseline justify-between gap-6">
                  <span className="font-heading text-[2.5rem] leading-none text-gold-light/90">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[12px] uppercase tracking-[0.14em] text-white/55">
                    {areas.length} {areas.length === 1 ? "area" : "areas"}
                  </span>
                </div>
                <h3 id={`showcase-${category.id}`} className="mt-6 font-heading text-[1.65rem] leading-snug text-white">
                  {category.title}
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/65">{category.description}</p>

                <ul className="mt-8 border-t border-white/10">
                  {areas.map((area) => (
                    <li key={area.slug} className="border-b border-white/10">
                      <Link
                        href={`/practice-areas/${area.slug}`}
                        className="group relative flex items-center gap-4 py-4 pl-1 pr-1 transition-colors duration-300 hover:bg-white/[0.04]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-gold transition-transform duration-300 ease-refined group-hover:scale-y-100"
                        />
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-gold-light transition-colors duration-300 group-hover:border-gold/60">
                          <Icon name={area.icon} size={18} />
                        </span>
                        <span className="flex-1 font-heading text-[1.1rem] text-white transition-colors group-hover:text-gold-light">
                          {area.title}
                        </span>
                        <ArrowUpRight
                          size={17}
                          aria-hidden="true"
                          className="text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-light"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
