"use client";

import { siteData } from "@/data/site";
import { SectionHeading, PrincipleCard } from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { HeroSection } from "@/components/ui-components";
import { useLanguage } from "@/lib/i18n";

const methodologyJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Echo Finance Methodology",
  description:
    "How Echo Finance calculators work, including formulas, assumptions, and design principles.",
  url: "https://echofinance.app/methodology",
};

export default function MethodologyPage() {
  const { t } = useLanguage();

  return (
    <>
      <JsonLd data={methodologyJsonLd} />
      <HeroSection
        eyebrow={t('methodology.hero.eyebrow')}
        title={t('methodology.hero.title')}
        description={t('methodology.hero.desc')}
      />

      <section style={{ background: "var(--surface)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow={t('methodology.principles.eyebrow')}
            title={t('methodology.principles.title')}
            description={t('methodology.principles.desc')}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {siteData.methodologyPrinciples.map((p, i) => (
              <PrincipleCard key={i} principle={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface-raised)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading
            eyebrow={t('methodology.assumptions.eyebrow')}
            title={t('methodology.assumptions.title')}
            description={t('methodology.assumptions.desc')}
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
                    {t('methodology.table.tool')}
                  </th>
                  <th
                    className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.1em]"
                    style={{ color: "var(--muted)" }}
                  >
                    {t('methodology.table.assumption')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {siteData.assumptionRows.map((row, i) => (
                  <tr key={i} style={{ borderBottom: i < siteData.assumptionRows.length - 1 ? "1px solid var(--line)" : undefined }}>
                    <td className="px-5 py-4 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                      {t(`assumption.${row.toolId}.tool`)}
                    </td>
                    <td className="px-5 py-4 text-sm leading-relaxed" style={{ color: "var(--muted-strong)" }}>
                      {t(`assumption.${row.toolId}.assumption`)}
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
        title={t('methodology.disclaimer.title')}
        description={t('methodology.disclaimer.desc')}
      >
        <p className="mt-6 text-[13px]" style={{ color: "#64748b" }}>
          {t('methodology.disclaimer.note')}
        </p>
      </HeroSection>
    </>
  );
}
