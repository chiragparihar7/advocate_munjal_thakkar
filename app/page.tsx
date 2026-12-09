import type { Metadata } from "next";
import ContactCTA from "@/components/home/ContactCTA";
import FAQPreview from "@/components/home/FAQPreview";
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import LegalArticlesPreview from "@/components/home/LegalArticlesPreview";
import PracticeAreasPreview from "@/components/home/PracticeAreasPreview";
import ProfessionalApproach from "@/components/home/ProfessionalApproach";
import ProfessionalOverview from "@/components/home/ProfessionalOverview";
import ProfessionalValues from "@/components/home/ProfessionalValues";
import { site } from "@/data/site";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  ...(getSiteUrl() ? { alternates: { canonical: "/" } } : {}),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <PracticeAreasPreview />
      <ProfessionalApproach />
      <ProfessionalValues />
      <ProfessionalOverview />
      <FAQPreview />
      <LegalArticlesPreview />
      <ContactCTA />
    </>
  );
}
