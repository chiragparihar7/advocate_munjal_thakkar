import Image from "next/image";
import ArchedWindow from "@/components/home/illustrations/ArchedWindow";
import PlaceholderText from "@/components/ui/PlaceholderText";
import { site } from "@/data/site";
import { initials } from "@/lib/initials";

/**
 * Hero portrait. Shows the advocate's photograph when `site.advocate.portrait`
 * is set; otherwise a clearly labelled, illustrated placeholder, so that no
 * stock image is ever presented as the advocate.
 */
export default function HeroPortrait() {
  const { portrait, fullName, designation } = site.advocate;

  return (
    <figure className="relative mx-auto w-full max-w-[500px] lg:mx-0 lg:ml-auto">
      {/* Offset gold frame */}
      <div
        aria-hidden="true"
        className="absolute -right-2.5 -top-2.5 bottom-10 left-10 border border-gold/45 sm:-right-4 sm:-top-4 md:-right-6 md:-top-6"
      />

      <div className="relative aspect-[4/5] animate-image-reveal overflow-hidden bg-navy [animation-delay:200ms]">
        {portrait ? (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            priority
            sizes="(min-width: 1024px) 500px, (min-width: 640px) 70vw, 92vw"
            className="object-cover"
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#203D59_0%,#142B43_55%,#0E2033_100%)]"
            />
            <ArchedWindow className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-x-0 top-[34%] flex justify-center">
              <span className="flex h-24 w-24 items-center justify-center rounded-full border border-gold-light/50 bg-navy/60 font-heading text-[2rem] tracking-[0.04em] text-gold-light backdrop-blur-sm">
                {initials(site.shortName)}
              </span>
            </div>
            <span className="absolute right-4 top-4 border border-white/20 bg-navy-deep/60 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
              Portrait placeholder
            </span>
          </>
        )}

        {/* Corner accents */}
        <span aria-hidden="true" className="absolute left-4 top-4 h-8 w-8 border-l border-t border-gold-light/70" />
        <span aria-hidden="true" className="absolute bottom-4 right-4 h-8 w-8 border-b border-r border-gold-light/70" />
      </div>

      {/* Name plate */}
      <figcaption className="relative -mt-12 ml-6 mr-10 animate-fade-up border-l-2 border-gold bg-white px-6 py-5 shadow-lift [animation-delay:700ms] sm:ml-10 sm:mr-auto sm:max-w-[320px]">
        <span className="block font-heading text-[1.2rem] leading-snug text-navy">
          <PlaceholderText value={fullName} />
        </span>
        <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
          {designation}
        </span>
      </figcaption>
    </figure>
  );
}
