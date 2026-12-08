import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/** Eyebrow, heading and optional description, used to open each section. */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  const light = tone === "light";

  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow", light && "eyebrow-light", align === "center" && "justify-center")}>
          {eyebrow}
        </p>
      ) : null}
      <Heading id={id} className={cn("heading-section mt-5", light ? "text-white" : "text-navy")}>
        {title}
      </Heading>
      {description ? (
        <p className={cn("mt-5 text-[17px] leading-relaxed", light ? "text-white/70" : "text-muted")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
