/**
 * Site-wide content and configuration.
 *
 * Every value in [square brackets] is a PLACEHOLDER and must be replaced with
 * verified information before publication. Do not add qualifications, years
 * of experience, results, awards or testimonials that are not verified and
 * permitted under the Bar Council of India Rules (Part VI, Chapter II).
 */

export interface NavItem {
  label: string;
  href: string;
  /** Renders a dropdown menu for this item in the main navigation. */
  menu?: "practice-areas";
}

export interface OfficeHoursEntry {
  days: string;
  hours: string;
}

export interface ContactDetails {
  address: string[];
  phone: string;
  /** Used for tel: links. Leave empty until a verified number is available. */
  phoneHref: string;
  email: string;
  /** Google Maps (or similar) embed URL. `null` shows a styled placeholder. */
  mapEmbedUrl: string | null;
  /** Link to open the office location in a maps app. */
  mapLink: string | null;
}

export interface QualificationEntry {
  title: string;
  institution: string;
  year: string;
}

export interface ExperienceEntry {
  period: string;
  role: string;
  description: string;
}

export interface AdvocateProfile {
  /** Full name as enrolled with the State Bar Council. */
  fullName: string;
  designation: string;
  enrolment: string;
  courts: string;
  languages: string;
  /** Local image in /public, e.g. "/images/advocate-portrait.jpg". */
  portrait: { src: string; alt: string; width: number; height: number } | null;
  biography: string[];
  qualifications: QualificationEntry[];
  experience: ExperienceEntry[];
}

export interface SiteConfig {
  name: string;
  shortName: string;
  title: string;
  description: string;
  /**
   * Canonical production URL without a trailing slash, e.g.
   * "https://www.example-domain.in". Leave `null` until the real domain is
   * confirmed: absolute URLs (canonical links, sitemap, structured data)
   * are omitted rather than generated with a placeholder domain.
   */
  url: string | null;
  locale: string;
  /**
   * While `true`, pages show notes marking content that must be verified
   * before publication. Set to `false` once every placeholder is replaced.
   */
  showReviewNotes: boolean;
  navigation: NavItem[];
  /** Policy pages linked from the footer. */
  legalLinks: NavItem[];
  contact: ContactDetails;
  officeHours: OfficeHoursEntry[];
  officeHoursNote: string;
  advocate: AdvocateProfile;
  disclaimer: {
    title: string;
    paragraphs: string[];
  };
}

/** True when a value is still an unedited [placeholder]. */
export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim());
}

export const site: SiteConfig = {
  name: "Advocate Munjal Thakkar",
  shortName: "Munjal Thakkar",
  title: "Advocate Munjal Thakkar | Advocate & Legal Consultant",
  description:
    "Information about the legal practice of Advocate Munjal Thakkar, including areas of practice, professional background and office contact details.",
  url: null, // FOR REVIEW: set the confirmed production domain before launch
  locale: "en_IN",
  showReviewNotes: true,

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Practice Areas", href: "/practice-areas", menu: "practice-areas" },
    { label: "Legal Articles", href: "/articles" },
    { label: "Contact", href: "/contact" },
  ],

  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],

  contact: {
    address: ["[Office Address]", "[City, State, PIN Code]"],
    phone: "[Phone Number]",
    phoneHref: "",
    email: "[Email Address]",
    mapEmbedUrl: null,
    mapLink: null,
  },

  officeHours: [
    { days: "Monday – Friday", hours: "[10:00 AM – 6:00 PM]" },
    { days: "Saturday", hours: "[10:00 AM – 2:00 PM]" },
    { days: "Sunday & Court Holidays", hours: "Closed" },
  ],
  officeHoursNote:
    "Meetings are by prior appointment. Availability may vary on court working days.",

  advocate: {
    fullName: "[Advocate Name]",
    designation: "Advocate",
    enrolment: "[Bar Council Registration Number]",
    courts: "[Courts and Tribunals of Practice]",
    languages: "[Languages, e.g. English, Hindi, Gujarati]",
    portrait: null,
    biography: [
      "[Professional Biography — Paragraph 1. Introduce the advocate, the city of practice and the general nature of the practice. Keep the description factual.]",
      "[Professional Biography — Paragraph 2. Describe the areas of law the advocate regularly handles and the forums where they appear. Avoid terms such as “expert”, “specialist” or “best”, and avoid any reference to results.]",
      "[Professional Biography — Paragraph 3. Optional: memberships of Bar associations, publications or academic engagements, where verified.]",
    ],
    qualifications: [
      {
        title: "[Educational Qualifications — e.g. LL.B.]",
        institution: "[University / Institution]",
        year: "[Year]",
      },
      {
        title: "[Additional Qualification, if any]",
        institution: "[University / Institution]",
        year: "[Year]",
      },
      {
        title: "Enrolment as an Advocate",
        institution: "[State Bar Council]",
        year: "[Year]",
      },
    ],
    experience: [
      {
        period: "[Year] – Present",
        role: "[Independent Practice / Chambers]",
        description:
          "[Professional Experience — describe the nature of the practice factually, without claims about outcomes or comparisons with others.]",
      },
      {
        period: "[Year] – [Year]",
        role: "[Previous Association, if any]",
        description:
          "[Professional Experience — e.g. associated with the chambers of a senior advocate. Name only with permission.]",
      },
    ],
  },

  disclaimer: {
    title: "Disclaimer",
    paragraphs: [
      "The Bar Council of India does not permit advocates to solicit work or advertise. By accessing this website, you acknowledge that you are seeking information about the advocate on your own initiative, and that there has been no advertisement, solicitation, invitation or inducement of any sort.",
      "The content of this website is for general information only and does not constitute legal advice. Using this website or contacting the office through it does not create an advocate–client relationship. You should not act on any information on this website without seeking specific legal advice.",
    ],
  },
};
