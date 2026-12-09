import Breadcrumb from "@/components/ui/Breadcrumb";

interface ArticlesHeroProps {
  articleCount: number;
  categoryCount: number;
}

/** Ivory editorial header for the articles listing. */
export default function ArticlesHero({ articleCount, categoryCount }: ArticlesHeroProps) {
  return (
    <section aria-labelledby="articles-heading" className="relative isolate overflow-hidden border-b border-line bg-ivory">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[32%] bg-sand/70 lg:block" />
      <div aria-hidden="true" className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full border border-gold/20" />

      <div className="container-site pb-16 pt-10 md:pb-24 md:pt-14">
        <Breadcrumb items={[{ label: "Legal Articles" }]} tone="dark" className="mb-12 md:mb-16" />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">Legal Articles</p>
            <h1 id="articles-heading" className="mt-6 font-heading text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.025em] text-navy">
              Legal Perspectives <span className="italic text-gold">&amp;</span> Insights
            </h1>
            <p className="mt-7 max-w-2xl text-[17px] leading-[1.8] text-muted md:text-lg">
              Explore educational articles covering legal principles, procedures and developments relevant to
              Indian law.
            </p>
          </div>
          <dl className="grid grid-cols-2 border-y border-line lg:col-span-4">
            <div className="py-5 pr-4">
              <dt className="text-[12px] uppercase tracking-[0.14em] text-muted">Articles</dt>
              <dd className="mt-1 font-heading text-[2rem] leading-none text-navy">{articleCount}</dd>
            </div>
            <div className="border-l border-line py-5 pl-6">
              <dt className="text-[12px] uppercase tracking-[0.14em] text-muted">Topics</dt>
              <dd className="mt-1 font-heading text-[2rem] leading-none text-navy">{categoryCount}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
