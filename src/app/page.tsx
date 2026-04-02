import Link from "next/link";
import { siteData } from "@/data/site";
import {
  SectionHeading,
  MetricCard,
  ToolPreviewCard,
  LearningTrackCard,
  GuideCard,
} from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Echo Finance",
  url: "https://echofinance.app",
  description:
    "Free personal finance calculators, structured guides, and playbooks.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://echofinance.app/tools?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd} />

      <section
        style={{
          background:
            "linear-gradient(160deg, #0c1425 0%, #142030 50%, #0c1425 100%)",
          color: "var(--surface)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "120px 24px 96px",
          }}
        >
          <div style={{ maxWidth: 680 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 100,
                background: "rgba(16, 185, 129, 0.12)",
                border: "1px solid rgba(16, 185, 129, 0.2)",
                marginBottom: 24,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--accent)", letterSpacing: "0.05em" }}>
                Free Tools & Guides
              </span>
            </div>
            <h1
              style={{
                fontSize: "clamp(44px, 6vw, 72px)",
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                marginBottom: 28,
              }}
            >
              Your money,{" "}
              <span style={{ color: "var(--accent)" }}>echoing</span> back clarity.
            </h1>
            <p
              style={{
                fontSize: 19,
                lineHeight: 1.7,
                color: "#94a3b8",
                marginBottom: 40,
                maxWidth: 560,
              }}
            >
              Echo Finance gives you transparent calculators, structured guides,
              and actionable playbooks — no sign-up, no catch. Just the math,
              explained plainly.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/tools" className="button-primary">
                Explore Tools
              </Link>
              <Link href="/learn" className="button-secondary button-secondary--light">
                Browse Guides
              </Link>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
              marginTop: 72,
            }}
          >
            {siteData.metrics.map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface)", padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Calculators"
            title="Run the numbers. See the path."
            description="Every calculator is client-side, fast, and shows you exactly how the result is derived — assumptions and all."
            actionHref="/tools"
            actionLabel="View all tools"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 20,
            }}
          >
            {siteData.calculators.map((calc) => (
              <ToolPreviewCard key={calc.id} tool={calc} />
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ background: "var(--surface-raised)", padding: "96px 24px" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Learn"
            title="Finance made simple."
            description="Structured guides walk you through each topic from the ground up — no jargon, no padding."
            actionHref="/learn"
            actionLabel="All guides"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {siteData.learningTracks.map((track) => (
              <LearningTrackCard key={track.title} track={track} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface)", padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Featured Guides"
            title="Start here."
            description="Our most-read explanations, broken down step by step."
            actionHref="/learn"
            actionLabel="Read all guides"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 20,
            }}
          >
            {siteData.guides.slice(0, 3).map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background:
            "linear-gradient(160deg, #0c1425 0%, #142030 100%)",
          color: "var(--surface)",
          padding: "96px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              marginBottom: 20,
            }}
          >
            Playbooks & Methodology
          </h2>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: "#94a3b8",
              marginBottom: 40,
            }}
          >
            Behind every tool is a clear framework. We publish our assumptions,
            our reasoning, and the step-by-step playbooks we use ourselves.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/playbooks" className="button-primary">
              Read the Playbooks
            </Link>
            <Link href="/methodology" className="button-secondary button-secondary--light">
              See Our Methodology
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
