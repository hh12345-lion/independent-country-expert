export type GlossaryTerm = {
  term: string;
  definition: string;
  link?: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Adam Pipe Guidance 2025",
    definition:
      // Replaced 23 Dec 2026: "October 2025 guidance by Adam Pipe of No.8 Chambers on expert reports in the immigration tribunal. Reinforces distinction between assumed facts and independent opinion, source dating requirements, and advocacy risk in expert reports.",
      "A practical guide, Expert Reports in the Immigration Tribunal, by barrister Adam Pipe of No.8 Chambers. It sets out the Practice Direction's rules on expert evidence alongside the leading cases. It is not issued by the tribunal and adds no rules of its own.",
    link: "/expert-independence-framework#adam-pipe-2025",
  },
  {
    term: "Article 3 (ECHR Return)",
    definition:
      "Article 3 of the European Convention on Human Rights prohibits torture and inhuman or degrading treatment. Engaged in deportation and removal cases where return conditions reach the minimum level of severity.",
  },
  {
    term: "Article 15(c) (Subsidiary Protection)",
    definition:
      "Provision of the Qualification Directive providing subsidiary protection where the appellant faces real risk of serious harm from indiscriminate violence in situations of international or internal armed conflict.",
  },
  {
    term: "Assumed Facts",
    definition:
      // Replaced 23 Dec 2026: "Facts assumed for the purpose of expert analysis, as distinguished from matters requiring independent verification. Adam Pipe 2025 requires clear distinction between assumed facts and independent expert opinion.",
      "Facts assumed for the purpose of expert analysis, as distinguished from matters requiring independent verification. The Ikarian Reefer principles require experts to state the assumptions behind an opinion.",
  },
  {
    term: "Country Condition Report",
    definition:
      "Expert witness report providing independent analysis of conditions in the appellant's country of origin, security, governance, human rights, and profile-specific risk, with dated primary sources.",
  },
  {
    term: "Country Guidance (CG)",
    definition:
      "Upper Tribunal country guidance decisions binding on First-tier Tribunals unless distinguished. Establish tribunal-wide precedent on country conditions for specific profiles or nationalities.",
  },
  {
    term: "CPIN (Country Policy Information Note)",
    definition:
      "Home Office document providing generic country policy summaries based on country of origin information. Starting point for country evidence but not binding on tribunals and may be challenged by independent experts.",
  },
  {
    term: "CPR Part 35",
    definition:
      "Civil Procedure Rules Part 35 governing expert evidence in civil proceedings, applied by analogy in UK immigration tribunal proceedings. Sets overriding duty to assist the tribunal.",
    link: "/expert-independence-framework#cpr-part-35",
  },
  {
    term: "Cross-Examination (Expert)",
    definition:
      "Questioning of expert witnesses at tribunal hearings by parties and the tribunal. Tests independence, methodology, source selection, and consistency between written and oral testimony.",
  },
  {
    term: "EUAA Country Guidance",
    definition:
      "Country guidance published by the European Union Agency for Asylum. Persuasive in UK proceedings; frequently cited for actors of protection methodology and country condition analysis.",
  },
  {
    term: "Expert Independence",
    definition:
      "The defining quality of expert evidence under Ikarian Reefer. Experts owe a paramount duty to the tribunal to provide objective, evidence-based analysis regardless of who instructs or pays them.",
  },
  {
    term: "Expert Witness (Immigration Tribunal)",
    definition:
      "A specialist instructed to provide independent expert evidence to the Immigration and Asylum Chamber. Country experts analyse conditions in the country of origin; other experts address persecution frameworks, human rights, or linguistic identity.",
  },
  {
    term: "First-tier Tribunal (FTT)",
    definition:
      "The First-tier Tribunal (Immigration and Asylum Chamber) is the primary forum for asylum appeals and immigration judicial review of Home Office decisions.",
  },
  {
    term: "Fresh Claim",
    definition:
      "A claim or submission relying on new or previously unconsidered material that, when considered alongside previously considered material, creates a realistic prospect of success.",
  },
  {
    term: "Home Office Country Evidence",
    definition:
      "Country of origin information and CPINs relied upon by the Home Office in asylum decision-making. May be challenged with independent expert evidence demonstrating methodology and dated primary sources.",
  },
  {
    term: "Ikarian Reefer",
    definition:
      "Leading case [1993] 2 Lloyd's Rep 68 establishing that expert witnesses owe a paramount duty to the tribunal to provide independent, objective evidence regardless of who instructs or pays them.",
    link: "/expert-independence-framework#ikarian-reefer",
  },
  {
    term: "Internal Relocation",
    definition:
      "Whether the appellant can safely and reasonably relocate to another part of their country of origin. Assessed using the reasonable in country and unduly harsh tests applied to profile-specific circumstances.",
  },
  {
    term: "Joint Expert Meeting",
    definition:
      // Replaced 23 Dec 2026: "Meeting between experts instructed by different parties before a tribunal hearing, required under Practice Direction 2024. Must be genuine, identifying agreement and disagreement without collusion.",
      "Meeting between experts instructed by different parties before a tribunal hearing, where the tribunal directs one. Must be genuine, identifying agreement and disagreement without collusion.",
  },
  {
    term: "Legal Aid (Expert Witness)",
    definition:
      "Legal Aid Agency funding for expert witness fees in legally aided immigration cases. Requires prior authority before instruction, with fees within published LAA rates unless exceptional funding is granted.",
  },
  {
    term: "Oral Evidence",
    definition:
      "Expert testimony given at tribunal hearings. The expert confirms their written report, may provide supplementary evidence within their expertise, and faces cross-examination.",
  },
  {
    term: "Practice Direction 2024",
    definition:
      // Replaced 23 Dec 2026: "Immigration Tribunal Practice Direction on expert evidence introducing mandatory report structure, default 20-page limit, independence standards, and strict exchange deadlines.",
      "The First-tier Tribunal's Practice Direction of 1 November 2024. Section 9 covers expert evidence: the 20-page limit, what a report must contain, the statement of duty to the tribunal and the statement of truth.",
    link: "/expert-independence-framework#practice-direction-2024",
  },
  {
    term: "Primary Sources (Country Expert)",
    definition:
      "Original, dated source material cited in expert reports, ACLED data, UNHCR position papers, FCO travel advice, NGO field reports, academic research, and government documents.",
  },
  {
    term: "Profile-Specific Risk",
    definition:
      "Risk assessment applied to the individual appellant's specific circumstances, ethnicity, clan, political associations, sexuality, gender, region, rather than generic country conditions.",
  },
  {
    term: "Return Risk Assessment",
    definition:
      "Expert analysis of conditions the appellant would face on return to their country of origin, engaging Article 3 ECHR in deportation and removal cases.",
  },
  {
    term: "Single Joint Expert (SJE)",
    definition:
      "One expert appointed jointly by both parties under tribunal directions. Owes the same paramount duty to the tribunal under Ikarian Reefer despite joint instruction.",
  },
  {
    term: "State Protection (Willing/Able)",
    definition:
      "Whether the authorities in the country of origin are willing and able to provide effective protection from the feared harm. Assessed against the appellant's specific profile and actors of protection.",
  },
  {
    term: "Subsidiary Protection",
    definition:
      "Protection under the Qualification Directive for those not qualifying as refugees but facing serious harm, including Article 15(c) indiscriminate violence in conflict situations.",
  },
  {
    term: "Tribunal Duty (Expert)",
    definition:
      "The expert's overriding obligation under Ikarian Reefer and CPR Part 35 to assist the tribunal within their area of expertise, taking precedence over any duty to the instructing party.",
  },
  {
    term: "Upper Tribunal (UT)",
    definition:
      "The Upper Tribunal (Immigration and Asylum Chamber) hears appeals from FTT decisions, country guidance applications, and judicial reviews of immigration decisions.",
  },
  {
    term: "Well-Founded Fear",
    definition:
      "The standard for refugee status under Article 1A(2) of the Refugee Convention, a well-founded fear of persecution for reasons of race, religion, nationality, membership of a particular social group, or political opinion.",
  },
];
