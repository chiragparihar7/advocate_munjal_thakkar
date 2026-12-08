import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { initials } from "@/lib/initials";

interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
}

/** Typographic monogram logo linking to the home page. */
export default function Logo({ tone = "dark", className }: LogoProps) {
  const light = tone === "light";

  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={cn("group inline-flex items-center gap-3.5", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-11 w-11 items-center justify-center border font-heading text-[17px] tracking-[0.04em] transition-colors duration-300",
          light
            ? "border-gold-light/60 text-gold-light"
            : "border-gold/70 text-navy group-hover:bg-navy group-hover:text-gold-light",
        )}
      >
        {initials(site.shortName)}
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-heading text-[19px] tracking-[-0.01em]", light ? "text-white" : "text-navy")}>
          {site.shortName}
        </span>
        <span
          className={cn(
            "mt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.28em]",
            light ? "text-white/60" : "text-gold-deep",
          )}
        >
          Advocate
        </span>
      </span>
    </Link>
  );
}
