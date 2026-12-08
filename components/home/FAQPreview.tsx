import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import FaqList, { type FaqItem } from "@/components/ui/FaqList";
import { homeFaq } from "@/data/home";
import { getPracticeArea } from "@/data/practice-areas";

/** Resolves FAQ references against the practice-area data, skipping any that no longer exist. */
function resolveFaqs(): FaqItem[] {
  return homeFaq.references.flatMap((reference) => {
    const faq = getPracticeArea(reference.slug)?.faqs.find((item) => item.question === reference.question);
    return faq ? [faq] : [];
  });
}

/** Accordion preview of common questions, drawn from existing practice-area FAQs. */
export default function FAQPreview() {
  const faqs = resolveFaqs();
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-preview-heading" className="section-padding bg-ivory">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">{homeFaq.eyebrow}</p>
          <h2 id="faq-preview-heading" className="heading-section mt-6">
            {homeFaq.heading}
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed text-muted">{homeFaq.description}</p>
          <Button href="/practice-areas" variant="secondary" className="mt-8">
            Explore Practice Areas
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={faqs} />
        </div>
      </div>
    </section>
  );
}
