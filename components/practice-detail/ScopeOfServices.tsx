import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { PracticeArea } from "@/data/practice-areas";

interface ScopeOfServicesProps {
  area: PracticeArea;
}

/** Numbered grid of the legal services offered within a practice area. */
export default function ScopeOfServices({ area }: ScopeOfServicesProps) {
  return (
    <Section background="ivory" labelledBy="scope-heading">
      <SectionHeading
        id="scope-heading"
        eyebrow="Scope of Legal Services"
        title="How legal assistance may be provided"
        description="Typical forms of assistance in this area. The scope of any engagement is agreed with the client at the outset."
      />
      <ul className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {area.services.map((service, index) => (
          <li key={service.title} className="bg-white p-7 md:p-8">
            <span className="font-heading text-sm text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-4 font-heading text-[1.3rem] leading-snug text-navy">{service.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{service.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
