import { homeApproach } from "@/data/home";

/** Four-step horizontal process with large numerals and thin connecting lines. */
export default function ProfessionalApproach() {
  const { steps } = homeApproach;

  return (
    <section aria-labelledby="approach-heading" className="section-padding bg-white">
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="eyebrow">{homeApproach.eyebrow}</p>
          <h2 id="approach-heading" className="heading-section mt-6">
            {homeApproach.heading}
          </h2>
        </div>

        <ol className="mt-16 grid gap-0 md:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:grid-cols-4 lg:gap-x-8">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="reveal relative border-l border-line pb-12 pl-8 last:pb-0 md:border-l-0 md:pb-0 md:pl-0"
            >
              <span aria-hidden="true" className="absolute -left-[4px] top-6 h-[7px] w-[7px] rotate-45 bg-gold md:hidden" />
              <div className="flex items-center gap-5">
                <span className="font-heading text-[clamp(3.25rem,5vw,4.5rem)] font-normal leading-none tracking-[-0.03em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < steps.length - 1 ? (
                  <span aria-hidden="true" className="hidden h-px flex-1 bg-line lg:block">
                    <span className="block h-px w-8 bg-gold" />
                  </span>
                ) : null}
              </div>
              <h3 className="mt-6 font-heading text-[1.4rem] leading-snug text-navy">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
