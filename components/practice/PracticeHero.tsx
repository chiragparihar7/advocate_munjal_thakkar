import PageHero from "@/components/ui/PageHero";

export default function PracticeHero() {
  return (
    <PageHero
      eyebrow="Practice Areas"
      title="Areas of Practice"
      description="Advice and representation across civil, criminal, family, property and commercial law, together with legal documentation and advisory work."
      breadcrumb={[{ label: "Practice Areas" }]}
    />
  );
}
