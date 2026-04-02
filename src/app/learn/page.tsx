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

      <section className="bg-[color:var(--surface)] py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Learning Tracks"
            title="Six topics, built for beginners."
            description="Start with whichever topic is most pressing right now. Each track is self-contained."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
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

      <section className="bg-[color:var(--surface-raised)] py-20 md:py-32 px-6 border-y border-[color:var(--line)]">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="All Guides"
            title="Read everything."
            description="Six comprehensive guides covering the most important personal finance decisions."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {siteData.guides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-40 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--surface-raised)] to-[color:var(--surface)] -z-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(14,165,233,0.1),transparent_50%)] -z-10" />
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2
            className="font-display text-[clamp(2.5rem,5vw,3.5rem)] mb-6 text-[color:var(--ink-strong)]"
          >
            Want a framework for decisions?
          </h2>
          <p className="text-lg md:text-xl leading-relaxed mb-10 text-[color:var(--muted-strong)]">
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
