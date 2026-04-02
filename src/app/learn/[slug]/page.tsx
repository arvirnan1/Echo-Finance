import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGuideBySlug, siteData } from "@/data/site";
import { GuideCard } from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { TrendChart } from "@/components/charts";
import { calculateSavingsProjection } from "@/lib/finance";
import { Breadcrumb, SidebarCard, CategoryPill, TakeawayItem, MetricItem, RelatedLink } from "@/components/ui-components";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return siteData.guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.excerpt,
  };
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedGuides = siteData.guides
    .filter((g) => g.slug !== slug && g.category === guide.category)
    .slice(0, 2);

  let chartData: { label: string; value: number; contribution: number; growth: number }[] = [];
  if (slug === "compound-growth") {
    const r = calculateSavingsProjection(10000, 500, 7, 20);
    chartData = r.points;
  }

  const guideJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    name: guide.title,
    description: guide.excerpt,
    url: `https://echofinance.app/learn/${slug}`,
  };

  return (
    <>
      <JsonLd data={guideJsonLd} />
      <section
        style={{
          background: "var(--surface-raised)",
          padding: "56px 24px 48px",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Breadcrumb
            items={[
              { label: "Learn", href: "/learn" },
              { label: guide.category },
            ]}
          />
          <div className="mb-4 flex items-center gap-3">
            <CategoryPill>{guide.category}</CategoryPill>
            <span className="text-[13px]" style={{ color: "var(--muted)" }}>
              {guide.readTime}
            </span>
          </div>
          <h1
            className="font-display mb-4"
            style={{
              fontSize: "clamp(28px, 4vw, 46px)",
              lineHeight: 1.1,
              maxWidth: 720,
              color: "var(--ink-strong)",
            }}
          >
            {guide.title}
          </h1>
          <p className="text-lg" style={{ color: "var(--muted)", maxWidth: 640, lineHeight: 1.65 }}>
            {guide.excerpt}
          </p>
        </div>
      </section>

      <section style={{ background: "var(--surface)", padding: 0 }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: 0,
            alignItems: "start",
          }}
        >
          <article className="px-6 pt-14 pb-24 pr-14" style={{ maxWidth: 780 }}>
            <div className="text-lg leading-relaxed" style={{ color: "var(--ink-strong)" }}>
              <p
                className="text-xl font-semibold leading-relaxed mb-7"
                style={{ color: "var(--ink)" }}
              >
                {guide.summary}
              </p>

              <div
                className="mb-12 grid gap-4"
                style={{
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                }}
              >
                {guide.keyTakeaways.map((takeaway, i) => (
                  <TakeawayItem key={i} number={i + 1} text={takeaway} />
                ))}
              </div>

              {chartData.length > 1 && (
                <div className="mb-12 overflow-hidden rounded-3xl border border-[color:var(--line)]" style={{ background: "var(--surface)" }}>
                  <TrendChart data={chartData} />
                </div>
              )}

              <div className="mb-14 flex flex-col gap-10">
                {guide.steps.map((step, i) => (
                  <div key={i}>
                    <h2 className="text-[22px] font-bold mb-3" style={{ color: "var(--ink-strong)" }}>
                      {i + 1}. {step.title}
                    </h2>
                    <p className="text-base leading-relaxed" style={{ color: "var(--muted-strong)" }}>
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[color:var(--line)] pt-10">
                <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--ink-strong)" }}>
                  Frequently asked
                </h2>
                <div className="flex flex-col gap-6">
                  {guide.faqs.map((faq, i) => (
                    <div key={i}>
                      <p className="text-base font-semibold mb-2" style={{ color: "var(--ink)" }}>
                        {faq.question}
                      </p>
                      <p className="text-[15px] leading-relaxed" style={{ color: "var(--muted-strong)" }}>
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <aside
            className="sticky top-6 border-l border-[color:var(--line)] px-6 py-14 flex flex-col gap-5"
            style={{ borderLeft: "1px solid var(--line)" }}
          >
            <SidebarCard title="Key metrics">
              {guide.metrics.map((m, i) => (
                <MetricItem key={i} label={m.label} detail={m.detail} />
              ))}
            </SidebarCard>

            {guide.relatedTools.length > 0 && (
              <SidebarCard title="Related tools" variant="default">
                <div className="flex flex-col gap-3">
                  {guide.relatedTools.map((tool) => (
                    <RelatedLink key={tool.href} label={tool.label} href={tool.href} />
                  ))}
                </div>
              </SidebarCard>
            )}

            <SidebarCard title="Methodology">
              <RelatedLink label="See how our calculators work" href="/methodology" />
            </SidebarCard>
          </aside>
        </div>
      </section>

      {relatedGuides.length > 0 && (
        <section
          style={{
            background: "var(--surface-raised)",
            padding: "48px 24px",
            borderTop: "1px solid var(--line)",
          }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <p
              className="mb-5 text-[13px] font-semibold uppercase tracking-[0.08em]"
              style={{ color: "var(--muted)" }}
            >
              More in {guide.category}
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 20,
              }}
            >
              {relatedGuides.map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
