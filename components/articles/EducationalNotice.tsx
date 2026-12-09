import { BookOpen } from "lucide-react";

/** Notice explaining the educational nature of the articles. */
export default function EducationalNotice() {
  return (
    <section aria-labelledby="educational-notice-heading" className="bg-white pb-16 md:pb-24">
      <div className="container-site">
        <div className="grid gap-6 border border-line bg-ivory p-8 md:grid-cols-[auto_1fr] md:gap-8 md:p-10">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold-deep">
            <BookOpen size={20} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div>
            <h2 id="educational-notice-heading" className="font-heading text-[1.5rem] text-navy">
              Educational information only
            </h2>
            <p className="mt-3 max-w-3xl text-[15.5px] leading-[1.8] text-muted">
              These articles explain general legal principles and procedures in India. They are not legal advice,
              may not reflect the most recent changes in law, and do not create an advocate–client relationship.
              The law applicable to a particular situation depends on its facts, so please seek advice specific
              to your circumstances before acting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
