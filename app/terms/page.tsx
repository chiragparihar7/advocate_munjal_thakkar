import LegalPageView from "@/components/legal/LegalPageView";
import { legalPages } from "@/data/legal-pages";
import { createPageMetadata } from "@/lib/metadata";

const page = legalPages["terms"];

export const metadata = createPageMetadata({
  title: page.title,
  description: page.metaDescription,
  path: page.path,
  // FOR REVIEW: draft legal text with placeholders. Remove noIndex once finalised.
  noIndex: true,
});

export default function TermsPage() {
  return <LegalPageView page={page} />;
}
