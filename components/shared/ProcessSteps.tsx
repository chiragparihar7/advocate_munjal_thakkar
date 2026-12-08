import type { ProcessStep } from "@/data/content";
import { cn } from "@/lib/cn";

interface ProcessStepsProps {
  steps: ProcessStep[];
  tone?: "dark" | "light";
  className?: string;
}

/** Numbered, horizontally connected process steps. */
export default function ProcessSteps({ steps, tone = "dark", className }: ProcessStepsProps) {
  const light = tone === "light";

  return (
    <ol className={cn("grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <div className="flex items-center gap-4">
            <span
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border font-heading text-lg",
                light ? "border-gold-light/60 text-gold-light" : "border-gold/60 text-gold-deep",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn("hidden h-px flex-1 lg:block", light ? "bg-white/15" : "bg-line")}
              />
            ) : null}
          </div>
          <h3 className={cn("mt-6 font-heading text-[1.4rem] leading-snug", light ? "text-white" : "text-navy")}>
            {step.title}
          </h3>
          <p className={cn("mt-3 text-[15px] leading-relaxed", light ? "text-white/70" : "text-muted")}>
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
