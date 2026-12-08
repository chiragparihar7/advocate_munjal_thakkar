import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/layout/Logo";
import { practiceAreas } from "@/data/practice-areas";
import { isPlaceholder, site } from "@/data/site";

const footerLinkClass = "link-underline text-white/70 transition-colors hover:text-white";

/** Site footer with navigation, practice areas, contact details and disclaimer. */
export default function Footer() {
  const { address, phone, phoneHref, email } = site.contact;

  return (
    <footer className="bg-navy-deep text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>

      <div className="container-site grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div className="max-w-xs">
          <Logo tone="light" />
          <p className="mt-6 text-[15px] leading-relaxed text-white/65">
            Legal advice and representation, provided with care, clarity and respect for professional
            ethics.
          </p>
        </div>

        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-eyebrow text-gold-light">Navigate</h3>
          <ul className="mt-6 space-y-3 text-[15px]">
            {site.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLinkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-eyebrow text-gold-light">
            Practice Areas
          </h3>
          <ul className="mt-6 space-y-3 text-[15px]">
            {practiceAreas.slice(0, 6).map((area) => (
              <li key={area.slug}>
                <Link href={`/practice-areas/${area.slug}`} className={footerLinkClass}>
                  {area.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-eyebrow text-gold-light">Office</h3>
          <ul className="mt-6 space-y-4 text-[15px] text-white/70">
            <li className="flex gap-3">
              <MapPin size={17} aria-hidden="true" className="mt-1 shrink-0 text-gold-light" />
              <address className="not-italic">
                {address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone size={17} aria-hidden="true" className="mt-1 shrink-0 text-gold-light" />
              {phoneHref ? (
                <a href={`tel:${phoneHref}`} className={footerLinkClass}>
                  {phone}
                </a>
              ) : (
                <span>{phone}</span>
              )}
            </li>
            <li className="flex gap-3">
              <Mail size={17} aria-hidden="true" className="mt-1 shrink-0 text-gold-light" />
              {isPlaceholder(email) ? (
                <span>{email}</span>
              ) : (
                <a href={`mailto:${email}`} className={footerLinkClass}>
                  {email}
                </a>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site py-8">
          <p className="text-[12.5px] leading-relaxed text-white/55">
            <span className="font-semibold text-white/75">{site.disclaimer.title}: </span>
            {site.disclaimer.paragraphs.join(" ")}
          </p>
          <div className="mt-6 flex flex-col gap-2 text-[12.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {site.name}. All rights reserved.
            </p>
            <p>Information on this website is not legal advice.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
