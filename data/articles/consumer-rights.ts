import type { Article } from "@/data/articles/types";

export const consumerRightsArticle: Article = {
  slug: "consumer-rights-in-india",
  title: "Consumer Rights in India: Understanding Remedies and Complaint Procedures",
  metaTitle: "Consumer Rights in India: Remedies and Complaint Procedures",
  metaDescription:
    "An educational guide to the Consumer Protection Act, 2019: who is a consumer, the six consumer rights, the three-tier Consumer Commissions, how to file a complaint, remedies and appeals.",
  excerpt:
    "Who qualifies as a consumer, the rights the law recognises, where and how a complaint can be filed, and the remedies Consumer Commissions can grant.",
  category: "consumer-law",
  reviewStatus: "draft",
  reviewNotes: [
    "Confirm the pecuniary limits under the Consumer Protection (Jurisdiction of the District Commission, the State Commission and the National Commission) Rules, 2021 remain current.",
    "Confirm the current fee table under Rule 7 of the Consumer Protection (Consumer Disputes Redressal Commissions) Rules, 2020, as amended.",
    "Confirm the current name and status of the official online filing portal (e-Jagriti at the time of drafting).",
  ],
  illustration: "scales",
  introduction: [
    "Everyday transactions, from buying a phone to booking a flight or purchasing a flat, involve an exchange of money for goods or services. When something goes wrong, Indian law provides consumers with a dedicated and comparatively simple forum for redress.",
    "This article introduces the Consumer Protection Act, 2019, explains who can use it and what kinds of grievances it covers, and outlines how a complaint is filed and decided.",
  ],
  sections: [
    {
      id: "the-legal-framework",
      heading: "The legal framework",
      blocks: [
        {
          type: "paragraph",
          text: "The Consumer Protection Act, 2019 replaced the Consumer Protection Act, 1986, and its principal provisions came into force in July 2020. The Act establishes Consumer Disputes Redressal Commissions at the district, state and national levels, creates the Central Consumer Protection Authority, and introduces provisions on product liability, unfair contracts and e-commerce.",
        },
        {
          type: "paragraph",
          text: "Proceedings before the Commissions are intended to be more accessible than ordinary civil litigation. Complainants may present their own cases, and the Act encourages mediation where suitable.",
        },
      ],
    },
    {
      id: "who-is-a-consumer",
      heading: "Who is a consumer?",
      blocks: [
        {
          type: "paragraph",
          text: "Under Section 2(7) of the Act, a consumer is a person who buys goods or hires or avails of services for consideration, including through online and other electronic modes. The definition also covers persons who use the goods or services with the approval of the buyer.",
        },
        {
          type: "paragraph",
          text: "A person who obtains goods for resale or for a commercial purpose is excluded. However, the Act clarifies that commercial purpose does not include use by a person of goods bought, or services availed, exclusively for the purpose of earning a livelihood by means of self-employment.",
        },
      ],
    },
    {
      id: "consumer-rights",
      heading: "The six consumer rights",
      blocks: [
        {
          type: "paragraph",
          text: "Section 2(9) of the Act recognises the following consumer rights:",
        },
        {
          type: "list",
          style: "numbered",
          items: [
            "The right to be protected against the marketing of goods, products or services that are hazardous to life and property.",
            "The right to be informed about the quality, quantity, potency, purity, standard and price of goods, products or services.",
            "The right to be assured, wherever possible, of access to a variety of goods, products or services at competitive prices.",
            "The right to be heard and to be assured that consumer interests will receive due consideration at appropriate fora.",
            "The right to seek redressal against unfair trade practices, restrictive trade practices or unscrupulous exploitation.",
            "The right to consumer awareness.",
          ],
        },
      ],
    },
    {
      id: "common-grievances",
      heading: "Common types of grievances",
      blocks: [
        {
          type: "paragraph",
          text: "Most complaints fall within a few categories recognised by the Act: a defect in goods, a deficiency in services, an unfair trade practice (such as misleading representations about goods or services), a restrictive trade practice, overcharging, and unfair contract terms. Examples include a defective appliance that is not repaired or replaced, delay in possession of a flat, wrongful rejection of an insurance claim and charges that were not disclosed.",
        },
        {
          type: "paragraph",
          text: "Chapter VI of the Act also provides for product liability claims against manufacturers, service providers and sellers for harm caused by defective products, subject to the conditions it lays down.",
        },
      ],
    },
    {
      id: "where-to-file",
      heading: "Where to file: the three Commissions",
      blocks: [
        {
          type: "paragraph",
          text: "The appropriate Commission depends on the value of the goods or services paid as consideration. Under the jurisdiction rules notified in December 2021, the limits are as follows:",
        },
        {
          type: "table",
          caption: "Pecuniary jurisdiction of Consumer Commissions (2021 rules)",
          headers: ["Commission", "Value of goods or services paid as consideration"],
          rows: [
            ["District Commission", "Up to ₹50 lakh"],
            ["State Commission", "Above ₹50 lakh and up to ₹2 crore"],
            ["National Commission", "Above ₹2 crore"],
          ],
        },
        {
          type: "paragraph",
          text: "As to territorial jurisdiction, a complaint may be filed, among other places, where the opposite party resides or carries on business, where the cause of action arose, or where the complainant resides or personally works for gain.",
        },
      ],
    },
    {
      id: "filing-a-complaint",
      heading: "Filing a complaint",
      blocks: [
        {
          type: "list",
          style: "numbered",
          items: [
            "Collect evidence: invoices, receipts, warranty cards, correspondence, advertisements and photographs.",
            "Consider writing to the seller or service provider first, setting out the grievance and the relief sought. This is often useful, though not always mandatory.",
            "Prepare the complaint, stating the facts, the defect or deficiency, the relief claimed and the basis of the Commission's jurisdiction.",
            "File the complaint with the applicable fee. Complaints may be filed in person or online through the official portal, which at the time of writing is e-Jagriti.",
            "Attend the hearings, at which the opposite party is given an opportunity to respond and the Commission considers the evidence.",
          ],
        },
        {
          type: "note",
          title: "Time limit",
          text: "Under Section 69 of the Act, a complaint must generally be filed within two years from the date on which the cause of action arises. A Commission may admit a complaint after that period if it is satisfied that there was sufficient cause for the delay, and it must record its reasons.",
        },
        {
          type: "paragraph",
          text: "Filing fees are prescribed by rules and depend on the value of the claim. At the time of writing, no fee is payable for complaints where the value of goods or services paid is up to ₹5 lakh.",
        },
      ],
    },
    {
      id: "remedies",
      heading: "Remedies a Commission may grant",
      blocks: [
        {
          type: "paragraph",
          text: "If a complaint is proved, Section 39 of the Act empowers the Commission to direct, among other things:",
        },
        {
          type: "list",
          style: "bulleted",
          items: [
            "Removal of defects, or replacement of the goods",
            "Refund of the price or charges paid, with interest where ordered",
            "Compensation for loss or injury suffered",
            "Removal of deficiencies in the service",
            "Discontinuance of an unfair or restrictive trade practice",
            "Payment of punitive damages in appropriate circumstances, and costs",
          ],
        },
      ],
    },
    {
      id: "appeals-and-other-avenues",
      heading: "Appeals, mediation and other avenues",
      blocks: [
        {
          type: "paragraph",
          text: "Orders of a District Commission may be appealed to the State Commission within forty-five days, and orders of a State Commission to the National Commission within thirty days, subject to the conditions in the Act, including a pre-deposit in some appeals by the party against whom an amount is ordered. Orders of the National Commission in its original jurisdiction may be appealed to the Supreme Court.",
        },
        {
          type: "paragraph",
          text: "Under Section 37, a Commission may refer a dispute to mediation where it appears that there is scope for settlement and the parties agree. Separately, the National Consumer Helpline (toll-free number 1915) offers pre-litigation guidance, and the Central Consumer Protection Authority deals with matters affecting consumers as a class, such as misleading advertisements.",
        },
      ],
    },
    {
      id: "conclusion",
      heading: "Conclusion",
      blocks: [
        {
          type: "paragraph",
          text: "The Consumer Protection Act, 2019 gives consumers practical tools to address defective goods, deficient services and unfair practices. Keeping records, acting within the limitation period and approaching the correct Commission are the essential first steps. As each complaint turns on its own facts, advice on the specific grievance is advisable before filing.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Can I file a consumer complaint without an advocate?",
      answer:
        "Yes. The Act allows a complainant to file and present a complaint personally. Some complainants choose professional assistance, particularly in complex or high-value matters.",
    },
    {
      question: "Can a complaint be filed online?",
      answer:
        "Yes. Consumer Commissions accept complaints through an official online portal, which at the time of writing is e-Jagriti, in addition to filing in person.",
    },
    {
      question: "Does the Act cover online purchases?",
      answer:
        "Yes. The definition of a consumer expressly includes transactions made through electronic means, teleshopping and direct selling.",
    },
  ],
  legalReferences: [
    "Consumer Protection Act, 2019",
    "Consumer Protection (Jurisdiction of the District Commission, the State Commission and the National Commission) Rules, 2021",
    "Consumer Protection (Consumer Disputes Redressal Commissions) Rules, 2020",
  ],
  relatedSlugs: ["legal-notices-in-india", "understanding-civil-litigation-in-india"],
  relatedPracticeAreas: ["consumer-protection"],
};
