import PageHero from "@/components/ui/PageHero";

export default function AboutHero() {
  return (
    <PageHero
      eyebrow="About"
      title="About the Advocate"
      description="Professional background, qualifications and the values that guide the practice."
      breadcrumb={[{ label: "About" }]}
    />
  );
}
