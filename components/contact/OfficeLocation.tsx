import { ArrowUpRight, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import PlaceholderText from "@/components/ui/PlaceholderText";
import ReviewNote from "@/components/ui/ReviewNote";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

/** Office location with an embedded map, or a styled placeholder until one is configured. */
export default function OfficeLocation() {
  const { address, mapEmbedUrl, mapLink } = site.contact;

  return (
    <Section labelledBy="location-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            id="location-heading"
            eyebrow="Office Location"
            title="Visiting the office"
            description="Visits are by prior appointment. Please contact the office to confirm a time before visiting."
          />
          <address className="mt-8 flex gap-3 not-italic text-[16px] leading-relaxed text-ink">
            <MapPin size={19} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0 text-gold-deep" />
            <span>
              {address.map((line) => (
                <span key={line} className="block">
                  <PlaceholderText value={line} />
                </span>
              ))}
            </span>
          </address>
          {mapLink ? (
            <Button href={mapLink} variant="secondary" className="mt-8" target="_blank" rel="noopener noreferrer">
              Open in Maps
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          ) : null}
        </div>

        <div className="lg:col-span-8">
          {mapEmbedUrl ? (
            <div className="aspect-[16/10] overflow-hidden border border-line">
              <iframe
                src={mapEmbedUrl}
                title={`Map showing the location of the office of ${site.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <div
              role="img"
              aria-label="Map placeholder. The office map will be added here."
              className="relative isolate flex aspect-[16/10] items-center justify-center overflow-hidden border border-line bg-sand"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-70"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(20,43,67,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,43,67,0.06) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <div aria-hidden="true" className="absolute left-0 right-0 top-[58%] -z-10 h-6 -rotate-6 bg-white/70" />
              <div aria-hidden="true" className="absolute bottom-0 left-[38%] top-0 -z-10 w-5 rotate-12 bg-white/70" />
              <div className="flex flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold-light shadow-lift">
                  <MapPin size={24} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="mt-4 bg-white px-4 py-2 font-heading text-[15px] text-navy shadow-card">
                  {site.name}
                </span>
              </div>
            </div>
          )}
          <ReviewNote className="mt-6">
            Add the verified office address and set <code>contact.mapEmbedUrl</code> and{" "}
            <code>contact.mapLink</code> in data/site.ts to display the map.
          </ReviewNote>
        </div>
      </div>
    </Section>
  );
}
