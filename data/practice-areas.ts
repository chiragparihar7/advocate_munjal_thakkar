/**
 * Practice area content.
 *
 * SAMPLE CONTENT: these practice areas and descriptions are editable
 * placeholders written as general legal information. Confirm each area
 * reflects the advocate's actual practice, and have the legal references
 * reviewed, before publication. Do not add case results, success rates or
 * any claim of specialisation.
 */

export type PracticeIconKey =
  | "scale"
  | "gavel"
  | "users"
  | "home"
  | "briefcase"
  | "shield"
  | "receipt"
  | "handshake"
  | "file-text";

export type PracticeCategoryId =
  | "litigation"
  | "family-personal"
  | "property-business"
  | "advisory";

export interface PracticeCategory {
  id: PracticeCategoryId;
  title: string;
  description: string;
}

export interface PracticeService {
  title: string;
  description: string;
}

export interface PracticeFaq {
  question: string;
  answer: string;
}

export interface PracticeArea {
  slug: string;
  title: string;
  category: PracticeCategoryId;
  icon: PracticeIconKey;
  /** One or two sentences, used on cards and in meta descriptions. */
  summary: string;
  /** Overview paragraphs on the detail page. */
  overview: string[];
  /** Relevant statutes or forums, listed for general reference only. */
  keyLegislation: string[];
  services: PracticeService[];
  faqs: PracticeFaq[];
  relatedSlugs: string[];
}

export const practiceCategories: PracticeCategory[] = [
  {
    id: "litigation",
    title: "Litigation & Dispute Resolution",
    description:
      "Representation and advice in civil, criminal and commercial disputes before courts, tribunals and alternative forums.",
  },
  {
    id: "family-personal",
    title: "Family & Personal Matters",
    description:
      "Matters concerning marriage, family relationships, consumer grievances and personal rights.",
  },
  {
    id: "property-business",
    title: "Property & Business",
    description:
      "Legal assistance relating to immovable property, commercial arrangements and business entities.",
  },
  {
    id: "advisory",
    title: "Advisory & Documentation",
    description:
      "Drafting, review and advice on legal documents, notices and agreements.",
  },
];

