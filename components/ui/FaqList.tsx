import { Plus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqListProps {
  items: FaqItem[];
}

/** Accessible FAQ accordion built on native <details>, so it works without JavaScript. */
export default function FaqList({ items }: FaqListProps) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-left transition-colors hover:text-gold-deep">
            <h3 className="font-heading text-[1.25rem] leading-snug text-navy group-hover:text-inherit">
              {item.question}
            </h3>
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-gold-deep transition-transform duration-300 ease-refined group-open:rotate-45">
              <Plus size={15} aria-hidden="true" />
            </span>
          </summary>
          <p className="max-w-prose pb-7 pr-12 text-[16px] leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
