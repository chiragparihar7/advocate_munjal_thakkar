import { ArrowRight, Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import { homeContact } from "@/data/home";
import { isPlaceholder, site } from "@/data/site";

interface DetailRow {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
}

/** Closing homepage section: navy, gold accents, office details and a link to Contact. */
export default function ContactCTA() {
  const { address, phone, phoneHref, email } = site.contact;
  const weekday = site.officeHours[0];

  const rows: DetailRow[] = [
    {
      icon: MapPin,
      label: "Office",
      value: (
        <address className="not-italic">
          {address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      ),
    },
    {
      icon: Phone,
      label: "Telephone",
      value: phoneHref ? (
        <a href={`tel:${phoneHref}`} className="link-underline hover:text-gold-light">
          {phone}
        </a>
      ) : (
        phone
      ),
    },
    {
      icon: Mail,
      label: "Email",
      value: isPlaceholder(email) ? (
        email
      ) : (
        <a href={`mailto:${email}`} className="link-underline break-all hover:text-gold-light">
          {email}
        </a>
      ),
    },
    {
      icon: Clock,
      label: "Office Hours",
      value: weekday ? `${weekday.days}, ${weekday.hours}` : site.officeHoursNote,
    },
  ];

  return (
    <section aria-labelledby="home-contact-heading" className="relative isolate overflow-hidden bg-navy py-20 text-white md:py-28">
      <div aria-hidden="true" className="bg-architectural absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -left-40 -bottom-56 -z-10 h-[560px] w-[560px] rounded-full border border-gold/20" />
      <div aria-hidden="true" className="absolute -left-24 -bottom-40 -z-10 h-[400px] w-[400px] rounded-full border border-gold/10" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-gold/0 via-gold/70 to-gold/0" />

      <div className="container-site grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <p className="eyebrow eyebrow-light">{homeContact.eyebrow}</p>
          <h2 id="home-contact-heading" className="mt-6 font-heading text-[clamp(2.25rem,4.4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
            {homeContact.heading}
          </h2>
          <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-white/70">{homeContact.text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="light" size="lg">
              Contact the Office
              <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Button>
            {phoneHref ? (
              <Button href={`tel:${phoneHref}`} variant="outline-light" size="lg">
                <Phone size={16} aria-hidden="true" />
                Call the Office
              </Button>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative border border-white/15 bg-navy-deep/50 backdrop-blur-sm">
            <span aria-hidden="true" className="absolute -left-px -top-px h-10 w-10 border-l-2 border-t-2 border-gold" />
            <span aria-hidden="true" className="absolute -bottom-px -right-px h-10 w-10 border-b-2 border-r-2 border-gold" />
            <dl className="divide-y divide-white/10">
              {rows.map(({ icon: RowIcon, label, value }) => (
                <div key={label} className="flex gap-5 px-7 py-6 md:px-9">
                  <RowIcon size={19} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0 text-gold-light" />
                  <div>
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/55">{label}</dt>
                    <dd className="mt-1.5 font-heading text-[1.1rem] leading-snug text-white">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
