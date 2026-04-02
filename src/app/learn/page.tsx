import type { Metadata } from "next";
import Link from "next/link";
import { siteData } from "@/data/site";
import { SectionHeading, LearningTrackCard, GuideCard } from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { HeroSection } from "@/components/ui-components";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Structured guides and learning tracks covering budgeting, emergency funds, debt payoff, investing basics, retirement planning, and annual money resets.",
};

const learnJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Echo Finance Learn",
  description: "Guides and learning tracks for personal finance.",
  url: "https://echofinance.app/learn",
};

export default function LearnPage() {
  return (
    <>
      <JsonLd data={learnJsonLd} />
      <HeroSection
        eyebrow="Learn"
        title="Finance without the noise."
        description="Each guide is written to be useful, not impressive. Step-by-step explanations, key metrics to track, and relevant calculators linked throughout."
      />

      <section style={{ background: "var(--surface)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="Learning Tracks"
            title="Six topics, built for beginners."
            description="Start with whichever topic is most pressing right now. Each track is self-contained."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {siteData.learningTracks.map((track, i) => (
              <LearningTrackCard
                key={i}
                track={{
                  ...track,
                  title: siteData.guides[i]?.category
                    ? `${siteData.guides[i].category} · ${track.title}`
                    : track.title,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface-raised)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow="All Guides"
            title="Read everything."
            description="Six comprehensive guides covering the most important personal finance decisions."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 20,
            }}
          >
            {siteData.guides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "linear-gradient(160deg, #0c1425 0%, #142030 100%)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
          <h2
            className="font-display mb-5"
            style={{
              fontSize: "clamp(28px, 4vw, 42px)",
              color: "white",
            }}
          >
            Want a framework for decisions?
          </h2>
          <p className="text-lg leading-relaxed mb-9" style={{ color: "#94a3b8" }}>
            Our playbooks walk through common trade-offs: debt vs. invest, rent vs. buy, and how much
            emergency fund is enough — with no ideological agenda.
          </p>
          <Link href="/playbooks" className="button-primary">
            Browse Playbooks
          </Link>
        </div>
      </section>
    </>
  );
}
