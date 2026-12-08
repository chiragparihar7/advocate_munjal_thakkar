import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroPortrait from "@/components/home/HeroPortrait";
import Button from "@/components/ui/Button";
import { homeHero } from "@/data/home";
import { practiceCategories } from "@/data/practice-areas";
import { site } from "@/data/site";

/** Editorial, asymmetric hero with the advocate portrait. */
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-ivory">
      {/* Architectural detail: column rules and a faint arch */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="container-site relative h-full">
          <span className="absolute inset-y-0 left-[33.33%] hidden w-px bg-line/70 lg:block" />
          <span className="absolute inset-y-0 left-[66.66%] hidden w-px bg-line/70 lg:block" />
        </div>
        <div className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full border border-gold/15" />
        <div className="absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full border border-gold/10" />
        <div className="absolute inset-y-0 right-0 hidden w-[34%] bg-sand/70 lg:block" />
      </div>

      <div className="container-site grid gap-16 pb-16 pt-14 md:pb-20 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-7 lg:pr-8">
          <p className="flex animate-fade-up items-center gap-4 text-[12px] font-semibold uppercase tracking-eyebrow text-gold-deep">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            {site.shortName}
            <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
            {homeHero.label}
          </p>

          <h1
            id="hero-heading"
            className="mt-8 animate-fade-up font-heading text-[clamp(2.5rem,5.2vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.03em] text-navy [animation-delay:120ms]"
          >
            <span className="block">{homeHero.headingLead}</span>
            <span className="mt-1 block italic text-gold">{homeHero.headingAccent}</span>
          </h1>

          <p className="mt-8 max-w-xl animate-fade-up text-[17px] leading-[1.8] text-muted [animation-delay:240ms] md:text-lg">
            {homeHero.text}
          </p>

          <div className="mt-10 flex animate-fade-up flex-col items-start gap-5 [animation-delay:360ms] sm:flex-row sm:items-center sm:gap-8">
            <Button href="/practice-areas" size="lg">
              Explore Practice Areas
              <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Button>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-navy transition-colors hover:text-gold-deep"
            >
              <span className="link-underline">About the Advocate</span>
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-14 animate-fade-up border-t border-line pt-7 [animation-delay:480ms]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
              Areas of Practice
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {practiceCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/practice-areas#${category.id}`}
                    className="link-underline font-heading text-[1.05rem] text-navy transition-colors hover:text-gold-deep"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-3 text-[14px] text-muted">
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-gold" />
              {homeHero.note}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroPortrait />
        </div>
      </div>
    </section>
  );
}
