import type { Article } from "@/data/articles/types";

export const civilLitigationArticle: Article = {
  slug: "understanding-civil-litigation-in-india",
  title: "Understanding Civil Litigation in India: A Practical Overview",
  metaTitle: "Understanding Civil Litigation in India: A Practical Overview",
  metaDescription:
    "An educational overview of civil litigation in India: limitation, jurisdiction, the stages of a civil suit under the Code of Civil Procedure, interim relief, settlement, appeals and execution.",
  excerpt:
    "How a civil dispute moves through the courts, from the steps to consider before filing a suit to judgment, appeal and execution, explained in plain language.",
  category: "civil-law",
  reviewStatus: "draft",
  reviewNotes: [
    "Confirm the written-statement timelines under Order VIII Rule 1 CPC as currently interpreted, including for commercial suits.",
    "Confirm the specified value for commercial disputes under the Commercial Courts Act, 2015.",
    "Add any State-specific practice (court fees, local rules) relevant to the advocate's courts of practice.",
  ],
  illustration: "courthouse",
  introduction: [
    "Civil litigation is the process by which private rights and obligations are enforced through the courts. It covers disputes about money, contracts, property, family arrangements, business relationships and much more. Unlike criminal proceedings, which are concerned with offences against the State, a civil case is usually brought by one person or entity against another to obtain a remedy such as payment, a declaration of rights or an order to do or stop doing something.",
    "For someone involved in a civil dispute for the first time, the process can seem slow and unfamiliar. This article explains, in general terms, how a civil suit proceeds in India and the practical points that parties often find useful to understand at the outset.",
  ],
  sections: [
    {
      id: "what-civil-litigation-covers",
      heading: "What civil litigation covers",
      blocks: [
        {
          type: "paragraph",
          text: "Procedure in civil courts is governed principally by the Code of Civil Procedure, 1908 (CPC). The substantive rights involved come from other laws, such as the Indian Contract Act, 1872, the Transfer of Property Act, 1882 and the Specific Relief Act, 1963. A civil case is commenced by filing a suit, and the person who files it is called the plaintiff, while the person against whom relief is sought is the defendant.",
        },
        {
          type: "paragraph",
          text: "Common examples include suits for recovery of money, specific performance, declaration of title, partition, injunctions and damages for breach of contract.",
        },
      ],
    },
    {
      id: "before-filing-a-suit",
      heading: "Before a suit is filed",
      blocks: [
        {
          type: "paragraph",
          text: "Several questions are usually considered before proceedings are started, because getting them wrong can lead to a suit being rejected or dismissed.",
        },
        { type: "subheading", text: "Limitation" },
        {
          type: "paragraph",
          text: "The Limitation Act, 1963 prescribes time limits for different kinds of suits. Under Section 3 of that Act, a suit filed after the prescribed period is liable to be dismissed, even if the defendant does not raise the point. Many common claims, such as claims for money under a contract, carry a three-year period, but the applicable period and the date from which it runs depend on the nature of the claim.",
        },
        { type: "subheading", text: "Jurisdiction" },
        {
          type: "paragraph",
          text: "A suit must be filed in a court that has jurisdiction over it. This involves pecuniary jurisdiction (the value of the claim), territorial jurisdiction (broadly, where the defendant resides or carries on business, or where the cause of action arose, as provided in Sections 15 to 20 of the CPC, with special rules for suits concerning immovable property) and subject-matter jurisdiction, since some disputes are reserved for specialised courts or tribunals.",
        },
        { type: "subheading", text: "Notices and mediation" },
        {
          type: "paragraph",
          text: "Some suits require prior notice. Under Section 80 of the CPC, a suit against the Government or a public officer acting in an official capacity ordinarily requires two months' written notice. For commercial disputes of a specified value, Section 12A of the Commercial Courts Act, 2015 requires the plaintiff to first exhaust pre-institution mediation, unless urgent interim relief is sought.",
        },
      ],
    },
    {
      id: "stages-of-a-civil-suit",
      heading: "The stages of a civil suit",
      blocks: [
        {
          type: "paragraph",
          text: "While every case is different, an ordinary civil suit generally moves through the following stages:",
        },
        {
          type: "list",
          style: "numbered",
          items: [
            "Plaint: the plaintiff files a written statement of claim, called the plaint, setting out the facts, the cause of action, the court's jurisdiction and the relief sought, along with the relevant documents and court fee.",
            "Summons: if the plaint is in order, the court issues summons to the defendant to appear and answer the claim.",
            "Written statement: the defendant files a reply, called the written statement, admitting or denying the allegations and raising any defences. Order VIII Rule 1 of the CPC provides a period of thirty days, which the court may extend in limited circumstances; stricter timelines apply to commercial suits.",
            "Framing of issues: the court identifies the points of fact and law in dispute that need to be decided.",
            "Evidence: each party presents its witnesses and documents. Examination-in-chief is now commonly given by affidavit, after which witnesses may be cross-examined by the other side.",
            "Arguments: the parties' advocates make submissions on the evidence and the law.",
            "Judgment and decree: the court pronounces its judgment, and a formal decree records the relief granted.",
          ],
        },
        {
          type: "note",
          title: "A note on time",
          text: "The duration of a civil suit varies widely depending on the court, the complexity of the matter, the number of witnesses and interim applications. No reliable estimate can be given without knowing the particular case and forum.",
        },
      ],
    },
    {
      id: "interim-relief",
      heading: "Interim relief during proceedings",
      blocks: [
        {
          type: "paragraph",
          text: "Because a suit may take time to be decided, the CPC allows courts to grant interim protection while it is pending. The most common example is a temporary injunction under Order XXXIX Rules 1 and 2, which can restrain a party from, for instance, selling or altering disputed property.",
        },
        {
          type: "paragraph",
          text: "Courts generally consider whether the applicant has a prima facie case, whether the balance of convenience favours granting relief, and whether irreparable harm would result if relief were refused. Other interim measures include the appointment of a receiver and the attachment of property before judgment in appropriate cases.",
        },
      ],
    },
    {
      id: "settlement-and-adr",
      heading: "Settlement and alternative dispute resolution",
      blocks: [
        {
          type: "paragraph",
          text: "Litigation is not the only route to resolving a civil dispute. Section 89 of the CPC enables courts to refer suitable disputes to arbitration, conciliation, judicial settlement (including through Lok Adalat) or mediation. Many courts have mediation centres attached to them.",
        },
        {
          type: "paragraph",
          text: "Under the Legal Services Authorities Act, 1987, an award of a Lok Adalat is deemed to be a decree of a civil court and is final, with no appeal against it. A negotiated settlement can save time and cost, though whether it is appropriate depends on the facts and the parties' objectives.",
        },
      ],
    },
    {
      id: "appeals-and-execution",
      heading: "Appeals and execution",
      blocks: [
        {
          type: "paragraph",
          text: "A party dissatisfied with a decree may generally file a first appeal under Section 96 of the CPC. A second appeal to the High Court under Section 100 lies only where the case involves a substantial question of law. Appeals are subject to their own limitation periods.",
        },
        {
          type: "paragraph",
          text: "Obtaining a decree is not always the end of the matter. If the judgment debtor does not comply voluntarily, the decree holder must apply for execution under Order XXI of the CPC. Execution may involve, for example, attachment and sale of property, delivery of possession or arrest in limited circumstances.",
        },
      ],
    },
    {
      id: "practical-considerations",
      heading: "Practical considerations for litigants",
      blocks: [
        {
          type: "list",
          style: "bulleted",
          items: [
            "Preserve documents: agreements, receipts, correspondence, messages and notices often decide civil cases. Keep originals safe and organised.",
            "Keep a chronology: a dated summary of events helps your advocate identify limitation and evidentiary issues quickly.",
            "Understand costs: court fees are governed by State laws and vary by claim. Discuss professional fees and likely expenses at the outset.",
            "Consider settlement at each stage: circumstances change, and a resolution that was not possible earlier may become possible later.",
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
          text: "Civil litigation follows a structured procedure designed to give each party a fair hearing. Understanding its stages, and the importance of limitation, jurisdiction and documentation, helps parties make informed decisions. Because the right course depends entirely on the facts and the applicable law, specific advice should be taken before any step is taken in a particular matter.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the difference between a decree and an order?",
      answer:
        "Under the CPC, a decree is the formal expression of an adjudication that conclusively determines the rights of the parties on matters in controversy in the suit, while an order is a decision of a civil court that is not a decree. The distinction matters, among other things, for deciding the right to appeal.",
    },
    {
      question: "Do I need to attend every hearing?",
      answer:
        "Not necessarily. Many hearings are attended by the advocate alone. A party's presence is generally required when the court directs it or when the party is giving evidence. Your advocate can tell you when attendance is needed.",
    },
    {
      question: "Can a suit be withdrawn after it is filed?",
      answer:
        "Order XXIII of the CPC allows a plaintiff to withdraw a suit. Withdrawal without the court's permission to file a fresh suit may prevent a new suit on the same subject matter, so the implications should be considered carefully.",
    },
  ],
  legalReferences: [
    "Code of Civil Procedure, 1908",
    "Limitation Act, 1963",
    "Specific Relief Act, 1963",
    "Commercial Courts Act, 2015",
    "Legal Services Authorities Act, 1987",
  ],
  relatedSlugs: ["legal-notices-in-india", "property-documentation-in-india"],
  relatedPracticeAreas: ["civil-litigation", "arbitration-mediation"],
};
