/**
 * Shared editorial content used across pages.
 *
 * Written to be informational and to describe how the practice works, not
 * to promote it. Review against the Bar Council of India Rules before
 * publication.
 */

export type ContentIconKey =
  | "shield-check"
  | "message-square"
  | "file-search"
  | "lock"
  | "scale"
  | "compass"
  | "book-open"
  | "clock";

export interface Principle {
  icon: ContentIconKey;
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

/** General engagement process, shown on the practice-area detail pages. */
export const engagementProcess: ProcessStep[] = [
  {
    title: "Initial Enquiry",
    description:
      "Contact the office by phone or email to describe the nature of the matter and arrange a meeting.",
  },
  {
    title: "Consultation",
    description:
      "A meeting to understand the facts, review the relevant documents and identify the legal issues involved.",
  },
  {
    title: "Assessment & Advice",
    description:
      "An explanation of the legal position, the available options and the procedure, along with the scope of work and fees.",
  },
  {
    title: "Representation",
    description:
      "Once engaged, the matter proceeds with drafting, filing and representation, with regular updates throughout.",
  },
];

/** Professional values, shown on the About page. */
export const professionalValues: Principle[] = [
  {
    icon: "shield-check",
    title: "Integrity",
    description:
      "Honest advice, including when the legal position is not in the client's favour.",
  },
  {
    icon: "book-open",
    title: "Diligence",
    description:
      "Thorough research and preparation in every matter, regardless of its size.",
  },
  {
    icon: "lock",
    title: "Discretion",
    description:
      "Respect for the privacy of clients and the confidentiality of their affairs.",
  },
  {
    icon: "compass",
    title: "Independence",
    description:
      "Professional judgement exercised independently and in the client's lawful interest.",
  },
  {
    icon: "clock",
    title: "Responsiveness",
    description:
      "Prompt acknowledgement of communications and timely attention to deadlines.",
  },
  {
    icon: "scale",
    title: "Respect for the Court",
    description:
      "Conduct befitting an officer of the court, with fairness towards all parties.",
  },
];