export const practiceAreas: PracticeArea[] = [
  {
    slug: "civil-litigation",
    title: "Civil Litigation",
    category: "litigation",
    icon: "scale",
    summary:
      "Civil suits, injunctions, recovery proceedings and appeals before civil courts, conducted with careful preparation and procedural discipline.",
    overview: [
      "Civil disputes arise from contracts, property, money claims, rights of easement, partnership affairs and many other relationships. Such proceedings are governed principally by the Code of Civil Procedure, 1908, along with the substantive law that applies to the particular dispute.",
      "Assistance in civil matters typically begins with a review of the documents and facts, an assessment of limitation and jurisdiction, and a discussion of the available remedies — which may include negotiated settlement or mediation as well as litigation.",
    ],
    keyLegislation: [
      "Code of Civil Procedure, 1908",
      "Specific Relief Act, 1963",
      "Limitation Act, 1963",
      "Indian Contract Act, 1872",
    ],
    services: [
      {
        title: "Suits and Plaints",
        description:
          "Drafting and filing of civil suits for recovery, declaration, partition, specific performance and related reliefs.",
      },
      {
        title: "Injunctions and Interim Relief",
        description:
          "Applications for temporary injunctions, appointment of receivers and other interim measures.",
      },
      {
        title: "Written Statements and Defence",
        description:
          "Preparation of written statements, counter-claims and replies on behalf of defendants.",
      },
      {
        title: "Execution Proceedings",
        description:
          "Proceedings for the execution of decrees and orders passed by civil courts.",
      },
      {
        title: "Appeals and Revisions",
        description:
          "First appeals, second appeals and revision applications against civil court decisions.",
      },
      {
        title: "Pre-Litigation Advice",
        description:
          "Assessment of claims, limitation and jurisdiction, and issuance of legal notices before proceedings are filed.",
      },
    ],
    faqs: [
      {
        question: "Is there a time limit for filing a civil suit?",
        answer:
          "Yes. The Limitation Act, 1963 prescribes time limits for different kinds of suits and applications. The applicable period depends on the nature of the claim, so it is advisable to seek advice early.",
      },
      {
        question: "Which documents should I bring to a first meeting?",
        answer:
          "Bring any agreements, correspondence, notices, receipts, title documents or court papers related to the dispute, along with a short chronology of events.",
      },
      {
        question: "Can a civil dispute be settled without a full trial?",
        answer:
          "Many civil disputes can be resolved through negotiation, mediation or Lok Adalat. Courts may also refer suitable matters to alternative dispute resolution under Section 89 of the Code of Civil Procedure.",
      },
    ],
    relatedSlugs: ["property-real-estate", "arbitration-mediation", "legal-documentation"],
  },
  {
    slug: "criminal-law",
    title: "Criminal Law",
    category: "litigation",
    icon: "gavel",
    summary:
      "Advice and representation in criminal proceedings, including bail, trials, quashing petitions and appeals.",
    overview: [
      "Criminal proceedings in India are now governed by the Bharatiya Nyaya Sanhita, 2023, the Bharatiya Nagarik Suraksha Sanhita, 2023 and the Bharatiya Sakshya Adhiniyam, 2023, which replaced the Indian Penal Code, the Code of Criminal Procedure and the Indian Evidence Act with effect from 1 July 2024. Earlier provisions may continue to apply to matters that arose before that date.",
      "Assistance in criminal matters may involve advising at the stage of investigation, applying for anticipatory or regular bail, representing a party during trial, or approaching a higher court for appropriate relief.",
    ],
    keyLegislation: [
      "Bharatiya Nyaya Sanhita, 2023",
      "Bharatiya Nagarik Suraksha Sanhita, 2023",
      "Bharatiya Sakshya Adhiniyam, 2023",
      "Special and local criminal statutes, as applicable",
    ],
    services: [
      {
        title: "Bail Applications",
        description:
          "Applications for anticipatory bail and regular bail before the appropriate court.",
      },
      {
        title: "Trial Representation",
        description:
          "Representation of the accused or the complainant during the trial of criminal cases.",
      },
      {
        title: "Quashing Petitions",
        description:
          "Petitions before the High Court seeking the quashing of FIRs or criminal proceedings, where legally appropriate.",
      },
      {
        title: "Private Complaints",
        description:
          "Drafting and filing of private complaints before the Magistrate.",
      },
      {
        title: "Appeals and Revisions",
        description:
          "Criminal appeals and revision petitions against orders and judgments.",
      },
      {
        title: "Advice During Investigation",
        description:
          "Guidance on rights and procedure in relation to notices, summons and investigation.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between anticipatory bail and regular bail?",
        answer:
          "Anticipatory bail is sought by a person who apprehends arrest in a non-bailable offence, before any arrest takes place. Regular bail is sought after a person has been arrested or taken into custody.",
      },
      {
        question: "Do the new criminal laws apply to my case?",
        answer:
          "Generally, the new laws apply to offences and proceedings from 1 July 2024, while matters that arose earlier may continue under the previous laws. The position depends on the facts of each case.",
      },
      {
        question: "Can I approach a court if the police do not register my complaint?",
        answer:
          "The law provides remedies where a complaint about a cognizable offence is not registered, including approaching senior police officers or the Magistrate. The appropriate course depends on the circumstances.",
      },
    ],
    relatedSlugs: ["negotiable-instruments", "civil-litigation", "family-law"],
  },
  {
    slug: "family-law",
    title: "Family & Matrimonial Law",
    category: "family-personal",
    icon: "users",
    summary:
      "Sensitive handling of matrimonial disputes, divorce, maintenance, child custody and related family proceedings.",
    overview: [
      "Family matters are personal and often difficult. Depending on the personal law that applies, they may be governed by statutes such as the Hindu Marriage Act, 1955, the Special Marriage Act, 1954 and the Guardians and Wards Act, 1890, and are generally heard by Family Courts.",
      "Where appropriate, the possibility of mediation and amicable settlement is discussed alongside litigation, with attention to confidentiality and to the welfare of any children involved.",
    ],
    keyLegislation: [
      "Hindu Marriage Act, 1955",
      "Special Marriage Act, 1954",
      "Guardians and Wards Act, 1890",
      "Protection of Women from Domestic Violence Act, 2005",
      "Family Courts Act, 1984",
    ],
    services: [
      {
        title: "Divorce Proceedings",
        description:
          "Proceedings for divorce by mutual consent and contested divorce under the applicable personal law.",
      },
      {
        title: "Maintenance",
        description:
          "Claims and defence in maintenance proceedings for spouses, children and parents.",
      },
      {
        title: "Child Custody and Guardianship",
        description:
          "Custody, visitation and guardianship matters, guided by the welfare of the child.",
      },
      {
        title: "Domestic Violence Matters",
        description:
          "Proceedings under the Protection of Women from Domestic Violence Act, 2005.",
      },
      {
        title: "Restitution and Judicial Separation",
        description:
          "Petitions for restitution of conjugal rights and judicial separation.",
      },
      {
        title: "Mediation and Settlement",
        description:
          "Assistance with mediation and the documentation of settlement terms.",
      },
    ],
    faqs: [
      {
        question: "How long does a divorce by mutual consent take?",
        answer:
          "The duration depends on the applicable law and the court. Under the Hindu Marriage Act, there is a statutory waiting period between the first and second motions, which courts may waive in appropriate cases.",
      },
      {
        question: "Are family court proceedings confidential?",
        answer:
          "Family courts may hold proceedings in camera, and the law places restrictions on publishing certain matrimonial proceedings. Specific concerns can be discussed in confidence.",
      },
      {
        question: "How is child custody decided?",
        answer:
          "Courts treat the welfare of the child as the paramount consideration, taking into account factors such as the child's age, education, stability and, where appropriate, the child's own preference.",
      },
    ],
    relatedSlugs: ["civil-litigation", "property-real-estate", "legal-documentation"],
  },
  {
    slug: "property-real-estate",
    title: "Property & Real Estate",
    category: "property-business",
    icon: "home",
    summary:
      "Title verification, property documentation, partition, tenancy and real-estate disputes, including matters under RERA.",
    overview: [
      "Transactions in immovable property involve significant value and require careful scrutiny of title, approvals and documentation. The relevant law includes the Transfer of Property Act, 1882, the Registration Act, 1908, applicable stamp laws and the Real Estate (Regulation and Development) Act, 2016.",
      "Assistance may relate to a proposed purchase or sale, to documentation, or to a dispute concerning possession, partition, tenancy or a developer's obligations.",
    ],
    keyLegislation: [
      "Transfer of Property Act, 1882",
      "Registration Act, 1908",
      "Real Estate (Regulation and Development) Act, 2016",
      "Applicable State stamp and rent control laws",
    ],
    services: [
      {
        title: "Title Verification",
        description:
          "Examination of title documents and records, and preparation of title reports.",
      },
      {
        title: "Sale and Lease Documentation",
        description:
          "Drafting and review of sale deeds, agreements to sell, leases and licence agreements.",
      },
      {
        title: "Partition and Succession",
        description:
          "Partition of joint property and matters relating to the succession of property.",
      },
      {
        title: "Tenancy Disputes",
        description:
          "Eviction, rent and tenancy matters under the applicable rent control law.",
      },
      {
        title: "RERA Complaints",
        description:
          "Complaints and proceedings before the Real Estate Regulatory Authority and Appellate Tribunal.",
      },
      {
        title: "Property Litigation",
        description:
          "Suits relating to possession, declaration of title and injunctions concerning property.",
      },
    ],
    faqs: [
      {
        question: "Why is title verification important before purchase?",
        answer:
          "Title verification helps identify defects, encumbrances, pending litigation or missing approvals before money changes hands. It is a prudent step in any property transaction.",
      },
      {
        question: "Which documents are needed for title verification?",
        answer:
          "Typically, the chain of title deeds, revenue and mutation records, encumbrance certificates, tax receipts and building approvals. The exact list depends on the property and the State.",
      },
      {
        question: "Can a home buyer approach RERA for delay in possession?",
        answer:
          "Buyers of registered projects may file complaints before the RERA authority of the State concerned for violations of the Act, including delay in possession, subject to the facts of the case.",
      },
    ],
    relatedSlugs: ["civil-litigation", "legal-documentation", "corporate-commercial"],
  },
  {
    slug: "corporate-commercial",
    title: "Corporate & Commercial",
    category: "property-business",
    icon: "briefcase",
    summary:
      "Advice on commercial contracts, business structures, partnerships and commercial disputes for individuals and enterprises.",
    overview: [
      "Businesses of every size rely on clear agreements and sound compliance. Relevant law includes the Indian Contract Act, 1872, the Companies Act, 2013, the Indian Partnership Act, 1932, the Limited Liability Partnership Act, 2008 and the Commercial Courts Act, 2015.",
      "Assistance may involve preparing and reviewing agreements, advising on the choice of business structure, or representing a party in a commercial dispute.",
    ],
    keyLegislation: [
      "Indian Contract Act, 1872",
      "Companies Act, 2013",
      "Indian Partnership Act, 1932",
      "Limited Liability Partnership Act, 2008",
      "Commercial Courts Act, 2015",
    ],
    services: [
      {
        title: "Commercial Agreements",
        description:
          "Drafting and review of service, supply, distribution and other commercial contracts.",
      },
      {
        title: "Business Structuring",
        description:
          "General advice on partnerships, LLPs and private companies, and the related documentation.",
      },
      {
        title: "Partnership Matters",
        description:
          "Partnership deeds, retirement, dissolution and disputes between partners.",
      },
      {
        title: "Commercial Disputes",
        description:
          "Representation in commercial suits, including pre-institution mediation where required.",
      },
      {
        title: "Recovery of Dues",
        description:
          "Legal notices and proceedings for the recovery of outstanding commercial dues.",
      },
      {
        title: "Corporate Compliance Support",
        description:
          "Assistance with resolutions, agreements and related corporate documentation.",
      },
    ],
    faqs: [
      {
        question: "Is pre-institution mediation mandatory in commercial disputes?",
        answer:
          "Under Section 12A of the Commercial Courts Act, 2015, a commercial suit that does not seek urgent interim relief must generally first go through pre-institution mediation.",
      },
      {
        question: "Should a partnership be registered?",
        answer:
          "Registration is not compulsory under the Indian Partnership Act, 1932, but an unregistered firm faces certain restrictions on enforcing contractual rights in court. Registration is therefore generally advisable.",
      },
      {
        question: "What should a commercial agreement include?",
        answer:
          "Typically the scope of obligations, payment terms, duration, termination, confidentiality, liability, and dispute resolution and governing law clauses. The right terms depend on the transaction.",
      },
    ],
    relatedSlugs: ["arbitration-mediation", "legal-documentation", "negotiable-instruments"],
  },
  {
    slug: "consumer-protection",
    title: "Consumer Protection",
    category: "family-personal",
    icon: "shield",
    summary:
      "Complaints and defence before Consumer Commissions concerning defective goods, deficient services and unfair trade practices.",
    overview: [
      "The Consumer Protection Act, 2019 provides a forum for consumers to seek redress for defective goods, deficiency in services, unfair trade practices and related grievances. Complaints are heard by District, State and National Consumer Disputes Redressal Commissions, depending on the value of the goods or services paid for.",
      "Assistance may include sending a legal notice, preparing and filing a complaint, or representing a service provider or seller who has received one.",
    ],
    keyLegislation: [
      "Consumer Protection Act, 2019",
      "Consumer Protection (Consumer Commission Procedure) Regulations, 2020",
    ],
    services: [
      {
        title: "Consumer Complaints",
        description:
          "Drafting and filing of complaints before the appropriate Consumer Commission.",
      },
      {
        title: "Legal Notices",
        description:
          "Notices to sellers and service providers setting out the grievance and the relief sought.",
      },
      {
        title: "Defence of Complaints",
        description:
          "Replies and representation on behalf of businesses and service providers.",
      },
      {
        title: "Insurance and Banking Disputes",
        description:
          "Grievances relating to insurance claims and banking services, where the Act applies.",
      },
      {
        title: "Real Estate Consumer Matters",
        description:
          "Consumer complaints by home buyers concerning delay or deficiency in service.",
      },
      {
        title: "Appeals",
        description:
          "Appeals before the State and National Commissions against orders of lower Commissions.",
      },
    ],
    faqs: [
      {
        question: "Is there a time limit for filing a consumer complaint?",
        answer:
          "A complaint is generally to be filed within two years from the date on which the cause of action arose. Delay may be condoned if sufficient cause is shown.",
      },
      {
        question: "Which Consumer Commission should I approach?",
        answer:
          "This depends on the value of the goods or services paid for, under the pecuniary limits currently notified. The complaint can generally be filed where the complainant resides or works, among other options.",
      },
      {
        question: "Do I need to send a legal notice before filing a complaint?",
        answer:
          "A notice is not always mandatory, but it often helps to record the grievance and may lead to an early resolution.",
      },
    ],
    relatedSlugs: ["civil-litigation", "property-real-estate", "legal-documentation"],
  },
  {
    slug: "negotiable-instruments",
    title: "Cheque Dishonour Matters",
    category: "litigation",
    icon: "receipt",
    summary:
      "Statutory notices, complaints and defence in cheque dishonour cases under Section 138 of the Negotiable Instruments Act, 1881.",
    overview: [
      "Dishonour of a cheque issued towards a legally enforceable debt or liability may give rise to proceedings under Section 138 of the Negotiable Instruments Act, 1881. The law prescribes strict timelines for presenting the cheque, issuing the statutory demand notice and filing the complaint.",
      "Assistance is available to payees who wish to initiate proceedings and to persons who have received a notice or complaint and wish to understand their defence.",
    ],
    keyLegislation: [
      "Negotiable Instruments Act, 1881 (Sections 138–148)",
      "Bharatiya Nagarik Suraksha Sanhita, 2023 (procedure)",
    ],
    services: [
      {
        title: "Statutory Demand Notice",
        description:
          "Drafting and issuing the demand notice within the period prescribed after dishonour.",
      },
      {
        title: "Filing of Complaints",
        description:
          "Preparation and filing of complaints before the competent Magistrate within the limitation period.",
      },
      {
        title: "Defence of the Drawer",
        description:
          "Replies to notices and representation of persons accused in cheque dishonour cases.",
      },
      {
        title: "Interim Compensation",
        description:
          "Applications relating to interim compensation under Section 143A of the Act.",
      },
      {
        title: "Compounding and Settlement",
        description:
          "Assistance with the settlement and compounding of offences under the Act.",
      },
      {
        title: "Appeals",
        description:
          "Appeals and revisions against judgments in cheque dishonour cases.",
      },
    ],
    faqs: [
      {
        question: "What is the time limit for sending a notice after a cheque bounces?",
        answer:
          "The payee must send a written demand notice within thirty days of receiving information about the dishonour from the bank.",
      },
      {
        question: "When can a complaint be filed?",
        answer:
          "If payment is not made within fifteen days of the drawer receiving the notice, a complaint may be filed within one month from the date the cause of action arises.",
      },
      {
        question: "Can a cheque dishonour case be settled?",
        answer:
          "Yes. Offences under the Negotiable Instruments Act are compoundable, and parties often settle such matters at different stages of the proceedings.",
      },
    ],
    relatedSlugs: ["criminal-law", "corporate-commercial", "civil-litigation"],
  },
  {
    slug: "arbitration-mediation",
    title: "Arbitration & Mediation",
    category: "litigation",
    icon: "handshake",
    summary:
      "Representation in arbitral proceedings and assistance with mediation and other alternatives to court litigation.",
    overview: [
      "Arbitration and mediation offer ways of resolving disputes outside the traditional court process. Arbitration in India is governed by the Arbitration and Conciliation Act, 1996, while the Mediation Act, 2023 provides a framework for mediation.",
      "Assistance may involve advising on arbitration clauses, representing a party before an arbitral tribunal, related court applications, or preparing for and documenting a mediated settlement.",
    ],
    keyLegislation: [
      "Arbitration and Conciliation Act, 1996",
      "Mediation Act, 2023",
      "Legal Services Authorities Act, 1987 (Lok Adalat)",
    ],
    services: [
      {
        title: "Arbitration Proceedings",
        description:
          "Representation in ad hoc and institutional arbitration, from notice of arbitration to award.",
      },
      {
        title: "Court Applications",
        description:
          "Applications for interim measures, appointment of arbitrators and related court proceedings.",
      },
      {
        title: "Challenge and Enforcement of Awards",
        description:
          "Proceedings to set aside or enforce arbitral awards, as applicable.",
      },
      {
        title: "Mediation Representation",
        description:
          "Preparation for and representation in court-annexed and private mediation.",
      },
      {
        title: "Dispute Resolution Clauses",
        description:
          "Drafting arbitration and mediation clauses in commercial agreements.",
      },
      {
        title: "Settlement Documentation",
        description:
          "Drafting settlement agreements recording the terms agreed between the parties.",
      },
    ],
    faqs: [
      {
        question: "Is an arbitration agreement required to arbitrate a dispute?",
        answer:
          "Yes. Arbitration requires a written agreement between the parties to refer disputes to arbitration, either as a clause in their contract or as a separate agreement.",
      },
      {
        question: "Is a mediated settlement binding?",
        answer:
          "A settlement reached in mediation and recorded in accordance with the applicable law can be binding and enforceable. The effect depends on the type of mediation and how the settlement is documented.",
      },
      {
        question: "Are arbitration proceedings confidential?",
        answer:
          "The Arbitration and Conciliation Act requires the parties, arbitrators and arbitral institution to keep arbitral proceedings confidential, subject to limited exceptions.",
      },
    ],
    relatedSlugs: ["corporate-commercial", "civil-litigation", "legal-documentation"],
  },
  {
    slug: "legal-documentation",
    title: "Legal Documentation & Advisory",
    category: "advisory",
    icon: "file-text",
    summary:
      "Drafting and review of agreements, wills, powers of attorney, legal notices and other documents, with clear advice on their effect.",
    overview: [
      "Well-drafted documents help prevent disputes and give clarity to the parties' rights and obligations. Depending on the document, requirements of stamp duty, attestation and registration may apply under the Indian Stamp Act, 1899 or the applicable State stamp law and the Registration Act, 1908.",
      "Assistance includes preparing documents from first principles, reviewing drafts prepared by others, and advising on the legal effect and formalities of execution.",
    ],
    keyLegislation: [
      "Indian Contract Act, 1872",
      "Indian Succession Act, 1925",
      "Registration Act, 1908",
      "Indian Stamp Act, 1899 and applicable State stamp laws",
    ],
    services: [
      {
        title: "Agreements and Contracts",
        description:
          "Drafting and review of agreements for individuals and businesses.",
      },
      {
        title: "Wills and Succession Documents",
        description:
          "Drafting wills, codicils and related succession planning documents.",
      },
      {
        title: "Powers of Attorney",
        description:
          "General and special powers of attorney, with advice on registration where required.",
      },
      {
        title: "Legal Notices and Replies",
        description:
          "Drafting legal notices and replies setting out a party's position clearly.",
      },
      {
        title: "Affidavits and Declarations",
        description:
          "Affidavits, undertakings, indemnities and declarations for various purposes.",
      },
      {
        title: "Legal Opinions",
        description:
          "Written opinions on specific legal questions, based on the documents and facts provided.",
      },
    ],
    faqs: [
      {
        question: "Does a will need to be registered?",
        answer:
          "Registration of a will is optional under the Registration Act, 1908, but a will must be signed by the testator and attested by two witnesses. Registration may help to establish its authenticity.",
      },
      {
        question: "What is the difference between a general and a special power of attorney?",
        answer:
          "A general power of attorney authorises the agent to act in a range of matters, while a special power of attorney is limited to a specific act or transaction.",
      },
      {
        question: "Can you review a document drafted by someone else?",
        answer:
          "Yes. Existing drafts can be reviewed for legal effect, risks and missing terms, with suggested changes.",
      },
    ],
    relatedSlugs: ["property-real-estate", "corporate-commercial", "family-law"],
  },
];

