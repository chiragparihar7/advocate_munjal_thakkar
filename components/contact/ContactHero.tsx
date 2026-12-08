import PageHero from "@/components/ui/PageHero";

export default function ContactHero() {
  return (
    <PageHero
      eyebrow="Contact"
      title="Contact the Office"
      description="To arrange a consultation or make an enquiry, please contact the office by phone or email, or send a brief message using the form below."
      breadcrumb={[{ label: "Contact" }]}
    />
  );
}
