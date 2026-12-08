import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

interface ReviewNoteProps {
  children: ReactNode;
  className?: string;
}

/**
 * Editorial note marking content that must be verified before publication.
 * Hidden automatically when `site.showReviewNotes` is false.
 */
export default function ReviewNote({ children, className }: ReviewNoteProps) {
  if (!site.showReviewNotes) return null;

  return (
    <aside
      aria-label="Content review note"
      className={cn(
        "flex gap-3 rounded-[2px] border border-dashed border-gold/60 bg-gold/[0.06] px-4 py-3 text-[13px] leading-relaxed text-ink/80",
        className,
      )}
    >
      <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-deep" />
      <p>
        <span className="font-semibold text-gold-deep">For review before publication: </span>
        {children}
      </p>
    </aside>
  );
}
