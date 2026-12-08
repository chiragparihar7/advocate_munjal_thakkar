import Icon, { type IconKey } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface FeatureCardProps {
  icon: IconKey;
  title: string;
  description: string;
  tone?: "dark" | "light";
  className?: string;
}

/** Icon, title and short description, for principles and values. */
export default function FeatureCard({
  icon,
  title,
  description,
  tone = "dark",
  className,
}: FeatureCardProps) {
  const light = tone === "light";

  return (
    <div className={cn("border-t pt-7", light ? "border-white/15" : "border-line", className)}>
      <Icon name={icon} size={26} className={light ? "text-gold-light" : "text-gold-deep"} />
      <h3 className={cn("mt-5 font-heading text-[1.4rem] leading-snug", light ? "text-white" : "text-navy")}>
        {title}
      </h3>
      <p className={cn("mt-3 text-[15px] leading-relaxed", light ? "text-white/70" : "text-muted")}>
        {description}
      </p>
    </div>
  );
}
