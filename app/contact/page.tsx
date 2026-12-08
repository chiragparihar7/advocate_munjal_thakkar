import ContactEnquiry from "@/components/contact/ContactEnquiry";
import ContactHero from "@/components/contact/ContactHero";
import ContactInformation from "@/components/contact/ContactInformation";
import OfficeLocation from "@/components/contact/OfficeLocation";
import ContactCTA from "@/components/shared/ContactCTA";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact details, office hours and location for the office of Advocate Munjal Thakkar. Consultations are by prior appointment.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInformation />
      <ContactEnquiry />
      <OfficeLocation />
      <ContactCTA
        eyebrow="Areas of Practice"
        title="Learn more before you get in touch"
        description="Read about the areas in which legal assistance is provided, and the process followed in each engagement."
        primaryHref="/practice-areas"
        primaryLabel="View Practice Areas"
      />
    </>
  );
}
