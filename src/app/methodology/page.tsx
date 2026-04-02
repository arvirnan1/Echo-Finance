import type { Metadata } from "next";
import { siteData } from "@/data/site";
import { SectionHeading, PrincipleCard } from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { HeroSection } from "@/components/ui-components";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "How Echo Finance tools work: transparent formulas, visible assumptions, and the core principles behind every recommendation.",
};

const methodologyJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Echo Finance Methodology",
  description:
    "How Echo Finance calculators work, including formulas, assumptions, and design principles.",
  url: "https://echofinance.app/methodology",
};

export default function MethodologyPage() {
  return (
    <>
      <JsonLd data={methodologyJsonLd} />
      <HeroSection
        eyebrow="Methodology"
        title="How our tools work."
        description="Every calculator shows its assumptions, every result can be verified, and every guide links back to the underlying math. No black boxes."
      />

      <section style={{ background: "var(--surface)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Core Principles"
            title="Built on four ideas."
            description="These principles shape every feature we build and every sentence we write."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {siteData.methodologyPrinciples.map((p, i) => (
              <PrincipleCard key={i} principle={p} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface-raised)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Calculator Assumptions"
            title="What each tool assumes."
            description="Every calculator is honest about what it does and does not account for."
          />
          <div
            className="mt-8 overflow-hidden rounded-2xl border border-[color:var(--line)]"
            style={{ background: "var(--surface)" }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--surface-raised)", borderBottom: "1px solid var(--line)" }}>
                  <th
                    className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.1em]"
                    style={{ color: "var(--muted)" }}
                  >
                    Tool
                  </th>
                  <th
                    className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.1em]"
                    style={{ color: "var(--muted)" }}
                  >
                    Key assumption
                  </th>
                </tr>
              </thead>
              <tbody>
                {siteData.assumptionRows.map((row, i) => (
                  <tr key={i} style={{ borderBottom: i < siteData.assumptionRows.length - 1 ? "1px solid var(--line)" : undefined }}>
                    <td className="px-5 py-4 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                      {row.tool}
                    </td>
                    <td className="px-5 py-4 text-sm leading-relaxed" style={{ color: "var(--muted-strong)" }}>
                      {row.assumption}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <HeroSection
        background="gradient"
        title="Not financial advice."
        description="Echo Finance is an educational decision-support tool. The calculators and guides help you understand the math and structure your thinking — they do not account for your full financial picture, tax situation, or personal goals. For advice specific to your circumstances, consult a licensed financial professional."
      >
        <p className="mt-6 text-[13px]" style={{ color: "#64748b" }}>
          All calculations run entirely in your browser. No data is stored or transmitted.
        </p>
      </HeroSection>
    </>
  );
}
