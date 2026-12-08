import type { ReactNode } from "react";
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import PlaceholderText from "@/components/ui/PlaceholderText";
import Section from "@/components/ui/Section";
import { isPlaceholder, site } from "@/data/site";

interface ContactItem {
  icon: LucideIcon;
  label: string;
  content: ReactNode;
}

/** Address, phone and email, presented as three panels. */
export default function ContactInformation() {
  const { address, phone, phoneHref, email } = site.contact;

  const items: ContactItem[] = [
    {
      icon: MapPin,
      label: "Office Address",
      content: (
        <address className="not-italic">
          {address.map((line) => (
            <span key={line} className="block">
              <PlaceholderText value={line} />
            </span>
          ))}
        </address>
      ),
    },
    {
      icon: Phone,
      label: "Telephone",
      content: phoneHref ? (
        <a href={`tel:${phoneHref}`} className="link-underline hover:text-gold-deep">
          {phone}
        </a>
      ) : (
        <PlaceholderText value={phone} />
      ),
    },
    {
      icon: Mail,
      label: "Email",
      content: isPlaceholder(email) ? (
        <PlaceholderText value={email} />
      ) : (
        <a href={`mailto:${email}`} className="link-underline break-all hover:text-gold-deep">
          {email}
        </a>
      ),
    },
  ];

  return (
    <Section spacing="compact" labelledBy="contact-info-heading">
      <h2 id="contact-info-heading" className="sr-only">
        Contact information
      </h2>
      <ul className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
        {items.map(({ icon: ItemIcon, label, content }) => (
          <li key={label} className="flex gap-5 bg-white p-7 md:p-9">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line bg-ivory text-gold-deep">
              <ItemIcon size={20} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">{label}</h3>
              <div className="mt-2 font-heading text-[1.15rem] leading-snug text-navy">{content}</div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
