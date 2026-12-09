import { Scale } from "lucide-react";

export const LEGAL_NOTICE_ID = "important-legal-information";

interface LegalInformationNoticeProps {
  legalReferences?: string[];
}

/** "Important Legal Information" disclaimer shown at the end of every article. */
export default function LegalInformationNotice({ legalReferences }: LegalInformationNoticeProps) {
  return (
    <section aria-labelledby={LEGAL_NOTICE_ID} className="border border-navy/15 bg-ivory p-7 md:p-9">
      <div className="flex items-center gap-3">
        <Scale size={20} strokeWidth={1.5} aria-hidden="true" className="text-gold-deep" />
        <h2
          id={LEGAL_NOTICE_ID}
          className="text-[13px] font-semibold uppercase tracking-[0.16em] text-navy"
        >
          Important legal information
        </h2>
      </div>
      <p className="mt-4 text-[15.5px] leading-[1.8] text-ink/85">
        This article provides general information about Indian law for educational purposes only. It is not
        legal advice and should not be relied upon as a substitute for advice on your specific circumstances.
        Laws, rules and their interpretation change over time, and the position in a particular case depends on
        its facts. Reading this article or contacting the office does not create an advocate–client
        relationship.
      </p>
      {legalReferences && legalReferences.length > 0 ? (
        <div className="mt-6 border-t border-navy/10 pt-5">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
            Legislation referred to
          </h3>
          <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-[14.5px] text-ink/80 sm:grid-cols-2">
            {legalReferences.map((reference) => (
              <li key={reference} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rotate-45 bg-gold" />
                {reference}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
