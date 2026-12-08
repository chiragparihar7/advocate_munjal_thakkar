import { ArrowDown } from "lucide-react";
import Section from "@/components/ui/Section";
import { getPracticeAreasByCategory, practiceCategories } from "@/data/practice-areas";

/** Overview of practice categories, linking to each group below. */
export default function PracticeCategories() {
  return (
    <Section background="ivory" spacing="compact" labelledBy="categories-heading">
      <h2 id="categories-heading" className="sr-only">
        Practice categories
      </h2>
      <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {practiceCategories.map((category, index) => {
          const count = getPracticeAreasByCategory(category.id).length;
          return (
            <li key={category.id} className="bg-ivory">
              <a
                href={`#${category.id}`}
                className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-white"
              >
                <span className="flex items-center justify-between">
                  <span className="font-heading text-sm text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-[12px] text-muted">
                    {count} {count === 1 ? "area" : "areas"}
                  </span>
                </span>
                <span className="mt-5 font-heading text-[1.3rem] leading-snug text-navy">{category.title}</span>
                <span className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted">{category.description}</span>
                <ArrowDown
                  size={17}
                  aria-hidden="true"
                  className="mt-6 text-gold-deep transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
