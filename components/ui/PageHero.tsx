import type { ReactNode } from "react";
import Breadcrumb, { type BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { cn } from "@/lib/cn";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: BreadcrumbItem[];
  /** Optional content shown below the description (e.g. buttons). */
  children?: ReactNode;
  /** Optional content shown in the right column on large screens. */
  aside?: ReactNode;
  className?: string;
}

/** Navy page header used at the top of every inner page. */
export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
  aside,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-navy text-white", className)}>
      <div aria-hidden="true" className="bg-architectural absolute inset-0 -z-10 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 -z-10 hidden w-[38%] bg-gradient-to-l from-navy-light/60 to-transparent lg:block"
      />

      <div className="container-site pb-16 pt-12 md:pb-24 md:pt-16">
        {breadcrumb ? <Breadcrumb items={breadcrumb} className="mb-12 md:mb-16" /> : null}

        <div className={cn("grid gap-12", Boolean(aside) && "lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end")}>
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-light">{eyebrow}</p>
            <h1 className="mt-6 font-heading text-[clamp(2.4rem,4.8vw,4rem)] font-medium leading-[1.08] tracking-[-0.025em] text-white">
              {title}
            </h1>
            {description ? (
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/75 md:text-lg">
                {description}
              </p>
            ) : null}
            {children ? <div className="mt-9">{children}</div> : null}
          </div>
          {aside ? <div>{aside}</div> : null}
        </div>
      </div>

      <div aria-hidden="true" className="h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0" />
    </section>
  );
}
