"use client";

import { siteData } from "@/data/site";
import { PlaybookPanel } from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { HeroSection } from "@/components/ui-components";
import { useLanguage } from "@/lib/i18n";

const playbooksJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Echo Finance Playbooks",
  description: "Decision frameworks for common personal finance trade-offs.",
  url: "https://echofinance.app/playbooks",
};

export default function PlaybooksPage() {
  const { t } = useLanguage();

  return (
    <>
      <JsonLd data={playbooksJsonLd} />
      <HeroSection
        eyebrow={t('playbooks.hero.eyebrow')}
        title={t('playbooks.hero.title')}
        description={t('playbooks.hero.desc')}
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
          {t('playbooks.disclaimer')}
        </p>
      </section>
    </>
  );
}
