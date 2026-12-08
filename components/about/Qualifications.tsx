import { GraduationCap } from "lucide-react";
import PlaceholderText from "@/components/ui/PlaceholderText";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

/** Educational qualifications and enrolment. */
export default function Qualifications() {
  return (
    <Section labelledBy="qualifications-heading">
      <SectionHeading
        id="qualifications-heading"
        eyebrow="Qualifications"
        title="Education & enrolment"
      />
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {site.advocate.qualifications.map((item) => (
          <li key={`${item.title}-${item.institution}`} className="flex flex-col border border-line bg-white p-7">
            <GraduationCap size={26} strokeWidth={1.5} aria-hidden="true" className="text-gold-deep" />
            <h3 className="mt-6 font-heading text-[1.3rem] leading-snug text-navy">
              <PlaceholderText value={item.title} />
            </h3>
            <p className="mt-2 text-[15px] text-muted">
              <PlaceholderText value={item.institution} />
            </p>
            <p className="mt-auto pt-6 font-heading text-[15px] text-gold-deep">
              <PlaceholderText value={item.year} />
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
