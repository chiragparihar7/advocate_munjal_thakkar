import PracticeCategories from "@/components/practice/PracticeCategories";
import PracticeGrid from "@/components/practice/PracticeGrid";
import PracticeHero from "@/components/practice/PracticeHero";
import PracticeIntroduction from "@/components/practice/PracticeIntroduction";
import ContactCTA from "@/components/shared/ContactCTA";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Practice Areas",
  description:
    "Areas of legal practice including civil litigation, criminal law, family law, property, commercial matters, consumer protection, arbitration and legal documentation.",
  path: "/practice-areas",
});

export default function PracticeAreasPage() {
  return (
    <>
      <PracticeHero />
      <PracticeIntroduction />
      <PracticeCategories />
      <PracticeGrid />
      <ContactCTA />
    </>
  );
}
