import ContentSections from "@/components/content/ContentSections";
import PageHero from "@/components/ui/PageHero";
import ReviewNote from "@/components/ui/ReviewNote";
import { formatDate } from "@/data/articles/format";
import type { LegalPage } from "@/data/legal-pages";

interface LegalPageViewProps {
  page: LegalPage;
}

/** Shared layout for the Privacy Policy, Terms and Disclaimer pages. */
export default function LegalPageView({ page }: LegalPageViewProps) {
  return (
    <>
      <PageHero eyebrow="Legal" title={page.title} description={page.summary} breadcrumb={[{ label: page.title }]} />
      <section className="bg-white py-16 md:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-[760px]">
            <ReviewNote className="mb-12">
              This page is a draft prepared for the advocate&apos;s review. Confirm that it reflects how the
              website and the office handle information before publication.
            </ReviewNote>
            {page.lastUpdated ? (
              <p className="mb-10 text-[14px] text-muted">
                Last updated: <time dateTime={page.lastUpdated}>{formatDate(page.lastUpdated)}</time>
              </p>
            ) : null}
            <ContentSections sections={page.sections} />
          </div>
        </div>
      </section>
    </>
  );
}
