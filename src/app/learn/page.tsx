"use client";

import Link from "next/link";
import { siteData } from "@/data/site";
import { SectionHeading, LearningTrackCard, GuideCard } from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { HeroSection } from "@/components/ui-components";
import { useLanguage } from "@/lib/i18n";

const learnJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Echo Finance Learn",
  description: "Guides and learning tracks for personal finance.",
  url: "https://echofinance.app/learn",
};

export default function LearnPage() {
  const { t } = useLanguage();

  return (
    <>
      <JsonLd data={learnJsonLd} />
      <HeroSection
        eyebrow={t('learn.hero.eyebrow')}
        title={t('learn.hero.title')}
        description={t('learn.hero.desc')}
      />

      <section className="bg-[color:var(--surface)] py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow={t('learn.tracks.eyebrow')}
            title={t('learn.tracks.title')}
            description={t('learn.tracks.desc')}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {siteData.learningTracks.map((track) => (
              <LearningTrackCard
                key={track.slug}
                track={track}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--surface-raised)] py-20 md:py-32 px-6 border-y border-[color:var(--line)]">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow={t('learn.guides.eyebrow')}
            title={t('learn.guides.title')}
            description={t('learn.guides.desc')}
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
            {t('learn.cta.title')}
          </h2>
          <p className="text-lg md:text-xl leading-relaxed mb-10 text-[color:var(--muted-strong)]">
            {t('learn.cta.desc')}
          </p>
          <Link href="/playbooks" className="button-primary">
            {t('learn.cta.button')}
          </Link>
        </div>
      </section>
    </>
  );
}
