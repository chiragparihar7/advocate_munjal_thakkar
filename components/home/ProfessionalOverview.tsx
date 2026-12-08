import { homeOverview } from "@/data/home";

/** Editorial section explaining why the professional approach matters. */
export default function ProfessionalOverview() {
  return (
    <section aria-labelledby="overview-heading" className="section-padding bg-white">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+48px)]">
            <p className="eyebrow">{homeOverview.eyebrow}</p>
            <h2 id="overview-heading" className="heading-section mt-6">
              {homeOverview.heading}
            </h2>
            <figure className="mt-10">
              <span aria-hidden="true" className="block font-heading text-[5rem] leading-[0.6] text-gold">
                &ldquo;
              </span>
              <blockquote className="mt-2 font-heading text-[1.35rem] italic leading-[1.5] text-navy">
                {homeOverview.quote}
              </blockquote>
            </figure>
          </div>
        </div>

        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-7">
          {homeOverview.topics.map((topic, index) => (
            <article key={topic.title} className="reveal border-t border-navy/80 pt-6">
              <p className="font-heading text-[15px] text-gold-deep">
                {["I", "II", "III", "IV"][index] ?? index + 1}
              </p>
              <h3 className="mt-3 font-heading text-[1.5rem] leading-snug text-navy">{topic.title}</h3>
              <p className="mt-4 text-[15.5px] leading-[1.8] text-muted">{topic.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
