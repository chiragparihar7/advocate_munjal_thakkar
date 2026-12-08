import { isPlaceholder, site } from "@/data/site";
import { cn } from "@/lib/cn";

interface PlaceholderTextProps {
  value: string;
  className?: string;
}

/**
 * Renders a content value. Unedited [placeholders] get a subtle highlight
 * while review notes are enabled, so they are easy to find and replace.
 */
export default function PlaceholderText({ value, className }: PlaceholderTextProps) {
  const pending = site.showReviewNotes && isPlaceholder(value);

  return (
    <span
      className={cn(pending && "rounded-[2px] bg-gold/10 px-1 text-gold-deep", className)}
      title={pending ? "Placeholder: replace with verified information" : undefined}
    >
      {value}
    </span>
  );
}
