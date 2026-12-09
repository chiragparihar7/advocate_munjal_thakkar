import FaqList from "@/components/ui/FaqList";
import type { ArticleFaq } from "@/data/articles";

export const ARTICLE_FAQ_ID = "frequently-asked-questions";

interface ArticleFaqsProps {
  faqs: ArticleFaq[];
}

/** General FAQs at the end of an article, reusing the shared accordion. */
export default function ArticleFaqs({ faqs }: ArticleFaqsProps) {
  return (
    <section aria-labelledby={ARTICLE_FAQ_ID}>
      <h2
        id={ARTICLE_FAQ_ID}
        className="font-heading text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.2] text-navy"
      >
        Frequently asked questions
      </h2>
      <div className="mt-6">
        <FaqList items={faqs} />
      </div>
    </section>
  );
}
