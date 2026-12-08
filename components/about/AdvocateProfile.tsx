import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import PlaceholderText from "@/components/ui/PlaceholderText";
import ReviewNote from "@/components/ui/ReviewNote";
import Section from "@/components/ui/Section";
import { site } from "@/data/site";
import { initials } from "@/lib/initials";

/** Portrait and key professional details. */
export default function AdvocateProfile() {
  const { advocate } = site;

  const facts = [
    { label: "Name", value: advocate.fullName },
    { label: "Designation", value: advocate.designation },
    { label: "Enrolment No.", value: advocate.enrolment },
    { label: "Courts of Practice", value: advocate.courts },
    { label: "Languages", value: advocate.languages },
  ];

  return (
    <Section labelledBy="profile-heading">
      <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full border border-gold/50" />
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              {advocate.portrait ? (
                <Image
                  src={advocate.portrait.src}
                  alt={advocate.portrait.alt}
                  width={advocate.portrait.width}
                  height={advocate.portrait.height}
                  sizes="(min-width: 1024px) 420px, 90vw"
                  priority
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-5 bg-gradient-to-b from-sand to-line/70 p-8 text-center">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/60 font-heading text-3xl text-navy">
                    {initials(site.shortName)}
                  </span>
                  {site.showReviewNotes ? (
                    <span className="text-[13px] text-ink/70">
                      Portrait to be added
                      <br />
                      <span className="text-[12px]">Set <code>advocate.portrait</code> in data/site.ts</span>
                    </span>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow">Advocate Profile</p>
          <h2 id="profile-heading" className="heading-section mt-5">
            <PlaceholderText value={advocate.fullName} />
          </h2>
          <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
            {advocate.designation}
          </p>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{fact.label}</dt>
                <dd className="text-[16px] text-ink">
                  <PlaceholderText value={fact.value} />
                </dd>
              </div>
            ))}
          </dl>

          <Button href="/contact" className="mt-10">
            Contact the Office
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Button>

          <ReviewNote className="mt-8">
            Profile details must match the advocate&apos;s enrolment records with the State Bar Council.
            Add a professional portrait as a local image in <code>/public/images</code>.
          </ReviewNote>
        </div>
      </div>
    </Section>
  );
}
