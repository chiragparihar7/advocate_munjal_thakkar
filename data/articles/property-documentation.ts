import type { Article } from "@/data/articles/types";

export const propertyDocumentationArticle: Article = {
  slug: "property-documentation-in-india",
  title: "Property Documentation in India: Important Records and Legal Considerations",
  metaTitle: "Property Documentation in India: Important Records and Legal Considerations",
  metaDescription:
    "An educational guide to property documents in India: title deeds, registration and stamp duty, revenue and mutation records, encumbrance certificates, approvals, RERA and common concerns.",
  excerpt:
    "The documents that establish and evidence rights in immovable property, why registration and stamp duty matter, and the records worth examining before a transaction.",
  category: "property-law",
  reviewStatus: "draft",
  reviewNotes: [
    "Add the names of revenue records and local practice for the State(s) where the advocate practises.",
    "Confirm current stamp duty and registration requirements under the applicable State law before publication.",
    "Confirm the description of Suraj Lamp & Industries Pvt. Ltd. v. State of Haryana (Supreme Court, 2011) against the reported judgment.",
  ],
  illustration: "document",
  introduction: [
    "Immovable property is often the most valuable asset a family or business owns. Rights in land and buildings are established, transferred and proved largely through documents, which is why careful attention to paperwork is central to any property transaction or dispute.",
    "This article outlines the principal documents and records relevant to property in India, the legal requirements of registration and stamp duty, and some common concerns that arise in practice. Property law and record-keeping vary considerably between States, so the discussion below is necessarily general.",
  ],
  sections: [
    {
      id: "why-documentation-matters",
      heading: "Why documentation matters",
      blocks: [
        {
          type: "paragraph",
          text: "Ownership of immovable property is not proved simply by possession or by having paid money. The law requires certain transfers to be made by written, stamped and registered instruments. A buyer, lender or tenant therefore relies on documents to confirm who owns the property, whether anyone else has rights in it, and whether the property may lawfully be used as intended.",
        },
        {
          type: "paragraph",
          text: "Defects in documentation are among the most frequent causes of property litigation. Identifying them before a transaction is usually far simpler than resolving them afterwards.",
        },
      ],
    },
    {
      id: "title-documents",
      heading: "Title deeds and the chain of title",
      blocks: [
        {
          type: "paragraph",
          text: "The title deed is the document by which the current owner acquired the property, such as a sale deed, gift deed, partition deed or release deed, or a court decree. Because the seller can transfer only the rights the seller actually has, it is common practice to trace the chain of title through earlier transfers over a substantial period, often several decades, depending on local practice and the lender's requirements.",
        },
        {
          type: "paragraph",
          text: "Where property has been inherited, documents such as a will, probate or letters of administration where applicable, a succession certificate or legal-heir documentation, and any family partition or release deeds become part of the chain.",
        },
      ],
    },
    {
      id: "registration-and-stamp-duty",
      heading: "Registration and stamp duty",
      blocks: [
        {
          type: "paragraph",
          text: "Under Section 54 of the Transfer of Property Act, 1882, a sale of tangible immovable property of the value of one hundred rupees or more can be made only by a registered instrument. Section 17 of the Registration Act, 1908 lists documents that must be registered, including gifts of immovable property, non-testamentary instruments creating or transferring interests in immovable property of that value, and leases from year to year or for a term exceeding one year.",
        },
        {
          type: "paragraph",
          text: "The consequences of non-registration are significant. Under Section 49 of the Registration Act, a document that is required to be registered but is not does not affect the immovable property it covers and, subject to limited exceptions, cannot be received as evidence of the transaction.",
        },
        {
          type: "paragraph",
          text: "Stamp duty is payable on most property instruments under the Indian Stamp Act, 1899 or the stamp law of the State concerned. An instrument that is not duly stamped is generally not admissible in evidence until the deficit duty and any penalty are paid. Rates and valuation rules differ between States.",
        },
      ],
    },
    {
      id: "revenue-and-municipal-records",
      heading: "Revenue, mutation and municipal records",
      blocks: [
        {
          type: "paragraph",
          text: "State revenue departments maintain records of rights for land, known by different names in different States; in Gujarat and Maharashtra, for example, the 7/12 extract is widely used for agricultural land. When ownership changes, the new owner applies for mutation, that is, the entry of the change in these records. Municipal bodies similarly maintain property tax records.",
        },
        {
          type: "note",
          title: "Mutation is not title",
          text: "Courts have repeatedly observed that mutation entries are made primarily for fiscal purposes, such as the collection of land revenue, and do not by themselves create or extinguish title. They remain useful supporting evidence and should be consistent with the title documents.",
        },
      ],
    },
    {
      id: "encumbrances",
      heading: "Encumbrance certificates and existing charges",
      blocks: [
        {
          type: "paragraph",
          text: "An encumbrance certificate, issued from the records of the office of the Sub-Registrar, shows registered transactions affecting a property over a selected period, such as sales and mortgages. It helps to reveal whether the property has been mortgaged or transferred.",
        },
        {
          type: "paragraph",
          text: "It does not, however, show every possible claim. Unregistered arrangements, pending litigation and some charges may not appear. Additional enquiries, such as searches of court records, public notices inviting objections and, for company-owned property, a search of charges registered with the Registrar of Companies, are often undertaken.",
        },
      ],
    },
    {
      id: "approvals-and-rera",
      heading: "Approvals for built property and RERA",
      blocks: [
        {
          type: "paragraph",
          text: "For buildings and flats, title alone is not sufficient. Purchasers commonly examine the sanctioned building plan, commencement certificate, completion or occupancy certificate, and, for apartments, documents of the housing society or association, including share certificates and no-objection certificates where relevant.",
        },
        {
          type: "paragraph",
          text: "The Real Estate (Regulation and Development) Act, 2016 (RERA) requires registration of eligible real-estate projects with the State's Real Estate Regulatory Authority. Project details filed with the Authority are publicly available, and Section 13 of the Act restricts a promoter from accepting more than ten per cent of the cost of a unit as an advance before entering into a registered agreement for sale.",
        },
      ],
    },
    {
      id: "common-concerns",
      heading: "Common concerns in practice",
      blocks: [
        {
          type: "list",
          style: "bulleted",
          items: [
            "Agreements to sell: under Section 54 of the Transfer of Property Act, an agreement to sell does not by itself create any interest in, or charge on, the property. Ownership passes only through a registered conveyance.",
            "Power-of-attorney transactions: in Suraj Lamp & Industries Pvt. Ltd. v. State of Haryana (2011), the Supreme Court held that transfers effected through a sale agreement, general power of attorney and will do not convey title to immovable property.",
            "Joint and inherited property: where several persons have rights, the consent and signatures of all co-owners, or appropriate partition or release documents, are usually needed.",
            "Discrepancies: differences in names, survey numbers or areas between documents should be explained and, where possible, corrected before a transaction.",
          ],
        },
      ],
    },
    {
      id: "document-checklist",
      heading: "A general document checklist",
      blocks: [
        {
          type: "paragraph",
          text: "The documents relevant to a particular property vary, but a review commonly includes:",
        },
        {
          type: "list",
          style: "bulleted",
          items: [
            "The current title deed and earlier deeds forming the chain of title",
            "Revenue records of rights and mutation entries",
            "An encumbrance certificate for an appropriate period",
            "Property tax receipts and utility records",
            "Sanctioned plans and completion or occupancy certificates for built property",
            "RERA registration details for projects under development",
            "Society or association documents for apartments",
            "Identity and authority documents of the seller, including any power of attorney",
          ],
        },
      ],
    },
    {
      id: "conclusion",
      heading: "Conclusion",
      blocks: [
        {
          type: "paragraph",
          text: "Sound property documentation protects buyers, sellers, lenders and families alike. Registration, proper stamping and consistency between title documents and public records are central to this. Because requirements differ between States and between types of property, documents should be reviewed in the context of the specific transaction and the applicable local law.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is an agreement to sell enough to transfer ownership?",
      answer:
        "No. An agreement to sell is a contract for a future sale. Ownership of immovable property of the value of one hundred rupees or more passes only through a registered sale deed.",
    },
    {
      question: "Does a mutation entry prove ownership?",
      answer:
        "Not by itself. Mutation entries are primarily for revenue purposes. They are useful supporting records, but title is established through the relevant title documents.",
    },
    {
      question: "What can be done if original title deeds are lost?",
      answer:
        "Certified copies of registered documents can usually be obtained from the office of the Sub-Registrar. Depending on the circumstances, lenders or purchasers may also ask for a police complaint, a public notice or an indemnity. The appropriate steps depend on the facts.",
    },
  ],
  legalReferences: [
    "Transfer of Property Act, 1882",
    "Registration Act, 1908",
    "Indian Stamp Act, 1899 and applicable State stamp laws",
    "Real Estate (Regulation and Development) Act, 2016",
  ],
  relatedSlugs: ["understanding-civil-litigation-in-india", "legal-notices-in-india"],
  relatedPracticeAreas: ["property-real-estate", "legal-documentation"],
};
