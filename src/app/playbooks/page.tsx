import type { Metadata } from "next";
import { siteData } from "@/data/site";
import { PlaybookPanel } from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { HeroSection } from "@/components/ui-components";

export const metadata: Metadata = {
  title: "Playbooks",
  description:
    "Decision frameworks for common personal finance trade-offs: debt vs. invest, rent vs. buy, emergency fund sizing, and more.",
};

const playbooksJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Echo Finance Playbooks",
  description: "Decision frameworks for common personal finance trade-offs.",
  url: "https://echofinance.app/playbooks",
};

export default function PlaybooksPage() {
  return (
    <>
      <JsonLd data={playbooksJsonLd} />
      <HeroSection
        eyebrow="Playbooks"
        title="Decisions, not opinions."
        description="Common trade-offs presented as two coherent positions with their best arguments, watchouts, and next moves. No agenda, no marketing fluff."
      />

      <section style={{ background: "var(--surface)", padding: "64px 24px 96px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="flex flex-col gap-10">
            {siteData.playbooks.map((playbook) => (
              <PlaybookPanel key={playbook.slug} playbook={playbook} />
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--surface-raised)",
          padding: "56px 24px",
          borderTop: "1px solid var(--line)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 15,
            color: "var(--muted)",
            maxWidth: 500,
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Every playbook reflects a specific decision context. Your situation may require weighting
          factors differently.
        </p>
      </section>
    </>
  );
}
