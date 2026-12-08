import ContactForm from "@/components/contact/ContactForm";
import OfficeHours from "@/components/contact/OfficeHours";
import Section from "@/components/ui/Section";

/** Arranges the enquiry form alongside office hours and guidance. */
export default function ContactEnquiry() {
  return (
    <Section background="ivory">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <ContactForm />
        </div>
        <div className="space-y-8 lg:col-span-4">
          <OfficeHours />
          <section aria-labelledby="first-meeting-heading" className="border border-line bg-white p-8">
            <h2 id="first-meeting-heading" className="font-heading text-[1.35rem] text-navy">
              Preparing for a first meeting
            </h2>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-muted">
              {[
                "A short chronology of the relevant events",
                "Copies of agreements, notices or court papers",
                "Any correspondence related to the matter",
                "A list of questions you would like to discuss",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[10px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Section>
  );
}
