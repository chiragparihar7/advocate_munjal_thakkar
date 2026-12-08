import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ArchitecturalFacade from "@/components/home/illustrations/ArchitecturalFacade";
import Button from "@/components/ui/Button";
import PlaceholderText from "@/components/ui/PlaceholderText";
import ReviewNote from "@/components/ui/ReviewNote";
import { homeImages, homeIntroduction } from "@/data/home";
import { site } from "@/data/site";

/** Editorial split introduction: image on one side, philosophy and profile on the other. */
export default function Introduction() {
  const image = homeImages.introduction;
  const { advocate } = site;

  return (
    <section aria-labelledby="intro-heading" className="section-padding overflow-hidden bg-white">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-20">
        <div className="reveal relative lg:col-span-5">
          <div aria-hidden="true" className="absolute -bottom-3 -left-3 h-full w-full border border-gold/40 sm:-bottom-5 sm:-left-5" />
          <div className="relative aspect-[4/3] overflow-hidden bg-navy lg:aspect-[4/5]">
            {image ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 440px, 92vw"
                className="object-cover"
              />
            ) : (
              <ArchitecturalFacade className="absolute inset-0 h-full w-full" />
            )}
          </div>

          {/* Philosophy plate */}
          <blockquote className="relative -mt-16 ml-auto mr-0 max-w-[300px] bg-ivory px-7 py-6 shadow-lift lg:-mr-8">
            <span aria-hidden="true" className="absolute left-7 top-0 h-[2px] w-12 bg-gold" />
            <p className="font-heading text-[1.15rem] italic leading-snug text-navy">
              {homeIntroduction.philosophy}
            </p>
          </blockquote>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow">{homeIntroduction.eyebrow}</p>
          <h2 id="intro-heading" className="heading-section mt-6 max-w-2xl">
            {homeIntroduction.heading}
          </h2>

          <p className="mt-8 border-l-2 border-gold pl-6 font-heading text-[1.35rem] leading-[1.55] text-navy md:text-[1.5rem]">
            {homeIntroduction.lead}
          </p>

          <div className="mt-8 space-y-5 text-[16.5px] leading-[1.85] text-muted">
            {homeIntroduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-heading text-[1.2rem] text-navy">
                <PlaceholderText value={advocate.fullName} />
              </p>
              <p className="mt-1 text-[13px] text-muted">
                {advocate.designation} · Enrolment <PlaceholderText value={advocate.enrolment} />
              </p>
            </div>
            <Button href="/about" variant="secondary">
              Read the Full Profile
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <ReviewNote className="mt-8">
            Replace the bracketed name and enrolment number with verified details. The illustration can
            be replaced with a photograph of the office by setting <code>homeImages.introduction</code> in
            data/home.ts.
          </ReviewNote>
        </div>
      </div>
    </section>
  );
}
