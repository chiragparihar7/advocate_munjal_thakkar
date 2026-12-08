import PlaceholderText from "@/components/ui/PlaceholderText";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

/** Professional experience as a vertical timeline. */
export default function ProfessionalExperience() {
  return (
    <Section background="ivory" labelledBy="experience-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading id="experience-heading" eyebrow="Experience" title="Professional experience" />
        </div>
        <ol className="relative border-l border-line lg:col-span-8">
          {site.advocate.experience.map((item) => (
            <li key={`${item.period}-${item.role}`} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-2 h-[9px] w-[9px] rotate-45 border border-gold bg-ivory"
              />
              <p className="font-heading text-[15px] text-gold-deep">
                <PlaceholderText value={item.period} />
              </p>
              <h3 className="mt-2 font-heading text-[1.45rem] text-navy">
                <PlaceholderText value={item.role} />
              </h3>
              <p className="mt-3 max-w-prose text-[16px] leading-relaxed text-muted">
                <PlaceholderText value={item.description} />
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
