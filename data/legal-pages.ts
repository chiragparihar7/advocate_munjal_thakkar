/**
 * Policy pages (Privacy Policy, Terms and Conditions, Disclaimer).
 *
 * DRAFTS FOR REVIEW: these describe how this website currently works
 * (static pages, no analytics, no server-side form handling). Have them
 * reviewed and update them whenever the website changes, for example if
 * analytics, a map embed or a form backend is added.
 */

import type { ContentSection } from "@/data/rich-content";
import { site } from "@/data/site";

export type LegalPageKey = "privacy-policy" | "terms" | "disclaimer";

export interface LegalPage {
  key: LegalPageKey;
  path: string;
  title: string;
  metaDescription: string;
  summary: string;
  /** ISO date of the last substantive update. Set only when finalised. */
  lastUpdated?: string;
  sections: ContentSection[];
}

const officeEmail = site.contact.email;

export const legalPages: Record<LegalPageKey, LegalPage> = {
  "privacy-policy": {
    key: "privacy-policy",
    path: "/privacy-policy",
    title: "Privacy Policy",
    metaDescription: `How the website of ${site.name} handles information, including enquiries, browser storage and server logs.`,
    summary:
      "This policy explains what information this website handles, why, and the choices available to you.",
    sections: [
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: `This website provides information about the legal practice of ${site.name}. It is a static informational website: it does not offer user accounts, does not process payments and does not store enquiry forms on a server.`,
          },
        ],
      },
      {
        id: "information-you-provide",
        heading: "Information you provide",
        blocks: [
          {
            type: "paragraph",
            text: "The enquiry form on the Contact page does not send information to this website's server. When an office email address is configured, submitting the form opens your own email application with your message prefilled, and nothing is sent until you choose to send that email. Information you send by email or share by telephone is received by the office directly.",
          },
          {
            type: "paragraph",
            text: "Please share only a brief, general outline of your matter in an initial enquiry and avoid sending confidential or sensitive information until an engagement has been confirmed.",
          },
        ],
      },
      {
        id: "how-information-is-used",
        heading: "How enquiry information is used",
        blocks: [
          {
            type: "list",
            style: "bulleted",
            items: [
              "To respond to your enquiry and arrange a consultation",
              "To assess whether the office is able to assist, including checking for conflicts of interest",
              "To comply with professional and legal obligations",
            ],
          },
          {
            type: "paragraph",
            text: "Information shared with an advocate in a professional capacity is treated as confidential in keeping with professional obligations. It is not sold or shared for marketing purposes.",
          },
        ],
      },
      {
        id: "browser-storage-and-cookies",
        heading: "Browser storage and cookies",
        blocks: [
          {
            type: "paragraph",
            text: "This website does not use advertising or analytics cookies. When you accept the disclaimer shown on your first visit, a small value is stored in your browser's session storage so that the disclaimer is not shown again during the same browsing session. It is not sent to any server and is cleared when the browser session ends.",
          },
          {
            type: "paragraph",
            text: "Fonts used on this website are served from the website itself, so loading the pages does not involve requests to third-party font services.",
          },
        ],
      },
      {
        id: "server-logs",
        heading: "Hosting and server logs",
        blocks: [
          {
            type: "paragraph",
            text: "Like most websites, the hosting provider may automatically record technical information such as IP addresses, browser type and the pages requested, for security and operational purposes. [Hosting provider name and log-retention period to be confirmed.]",
          },
        ],
      },
      {
        id: "your-choices",
        heading: "Your choices and rights",
        blocks: [
          {
            type: "paragraph",
            text: `You may ask the office about personal information you have shared, or request its correction or deletion, subject to professional and legal record-keeping obligations. Requests may be sent to ${officeEmail}. Your rights are governed by applicable Indian law, including the Digital Personal Data Protection Act, 2023 to the extent its provisions apply.`,
          },
        ],
      },
      {
        id: "changes",
        heading: "Changes to this policy",
        blocks: [
          {
            type: "paragraph",
            text: "This policy may be updated if the website changes, for example if analytics or third-party services are introduced. The current version will always be available on this page.",
          },
        ],
      },
    ],
  },

  terms: {
    key: "terms",
    path: "/terms",
    title: "Terms and Conditions",
    metaDescription: `Terms governing the use of the website of ${site.name}.`,
    summary: "By using this website, you agree to the following terms.",
    sections: [
      {
        id: "purpose-of-website",
        heading: "Purpose of this website",
        blocks: [
          {
            type: "paragraph",
            text: "This website provides general information about the advocate and the areas of legal practice, together with educational articles. It is provided in accordance with the rules of the Bar Council of India, which do not permit advocates to solicit work or advertise.",
          },
        ],
      },
      {
        id: "no-legal-advice",
        heading: "No legal advice",
        blocks: [
          {
            type: "paragraph",
            text: "Nothing on this website constitutes legal advice. Information is general in nature and may not reflect the current law or apply to your circumstances. You should obtain specific advice before acting on any matter.",
          },
        ],
      },
      {
        id: "no-advocate-client-relationship",
        heading: "No advocate–client relationship",
        blocks: [
          {
            type: "paragraph",
            text: "Using this website, sending an enquiry or contacting the office does not create an advocate–client relationship. Such a relationship arises only when the advocate agrees to act in a matter and the terms of the engagement are confirmed.",
          },
        ],
      },
      {
        id: "accuracy",
        heading: "Accuracy of information",
        blocks: [
          {
            type: "paragraph",
            text: "Reasonable care is taken in preparing the content of this website, but no warranty is given that it is complete, accurate or current. Laws and procedures change, and articles may describe the position as at the time they were written.",
          },
        ],
      },
      {
        id: "intellectual-property",
        heading: "Intellectual property",
        blocks: [
          {
            type: "paragraph",
            text: "The text, design and illustrations on this website are protected by copyright. You may view and print pages for personal, non-commercial reference. Reproduction for any other purpose requires prior written permission.",
          },
        ],
      },
      {
        id: "external-links",
        heading: "External links",
        blocks: [
          {
            type: "paragraph",
            text: "Where this website links to external websites, such as government portals, those links are provided for convenience. The office is not responsible for the content or availability of external websites.",
          },
        ],
      },
      {
        id: "limitation-of-liability",
        heading: "Limitation of liability",
        blocks: [
          {
            type: "paragraph",
            text: "To the extent permitted by law, no liability is accepted for any loss arising from reliance on the information on this website or from the use of, or inability to use, the website.",
          },
        ],
      },
      {
        id: "governing-law",
        heading: "Governing law",
        blocks: [
          {
            type: "paragraph",
            text: "These terms are governed by the laws of India. [Courts having jurisdiction to be confirmed, e.g. the courts at the city of the office.]",
          },
        ],
      },
    ],
  },

  disclaimer: {
    key: "disclaimer",
    path: "/disclaimer",
    title: "Disclaimer",
    metaDescription: `Professional conduct disclaimer for the website of ${site.name}, in accordance with the Bar Council of India Rules.`,
    summary: "Please read this disclaimer before using this website.",
    sections: [
      {
        id: "bar-council-of-india-rules",
        heading: "Bar Council of India rules",
        blocks: site.disclaimer.paragraphs.map((text) => ({ type: "paragraph" as const, text })),
      },
      {
        id: "information-only",
        heading: "Information only",
        blocks: [
          {
            type: "paragraph",
            text: "The descriptions of practice areas and the legal articles on this website are provided for general information and education. They do not describe the outcome of any matter and are not a promise or guarantee of any result.",
          },
          {
            type: "paragraph",
            text: "Sample articles marked as drafts have not yet been reviewed by the advocate and should not be relied upon.",
          },
        ],
      },
      {
        id: "confidentiality",
        heading: "Confidentiality of enquiries",
        blocks: [
          {
            type: "paragraph",
            text: "Until an engagement is confirmed, please do not send confidential or sensitive information through email or this website. Initial enquiries should contain only a brief outline of the matter.",
          },
        ],
      },
    ],
  },
};
