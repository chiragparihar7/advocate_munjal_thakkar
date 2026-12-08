/**
 * Homepage editorial content.
 *
 * Informational wording only: no results, credentials, statistics or
 * testimonials. Practice-area content is NOT duplicated here; it is read
 * from data/practice-areas.ts. Review against the Bar Council of India
 * Rules before publication.
 */

import type { ContentIconKey } from "@/data/content";

export interface ImageAsset {
  /** Local path inside /public, e.g. "/images/office-interior.jpg". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HomeValue {
  icon: ContentIconKey;
  title: string;
  description: string;
}

export interface HomeStep {
  title: string;
  description: string;
}

export interface OverviewTopic {
  title: string;
  body: string;
}

/** Reference to an existing FAQ in data/practice-areas.ts. */
export interface FaqReference {
  slug: string;
  question: string;
}

export const homeImages: {
  /**
   * Optional photograph for the introduction section (e.g. the office
   * interior or library). `null` shows the architectural illustration.
   * The hero uses `site.advocate.portrait`.
   */
  introduction: ImageAsset | null;
} = {
  introduction: null,
};

export const homeHero = {
  label: "Advocate",
  headingLead: "Thoughtful Legal Guidance.",
  headingAccent: "A Principled Approach.",
  text: "Legal matters require careful consideration, clear communication and a considered understanding of the issues involved.",
  note: "Consultations by prior appointment",
};

export const homeIntroduction = {
  eyebrow: "About the Advocate",
  heading: "Counsel grounded in preparation, candour and respect for the law",
  lead: "A legal matter is often one of the most consequential events in a person's life or a business's affairs. It deserves unhurried attention and an honest assessment.",
  paragraphs: [
    "The practice of Advocate Munjal Thakkar is built on a simple philosophy: understand the matter fully before advising on it. That means listening carefully, reading the documents closely and explaining the law and its procedure in terms that clients can act upon.",
    "Where a dispute can be resolved through negotiation or mediation, that path is discussed openly. Where proceedings are necessary, they are prepared with diligence and conducted with the courtesy owed to the court and to the other side.",
  ],
  philosophy: "Understand first. Advise with candour. Act with care.",
};

export const homeApproach = {
  eyebrow: "Professional Approach",
  heading: "A measured process, from first conversation to assistance",
  steps: [
    {
      title: "Understanding the Matter",
      description:
        "An initial discussion to understand what has happened, the people involved and what the client hopes to achieve.",
    },
    {
      title: "Reviewing Relevant Information",
      description:
        "A careful reading of agreements, notices, correspondence and records, to identify the legal issues that arise.",
    },
    {
      title: "Explaining Legal Options",
      description:
        "A clear explanation of the applicable law, the available courses of action, the procedure and the likely timelines.",
    },
    {
      title: "Professional Assistance",
      description:
        "Once the scope of work is agreed, drafting, filing and representation proceed with regular updates throughout.",
    },
  ] satisfies HomeStep[],
};

export const homeValues = {
  eyebrow: "Professional Values",
  heading: "The standards behind every engagement",
  values: [
    {
      icon: "shield-check",
      title: "Integrity",
      description:
        "Honest advice about the strengths and the limitations of a client's position, even when the answer is not the one hoped for.",
    },
    {
      icon: "lock",
      title: "Confidentiality",
      description:
        "Information entrusted by clients is held in confidence, in keeping with an advocate's professional obligations.",
    },
    {
      icon: "book-open",
      title: "Diligence",
      description:
        "Thorough research and preparation, with attention to deadlines, documents and procedural detail.",
    },
    {
      icon: "message-square",
      title: "Clarity",
      description:
        "Legal concepts and procedure explained in plain language, so that clients can make informed decisions.",
    },
  ] satisfies HomeValue[],
};

export const homeOverview = {
  eyebrow: "Why the Approach Matters",
  heading: "Good legal outcomes begin with good understanding",
  quote:
    "The law applies to facts. Getting the facts right, and explaining what the law makes of them, is where sound advice begins.",
  topics: [
    {
      title: "Clear communication",
      body: "Clients who understand their position can take better decisions. Advice is explained without unnecessary jargon, and questions are welcomed at every stage.",
    },
    {
      title: "Individual circumstances",
      body: "No two matters are alike. The relationships, documents and objectives involved shape which legal options are appropriate in a particular case.",
    },
    {
      title: "Careful document review",
      body: "Agreements, notices and records often determine the legal position. Reading them closely helps to identify issues of limitation, jurisdiction and evidence early.",
    },
    {
      title: "Explaining legal procedure",
      body: "Courts and tribunals follow defined procedures. Knowing the stages, the time involved and what is required of the client reduces uncertainty.",
    },
  ] satisfies OverviewTopic[],
};

export const homeFaq = {
  eyebrow: "Common Questions",
  heading: "Frequently asked questions",
  description:
    "General information drawn from the practice-area pages. The answer in any particular case depends on its facts.",
  /** Questions are resolved from data/practice-areas.ts, never duplicated. */
  references: [
    { slug: "civil-litigation", question: "Which documents should I bring to a first meeting?" },
    { slug: "civil-litigation", question: "Can a civil dispute be settled without a full trial?" },
    { slug: "family-law", question: "Are family court proceedings confidential?" },
    { slug: "legal-documentation", question: "Can you review a document drafted by someone else?" },
  ] satisfies FaqReference[],
};

export const homeContact = {
  eyebrow: "Contact the Office",
  heading: "Discuss your legal matter in confidence",
  text: "To arrange a consultation, please contact the office by telephone or email. Meetings are by prior appointment. Please share only a brief outline of your matter until an engagement is confirmed.",
};
