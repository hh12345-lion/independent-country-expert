import type { FAQ } from "@/lib/schema";

export const siteFaqs: FAQ[] = [
  {
    question: "What is an independent country expert?",
    answer:
      "An independent country expert is a specialist who provides objective country condition evidence to UK immigration tribunals. Under Ikarian Reefer, they owe a paramount duty to the tribunal, not the instructing party, to provide independent, evidence-based analysis of conditions in the appellant's country of origin.",
  },
  {
    question: "What is the Ikarian Reefer duty?",
    answer:
      "Under Ikarian Reefer [1993] 2 Lloyd's Rep 68, expert witnesses owe a paramount duty to the tribunal to provide independent, objective evidence regardless of who instructs or pays them. Country experts must assist the tribunal, not advocate for the instructing party.",
  },
  {
    question: "How does Practice Direction 2024 affect expert reports?",
    answer:
      // Replaced 23 Dec 2026: "Practice Direction 2024 introduces mandatory expert report structure, a default 20-page limit, independence standards, and strict exchange deadlines for immigration tribunal proceedings. Non-compliant expert evidence may be refused or given reduced weight at hearing.",
      "Section 9 of the First-tier Tribunal Practice Direction of 1 November 2024 sets a 20-page limit, lists what an expert report must contain, and requires a statement of duty to the tribunal and a statement of truth. Deadlines come from the tribunal's directions in each case. Non-compliant expert evidence may be refused or given reduced weight at hearing.",
  },
  {
    // Replaced 23 Dec 2026: question: "What did Adam Pipe guidance 2025 change?",
    question: "What is the Adam Pipe 2025 guidance?",
    answer:
      // Replaced 23 Dec 2026: "The October 2025 guidance by Adam Pipe reinforces that experts must distinguish assumed facts from independent analysis. Reports that read as advocacy, where conclusions follow inexorably from assumed facts without independent verification, damage credibility and may result in reduced tribunal weight.",
      "It is a practical guide, Expert Reports in the Immigration Tribunal, by barrister Adam Pipe of No.8 Chambers. It sets out the Practice Direction's rules on expert evidence alongside the leading cases. It is not issued by the tribunal and adds no rules of its own.",
  },
  {
    question: "What is the difference between a CPIN and an expert report?",
    answer:
      "Home Office CPINs provide generic country policy summaries. Independent expert reports address the individual appellant's profile, region, and circumstances with dated primary sources and expert analysis, going beyond CPIN generalisations with the paramount duty to the tribunal.",
  },
  {
    question: "How do I choose the right country expert for my case?",
    answer:
      "Match the expert to the specific country and profile. Assess field expertise, language capability, prior tribunal acceptance, methodology transparency, and demonstrable independence. Independent Country Expert routes instructions to jurisdiction-specific specialists across the network.",
  },
  {
    question: "Can the same expert cover multiple countries?",
    answer:
      "Effective country expert evidence requires deep jurisdiction-specific knowledge. While some experts cover related countries within a region, no single expert can credibly cover all countries. Independent Country Expert routes instructions to the appropriate specialist for each jurisdiction.",
  },
  {
    question: "What are Legal Aid requirements for country experts?",
    answer:
      "Legal Aid cases require prior authority from the Legal Aid Agency before instructing an expert. Apply with scope of work, proposed fee within LAA rates, and justification for why expert evidence is necessary. Do not instruct before authority is granted.",
  },
  {
    question: "When is oral evidence needed?",
    answer:
      "Oral evidence is required where directed by the tribunal or requested by parties. It is most common in Upper Tribunal country guidance cases. The expert confirms their report, may give supplementary evidence, and faces cross-examination where independence is tested.",
  },
  {
    question: "What makes an expert report non-compliant?",
    answer:
      "Non-compliant reports include: advocacy language, failure to distinguish assumed facts from opinion, undated or outdated sources, exceeding the 20-page default without justification, missing mandatory PD 2024 sections, and failure to state limitations and methodology.",
  },
  {
    question: "How does this site relate to country-specific expert sites?",
    answer:
      "Independent Country Expert owns the independence and country expertise brand, explaining what makes a country expert independent under CPR Part 35 and Ikarian Reefer, and routing cases to jurisdiction-specific experts across the network (Somalia Expert, Nigeria Expert, Pakistan Country Expert, etc.).",
  },
  {
    question: "What is the expert's duty under cross-examination?",
    answer:
      "Under cross-examination, experts must give honest answers even where they do not support the instructing party's case. Independence is tested under questioning. Experts who appear partisan or unprepared damage both their credibility and the client's case.",
  },
];
