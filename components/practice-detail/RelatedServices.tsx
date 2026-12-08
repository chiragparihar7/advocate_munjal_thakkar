import PracticeCard from "@/components/practice/PracticeCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getRelatedPracticeAreas, type PracticeArea } from "@/data/practice-areas";

interface RelatedServicesProps {
  area: PracticeArea;
}

/** Cards linking to related practice areas. */
export default function RelatedServices({ area }: RelatedServicesProps) {
  const related = getRelatedPracticeAreas(area);
  if (related.length === 0) return null;

  return (
    <Section labelledBy="related-heading">
      <SectionHeading id="related-heading" eyebrow="Related Services" title="Related areas of practice" />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <li key={item.slug}>
            <PracticeCard area={item} showCategory />
          </li>
        ))}
      </ul>
    </Section>
  );
}
