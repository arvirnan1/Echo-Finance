import type { Metadata } from "next";
import Link from "next/link";
import { calculatorPreviews } from "@/data/site";
import { ToolPreviewCard } from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { HeroSection } from "@/components/ui-components";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Free personal finance calculators: budget split, emergency fund, savings growth, debt payoff, retirement target, and loan payment. Run entirely in your browser.",
};

const toolsJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Echo Finance Tools",
  description: "Free personal finance calculators.",
  url: "https://echofinance.app/tools",
};

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={toolsJsonLd} />
      <HeroSection
        eyebrow="Calculators"
        title="Do the math."
        description="Six calculators covering the most common personal finance decisions. All run client-side — your numbers never leave your browser."
      />

      <section style={{ background: "var(--surface)", padding: "64px 24px 96px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            className="tools-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: 24,
            }}
          >
            {calculatorPreviews.map((calc) => (
              <ToolPreviewCard key={calc.id} tool={calc} />
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--surface-raised)",
          padding: "56px 24px",
          borderTop: "1px solid var(--line)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            gap: 16,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <p style={{ fontSize: 15, color: "var(--muted)" }}>
            Want to understand the formulas?
          </p>
          <Link
            href="/methodology"
            className="text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ color: "var(--accent)" }}
          >
            Read our methodology →
          </Link>
        </div>
      </section>
    </>
  );
}