export function getPracticeArea(slug: string): PracticeArea | undefined {
  return practiceAreas.find((area) => area.slug === slug);
}

export function getPracticeCategory(id: PracticeCategoryId): PracticeCategory {
  const category = practiceCategories.find((item) => item.id === id);
  if (!category) {
    throw new Error(`Unknown practice category: ${id}`);
  }
  return category;
}

export function getPracticeAreasByCategory(id: PracticeCategoryId): PracticeArea[] {
  return practiceAreas.filter((area) => area.category === id);
}

export function getRelatedPracticeAreas(area: PracticeArea): PracticeArea[] {
  return area.relatedSlugs
    .map((slug) => getPracticeArea(slug))
    .filter((item): item is PracticeArea => item !== undefined);
}

/** Compact, serialisable practice-area navigation data (for menus). */
export interface PracticeMenuGroup {
  id: PracticeCategoryId;
  title: string;
  areas: Array<{ slug: string; title: string }>;
}

export function getPracticeMenu(): PracticeMenuGroup[] {
  return practiceCategories
    .map((category) => ({
      id: category.id,
      title: category.title,
      areas: getPracticeAreasByCategory(category.id).map(({ slug, title }) => ({ slug, title })),
    }))
    .filter((group) => group.areas.length > 0);
}
