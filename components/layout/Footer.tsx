import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Logo from "@/components/layout/Logo";
import { practiceAreas } from "@/data/practice-areas";
import { isPlaceholder, site } from "@/data/site";

/** Practice areas listed in the footer (a selection; all are on /practice-areas). */
const FOOTER_PRACTICE_SLUGS = [
  "civil-litigation",
  "criminal-law",
  "family-law",
  "property-real-estate",
  "corporate-commercial",
  "consumer-protection",
];

const linkClass = "link-underline text-white/70 transition-colors duration-300 hover:text-white";

function ColumnHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3 id={id} className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-eyebrow text-gold-light">
      <span aria-hidden="true" className="h-px w-5 bg-gold/70" />
      {children}
    </h3>
  );
}

function ContactRow({ icon: RowIcon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex gap-3.5">
      <RowIcon size={16} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0 text-gold-light" />
      <div>{children}</div>
    </li>
  );
}

/** Site footer: identity, navigation, practice areas, contact details and legal links. */
export default function Footer() {
  const { address, phone, phoneHref, email } = site.contact;
  const footerAreas = FOOTER_PRACTICE_SLUGS.map((slug) => practiceAreas.find((area) => area.slug === slug)).filter(
    (area): area is (typeof practiceAreas)[number] => area !== undefined,
  );

  return (
    <footer id="site-footer" aria-labelledby="footer-heading" className="relative isolate overflow-hidden bg-navy-deep text-white">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-gold/0 via-gold/70 to-gold/0" />
      <div aria-hidden="true" className="absolute -right-48 -top-48 -z-10 h-[520px] w-[520px] rounded-full border border-gold/10" />

      <div className="container-site grid gap-14 py-16 md:grid-cols-2 md:py-24 lg:grid-cols-12 lg:gap-10">
        {/* Professional identity */}
        <div className="lg:col-span-4 lg:pr-8">
          <Logo tone="light" />
          <p className="mt-7 max-w-sm text-[15px] leading-[1.8] text-white/65">
            Information about the legal practice of {site.name}: areas of practice, professional background and
            educational legal articles.
          </p>
          <dl className="mt-8 border-l border-gold/50 pl-5 text-[13.5px] leading-relaxed">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
              {site.advocate.designation}
            </dt>
            <dd className="mt-1 text-white/80">
              Enrolment No. <span className="text-gold-light">{site.advocate.enrolment}</span>
            </dd>
          </dl>
        </div>

        {/* Navigation */}
        <nav aria-labelledby="footer-nav-heading" className="lg:col-span-2">
          <ColumnHeading id="footer-nav-heading">Navigate</ColumnHeading>
          <ul className="mt-7 space-y-3.5 text-[15px]">
            {site.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Practice areas */}
        <nav aria-labelledby="footer-practice-heading" className="lg:col-span-3">
          <ColumnHeading id="footer-practice-heading">Practice Areas</ColumnHeading>
          <ul className="mt-7 space-y-3.5 text-[15px]">
            {footerAreas.map((area) => (
              <li key={area.slug}>
                <Link href={`/practice-areas/${area.slug}`} className={linkClass}>
                  {area.title}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/practice-areas"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-gold-light transition-colors hover:text-white"
              >
                <span className="link-underline">View All Practice Areas</span>
                <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div className="lg:col-span-3">
          <ColumnHeading id="footer-contact-heading">Office</ColumnHeading>
          <ul aria-labelledby="footer-contact-heading" className="mt-7 space-y-5 text-[15px] leading-relaxed text-white/70">
            <ContactRow icon={MapPin}>
              <address className="not-italic">
                {address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </ContactRow>
            <ContactRow icon={Phone}>
              {phoneHref ? (
                <a href={`tel:${phoneHref}`} className={linkClass}>
                  {phone}
                </a>
              ) : (
                phone
              )}
            </ContactRow>
            <ContactRow icon={Mail}>
              {isPlaceholder(email) ? (
                email
              ) : (
                <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
                  {email}
                </a>
              )}
            </ContactRow>
            <ContactRow icon={Clock}>
              <ul className="space-y-1">
                {site.officeHours.map((entry) => (
                  <li key={entry.days}>
                    <span className="text-white/85">{entry.days}</span>
                    <span className="block text-[14px] text-white/60">{entry.hours}</span>
                  </li>
                ))}
              </ul>
            </ContactRow>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site py-9">
          <p className="max-w-5xl text-[12.5px] leading-[1.8] text-white/55">
            <span className="font-semibold text-white/75">{site.disclaimer.title}: </span>
            {site.disclaimer.paragraphs.join(" ")}
          </p>

          <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-7 text-[13px] text-white/55 md:flex-row md:items-center md:justify-between">
            <p>&copy; {site.name}. All rights reserved.</p>
            <nav aria-label="Legal">
              <ul className="flex flex-wrap gap-x-7 gap-y-2">
                {site.legalLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
