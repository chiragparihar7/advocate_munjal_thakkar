import FaqList from "@/components/ui/FaqList";
import ReviewNote from "@/components/ui/ReviewNote";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { PracticeArea } from "@/data/practice-areas";

interface PracticeFaqsProps {
  area: PracticeArea;
}

/** Frequently asked questions for a practice area. */
export default function PracticeFaqs({ area }: PracticeFaqsProps) {
  return (
    <Section background="ivory" labelledBy="faq-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-heading"
            eyebrow="Questions"
            title="Frequently asked questions"
            description="General information only. The answer in any particular case depends on its facts."
          />
        </div>
        <div className="lg:col-span-8">
          <FaqList items={area.faqs} />
          <ReviewNote className="mt-8">
            Have these answers reviewed for accuracy against current law before publication.
          </ReviewNote>
        </div>
      </div>
    </Section>
  );
}
