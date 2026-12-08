import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EngagementProcess from "@/components/practice-detail/EngagementProcess";
import PracticeDetailHero from "@/components/practice-detail/PracticeDetailHero";
import PracticeFaqs from "@/components/practice-detail/PracticeFaqs";
import PracticeOverview from "@/components/practice-detail/PracticeOverview";
import RelatedServices from "@/components/practice-detail/RelatedServices";
import ScopeOfServices from "@/components/practice-detail/ScopeOfServices";
import ContactCTA from "@/components/shared/ContactCTA";
import { getPracticeArea, practiceAreas } from "@/data/practice-areas";
import { createPageMetadata } from "@/lib/metadata";

interface PracticeAreaPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PracticeAreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) return {};

  return createPageMetadata({
    title: area.title,
    description: area.summary,
    path: `/practice-areas/${area.slug}`,
  });
}

export default async function PracticeAreaPage({ params }: PracticeAreaPageProps) {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) notFound();

  return (
    <>
      <PracticeDetailHero area={area} />
      <PracticeOverview area={area} />
      <ScopeOfServices area={area} />
      <EngagementProcess />
      <PracticeFaqs area={area} />
      <RelatedServices area={area} />
      <ContactCTA
        title="Discuss your matter"
        description={`To discuss a matter relating to ${area.title.toLowerCase()}, contact the office to arrange a consultation. Please share only a brief outline until an engagement is confirmed.`}
      />
    </>
  );
}
