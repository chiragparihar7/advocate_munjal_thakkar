import { ArrowRight, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

interface ContactCTAProps {
  background?: "ivory" | "white";
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
}

/** Closing call to contact the office, shared by every page. */
export default function ContactCTA({
  eyebrow = "Contact the Office",
  title = "Discuss your legal matter",
  description = "To arrange a consultation, please contact the office. Meetings are by prior appointment.",
  background = "ivory",
  primaryHref = "/contact",
  primaryLabel = "Contact the Office",
}: ContactCTAProps) {
  const { phone, phoneHref } = site.contact;

  return (
    <section aria-labelledby="contact-cta-heading" className={background === "ivory" ? "bg-ivory py-16 md:py-24" : "bg-white py-16 md:py-24"}>
      <div className="container-site">
        <div className="relative isolate overflow-hidden bg-navy px-7 py-14 md:px-16 md:py-20">
          <div aria-hidden="true" className="bg-architectural absolute inset-0 -z-10 opacity-60" />
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border border-gold/25"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-10 -z-10 h-52 w-52 rounded-full border border-gold/20"
          />

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow eyebrow-light">{eyebrow}</p>
              <h2 id="contact-cta-heading" className="heading-section mt-5 text-white">
                {title}
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-white/70">{description}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={primaryHref} variant="light" size="lg">
                {primaryLabel}
                <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Button>
              {phoneHref ? (
                <Button href={`tel:${phoneHref}`} variant="outline-light" size="lg">
                  <Phone size={16} aria-hidden="true" />
                  {phone}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
