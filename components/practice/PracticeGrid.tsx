import PracticeCard from "@/components/practice/PracticeCard";
import Section from "@/components/ui/Section";
import { getPracticeAreasByCategory, practiceCategories } from "@/data/practice-areas";

/** All practice areas, grouped by category. */
export default function PracticeGrid() {
  return (
    <Section>
      <div className="space-y-20 md:space-y-24">
        {practiceCategories.map((category) => {
          const areas = getPracticeAreasByCategory(category.id);
          if (areas.length === 0) return null;

          return (
            <section key={category.id} id={category.id} aria-labelledby={`${category.id}-heading`}>
              <div className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between md:gap-12">
                <h2 id={`${category.id}-heading`} className="font-heading text-[clamp(1.75rem,3vw,2.4rem)] text-navy">
                  {category.title}
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-muted">{category.description}</p>
              </div>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <PracticeCard area={area} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </Section>
  );
}
