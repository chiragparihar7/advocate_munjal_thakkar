import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionBackground = "white" | "ivory" | "sand" | "navy";

const backgrounds: Record<SectionBackground, string> = {
  white: "bg-white",
  ivory: "bg-ivory",
  sand: "bg-sand",
  navy: "bg-navy text-white",
};

interface SectionProps {
  id?: string;
  background?: SectionBackground;
  /** id of the heading that labels this section. */
  labelledBy?: string;
  spacing?: "default" | "compact";
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/** Page section with a consistent background, vertical rhythm and container. */
export default function Section({
  id,
  background = "white",
  labelledBy,
  spacing = "default",
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        backgrounds[background],
        spacing === "default" ? "section-padding" : "py-14 md:py-20",
        className,
      )}
    >
      <div className={cn("container-site", containerClassName)}>{children}</div>
    </section>
  );
}
