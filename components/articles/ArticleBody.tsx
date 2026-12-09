import Image from "next/image";
import ArticleArtwork from "@/components/articles/ArticleArtwork";
import ArticleFaqs, { ARTICLE_FAQ_ID } from "@/components/articles/ArticleFaqs";
import ArticleFooterNav from "@/components/articles/ArticleFooterNav";
import LegalInformationNotice, { LEGAL_NOTICE_ID } from "@/components/articles/LegalInformationNotice";
import {
  TableOfContentsCollapsible,
  TableOfContentsSidebar,
  type TocItem,
} from "@/components/articles/TableOfContents";
import ContentSections from "@/components/content/ContentSections";
import ReviewNote from "@/components/ui/ReviewNote";
import type { Article } from "@/data/articles";
import { getPracticeArea, type PracticeArea } from "@/data/practice-areas";

interface ArticleBodyProps {
  article: Article;
}

/** Featured artwork, table of contents and the article text in a reading-width column. */
export default function ArticleBody({ article }: ArticleBodyProps) {
  const toc: TocItem[] = [
    ...article.sections.map((section) => ({ id: section.id, label: section.heading })),
    ...(article.faqs && article.faqs.length > 0 ? [{ id: ARTICLE_FAQ_ID, label: "Frequently asked questions" }] : []),
    { id: LEGAL_NOTICE_ID, label: "Important legal information" },
  ];

  const practiceAreas = (article.relatedPracticeAreas ?? [])
    .map((slug) => getPracticeArea(slug))
    .filter((area): area is PracticeArea => area !== undefined);

  const [lead, ...rest] = article.introduction;

  return (
    <div className="bg-white pb-20 md:pb-28">
      <div className="container-site">
        <figure className="relative -mt-28 md:-mt-36">
          <div className="relative mx-auto aspect-[16/9] max-w-[1040px] overflow-hidden border border-white/40 shadow-lift">
            {article.featuredImage ? (
              <Image
                src={article.featuredImage.src}
                alt={article.featuredImage.alt}
                fill
                priority
                sizes="(min-width: 1080px) 1040px, 100vw"
                className="object-cover"
              />
            ) : (
              <ArticleArtwork illustration={article.illustration} className="absolute inset-0" />
            )}
          </div>
        </figure>

        <div className="mx-auto mt-14 grid max-w-[1120px] gap-12 md:mt-20 lg:grid-cols-[230px_minmax(0,760px)] lg:justify-between lg:gap-16">
          <aside className="hidden lg:block">
            <TableOfContentsSidebar items={toc} />
          </aside>

          <article className="min-w-0">
            <div className="lg:hidden">
              <TableOfContentsCollapsible items={toc} />
            </div>

            {article.reviewStatus !== "approved" ? (
              <ReviewNote className="mt-8 lg:mt-0">
                This sample article is a draft and has not been reviewed or approved by the advocate. It is
                excluded from search engines until approved.
                {article.reviewNotes && article.reviewNotes.length > 0
                  ? ` Items to verify: ${article.reviewNotes.join(" ")}`
                  : ""}
              </ReviewNote>
            ) : null}

            <div className="mt-10 space-y-6 lg:mt-12">
              {lead ? (
                <p className="font-heading text-[1.3rem] leading-[1.65] text-navy md:text-[1.4rem]">{lead}</p>
              ) : null}
              {rest.map((paragraph) => (
                <p key={paragraph} className="text-[17px] leading-[1.85] text-ink/90">
                  {paragraph}
                </p>
              ))}
            </div>

            <ContentSections sections={article.sections} className="mt-14" />

            {article.faqs && article.faqs.length > 0 ? (
              <div className="mt-16">
                <ArticleFaqs faqs={article.faqs} />
              </div>
            ) : null}

            <div className="mt-16">
              <LegalInformationNotice legalReferences={article.legalReferences} />
            </div>

            <div className="mt-14">
              <ArticleFooterNav practiceAreas={practiceAreas} />
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
