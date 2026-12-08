import ReviewNote from "@/components/ui/ReviewNote";
import Section from "@/components/ui/Section";

/** Introductory note explaining the scope of the practice areas. */
export default function PracticeIntroduction() {
  return (
    <Section spacing="compact" labelledBy="practice-intro-heading">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
        <h2 id="practice-intro-heading" className="font-heading text-[1.9rem] leading-snug text-navy lg:col-span-5">
          Each matter is approached on its own facts, within the framework of the applicable law.
        </h2>
        <div className="space-y-5 text-[16.5px] leading-[1.85] text-muted lg:col-span-7">
          <p>
            The areas below describe the kinds of matters in which legal assistance is provided. They
            are intended as general information about the practice, and do not describe the outcome of
            any matter.
          </p>
          <p>
            Whether and how a particular matter can be taken up depends on its facts, the forum
            involved and professional considerations, which are discussed during an initial
            consultation.
          </p>
          <ReviewNote>
            These practice areas are editable samples. Confirm that each one reflects the actual
            practice, and have the legal references reviewed, before publication.
          </ReviewNote>
        </div>
      </div>
    </Section>
  );
}
