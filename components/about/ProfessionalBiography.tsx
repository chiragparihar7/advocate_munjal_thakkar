import PlaceholderText from "@/components/ui/PlaceholderText";
import Section from "@/components/ui/Section";
import { site } from "@/data/site";

/** Long-form professional biography. */
export default function ProfessionalBiography() {
  return (
    <Section background="ivory" labelledBy="biography-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">Biography</p>
          <h2 id="biography-heading" className="heading-section mt-5">
            Professional background
          </h2>
        </div>
        <div className="prose-legal lg:col-span-8">
          {site.advocate.biography.map((paragraph) => (
            <p key={paragraph}>
              <PlaceholderText value={paragraph} />
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
