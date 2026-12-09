import Link from "next/link";
import { ArrowRight } from "lucide-react";

const destinations = [
  {
    href: "/practice-areas",
    eyebrow: "Practice Areas",
    title: "Explore the areas of practice",
    text: "Civil, criminal, family, property, commercial and consumer matters, and legal documentation.",
  },
  {
    href: "/contact",
    eyebrow: "Contact",
    title: "Contact the office",
    text: "Arrange a consultation to discuss a specific matter. Meetings are by prior appointment.",
  },
];

/** Closing navigation to the practice areas and contact pages. */
export default function ArticlesNavigation() {
  return (
    <section aria-label="Continue exploring" className="relative isolate overflow-hidden bg-navy py-16 text-white md:py-20">
      <div aria-hidden="true" className="bg-architectural absolute inset-0 -z-10 opacity-60" />
      <div className="container-site grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
        {destinations.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col bg-navy p-8 transition-colors duration-300 hover:bg-navy-light md:p-12"
          >
            <span className="text-[12px] font-semibold uppercase tracking-eyebrow text-gold-light">{item.eyebrow}</span>
            <span className="mt-5 font-heading text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-white">
              {item.title}
            </span>
            <span className="mt-4 max-w-md text-[15.5px] leading-relaxed text-white/70">{item.text}</span>
            <ArrowRight
              size={20}
              aria-hidden="true"
              className="mt-8 text-gold-light transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
