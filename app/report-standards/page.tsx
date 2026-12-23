import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { FAQSection } from "@/components/ui/FAQSection";
import { HubPageLinks } from "@/components/ui/HubPageLinks";
import { ResponsiveTableWrap } from "@/components/ui/ResponsiveTableWrap";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Independent Country Expert Report Standards 2025–2026 | PD 2024",
  description:
    "Independent country expert report standards for UK immigration tribunals. Practice Direction 2024 structure, 20-page default, Adam Pipe 2025, source citation, and avoiding advocacy.",
  path: "/report-standards",
});

const checklistTable = [
  ["Mandatory report sections (PD 2024)", "Qualifications, instructions, opinion, statement of truth, duty declaration"],
  ["Default page limit", "20 pages unless tribunal directs otherwise"],
  // Replaced 23 Dec 2026: ["Assumed facts distinction", "Clear separation per Adam Pipe 2025"],
  ["Assumed facts distinction", "Stated separately from the expert's own opinion"],
  ["Source dating", "All sources dated; primary sources identified"],
  ["Independence declaration", "Paramount duty to tribunal stated"],
  ["Limitations stated", "Scope, assumptions, and gaps acknowledged"],
  ["Advocacy language avoided", "No partisan or case-advancing tone"],
  ["Exchange deadlines", "Confirmed with instructing solicitor before work begins"],
];

const reportFaqs = [
  {
    question: "What is the default page limit for country expert reports?",
    answer:
      // Replaced 23 Dec 2026: "Practice Direction 2024 sets a default 20-page limit unless the tribunal directs otherwise or parties agree an extension. Reports exceeding this without justification may be refused or given reduced weight.",
      "Section 9 of the 2024 Practice Direction sets a 20-page limit. A party who needs a longer report must apply to the tribunal in writing, with reasons. Reports exceeding the limit without permission may be refused or given reduced weight.",
  },
  {
    question: "What must a PD 2024 compliant expert report include?",
    answer:
      // Replaced 23 Dec 2026: "Qualifications and experience, substance of instructions, expert opinion with reasons, statement of truth, declaration of compliance with the duty to the tribunal, and identification of all sources relied upon.",
      "The expert's qualifications, the material relied on, the letter of instruction (attached), the expert's opinion with reasons, a summary of conclusions, a statement that the expert understands their duty to the tribunal, and a statement of truth.",
  },
  {
    question: "How does Adam Pipe 2025 affect report standards?",
    answer:
      // Replaced 23 Dec 2026: "Experts must distinguish assumed facts from independent opinion, cite dated primary sources, state limitations explicitly, and avoid advocacy language where conclusions follow inexorably from assumed facts.",
      "It does not add new standards. The guide sets out section 9 of the Practice Direction alongside the leading cases on expert duties, so solicitors and experts can check a report against both.",
  },
];

export default function ReportStandardsPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Report Standards" }];
  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} faqs={reportFaqs} />
      <PageShell
        title="Independent Country Expert Report Standards 2025–2026"
        /* Replaced 23 Dec 2026: subtitle="Practice Direction 2024 compliance, Adam Pipe 2025 requirements, and tribunal exchange standards." */
        subtitle="Practice Direction 2024 compliance, the Adam Pipe 2025 guide, and tribunal exchange standards."
        breadcrumbs={crumbs}
      >
        <HubPageLinks />
        <h2 className="text-xl font-bold text-[#171D1E]">Independence-Focused Quality Checklist</h2>
        {/* Replaced 23 Dec 2026: Independent country expert reports for UK immigration tribunals must meet Practice Direction 2024 structure, Adam Pipe 2025 assumed-facts requirements, and CPR Part 35 independence standards. Use this checklist when */}
        <p className="mt-4 text-[#364142] leading-relaxed">
          Independent country expert reports for UK immigration tribunals must meet Practice Direction 2024 requirements,
          the Ikarian Reefer duties, and CPR Part 35 independence standards. Use this checklist when
          reviewing draft reports or instructing experts.
        </p>
        <div className="mt-6">
          <ResponsiveTableWrap label="Swipe to view report standards checklist">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#D0CFC9] bg-[#E3E1DC]">
                  <th className="px-3 py-3 text-left font-semibold text-[#171D1E] sm:px-4">Standard</th>
                  <th className="px-3 py-3 text-left font-semibold text-[#171D1E] sm:px-4">Requirement</th>
                </tr>
              </thead>
              <tbody>
                {checklistTable.map(([standard, requirement]) => (
                  <tr key={standard} className="border-b border-[#D0CFC9]">
                    <td className="px-3 py-3 font-medium text-[#171D1E] sm:px-4">{standard}</td>
                    <td className="px-3 py-3 text-[#364142] sm:px-4">{requirement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ResponsiveTableWrap>
        </div>

        <h2 className="mt-10 text-xl font-bold text-[#171D1E]">Practice Direction 2024 Structure</h2>
        {/* Replaced 23 Dec 2026: Immigration Tribunal Practice Direction 2024 mandates expert report structure for all country expert evidence. Reports must include: the expert&apos;s qualifications and relevant experience; the substance of all material instructions; the expert&apos;s opinion with reasons; a statement of truth; a declaration of compliance with the duty to the tribunal; and identification of all sources relied upon. */}
        <p className="mt-4 text-[#364142] leading-relaxed">
          Section 9 of the First-tier Tribunal Practice Direction of 1 November 2024 lists what an expert report must
          contain. That includes the expert&apos;s qualifications; the material relied on; the letter of instruction,
          attached; the range of opinion, where there is one, with reasons for the expert&apos;s own view; a summary of
          conclusions; a statement that the expert understands their duty to the tribunal; and a statement of truth.
        </p>
        {/* Replaced 23 Dec 2026: <h2 className="mt-8 text-xl font-bold text-[#171D1E]">Adam Pipe 2025 Requirements</h2> */}
        <h2 className="mt-8 text-xl font-bold text-[#171D1E]">The Adam Pipe 2025 Guide</h2>
        {/* Replaced 23 Dec 2026: The October 2025 guidance requires clear distinction between assumed facts and independent expert opinion. Experts must cite dated primary sources, state limitations and assumptions explicitly, and avoid advocacy language. Reports where conclusions follow inexorably from assumed facts without independent verification are identified as non-compliant. */}
        <p className="mt-4 text-[#364142] leading-relaxed">
          Expert Reports in the Immigration Tribunal is a practical guide by barrister Adam Pipe of No.8 Chambers. It sets
          out section 9 of the Practice Direction alongside the leading cases on expert duties. It is not issued by the
          tribunal. Good reports also cite dated primary sources, state limitations and assumptions explicitly, and
          avoid advocacy language.
        </p>
        <p className="mt-6 text-[#364142]">
          For the complete independence framework, see{" "}
          <Link href="/expert-independence-framework" className="font-semibold text-[#406383] hover:underline">
            Expert Independence Framework
          </Link>
          . For report methodology standards across the network, visit{" "}
          <a
            href="https://immigrationexpertreports.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#406383] hover:underline"
          >
            Immigration Expert Reports
          </a>
          .
        </p>

        <FAQSection faqs={reportFaqs} title="Report Standards: Frequently Asked Questions" />
      </PageShell>
    </>
  );
}
