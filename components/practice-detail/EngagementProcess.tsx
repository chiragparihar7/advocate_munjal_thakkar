import ProcessSteps from "@/components/shared/ProcessSteps";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { engagementProcess } from "@/data/content";

/** The engagement process, shown on a navy background. */
export default function EngagementProcess() {
  return (
    <Section background="navy" labelledBy="engagement-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="bg-architectural absolute inset-0 -z-10 opacity-60" />
      <SectionHeading
        id="engagement-heading"
        eyebrow="Engagement Process"
        title="From first enquiry to representation"
        tone="light"
      />
      <ProcessSteps steps={engagementProcess} tone="light" className="mt-16" />
    </Section>
  );
}
