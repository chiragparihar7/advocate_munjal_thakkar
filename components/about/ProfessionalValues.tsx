import FeatureCard from "@/components/ui/FeatureCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { professionalValues } from "@/data/content";

/** The values that guide the practice. */
export default function ProfessionalValues() {
  return (
    <Section labelledBy="values-heading">
      <SectionHeading
        id="values-heading"
        eyebrow="Values"
        title="Principles of professional conduct"
        description="The practice is guided by the duties an advocate owes to the client, to the court and to the profession."
        align="center"
      />
      <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {professionalValues.map((value) => (
          <FeatureCard key={value.title} {...value} />
        ))}
      </div>
    </Section>
  );
}
