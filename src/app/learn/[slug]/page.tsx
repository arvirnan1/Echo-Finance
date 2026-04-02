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
  if (slug === "savings-habits") {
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
      <section className="bg-[color:var(--surface-raised)] pt-16 pb-12 px-6 border-b border-[color:var(--line)]">
        <div className="max-w-6xl mx-auto">
          <Breadcrumb
            items={[
              { label: "Learn", href: "/learn" },
              { label: guide.category },
            ]}
          />
          <div className="mb-6 flex items-center gap-4">
            <CategoryPill>{guide.category}</CategoryPill>
            <span className="text-sm font-medium text-[color:var(--muted)]">
              {guide.readTime}
            </span>
          </div>
          <h1
            className="font-display text-[clamp(2.25rem,6vw,3.5rem)] mb-6 text-[color:var(--ink-strong)] leading-[1.1]"
          >
            {guide.title}
          </h1>
          <p className="text-xl text-[color:var(--muted-strong)] max-w-2xl leading-relaxed">
            {guide.excerpt}
          </p>
        </div>
      </section>

      <section className="bg-[color:var(--surface)] p-0">
        <div
          className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-0 items-start"
        >
          <article className="px-6 py-12 lg:pt-14 lg:pb-24 lg:pr-14 max-w-3xl">
            <div className="text-lg leading-relaxed text-[color:var(--ink-strong)]">
              <p
                className="text-xl font-semibold leading-relaxed mb-8 text-[color:var(--ink)]"
              >
                {guide.summary}
              </p>

              <div
                className="mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {guide.keyTakeaways.map((takeaway, i) => (
                  <TakeawayItem key={i} number={i + 1} text={takeaway} />
                ))}
              </div>

              {chartData.length > 1 && (
                <div className="mb-12">
                   <TrendChart data={chartData} />
                </div>
              )}

              <div className="mb-14 flex flex-col gap-10">
                {guide.steps.map((step, i) => (
                  <div key={i}>
                    <h2 className="text-[22px] font-bold mb-3 text-[color:var(--ink-strong)]">
                      {i + 1}. {step.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[color:var(--muted-strong)]">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[color:var(--line)] pt-12">
                <h2 className="text-2xl font-bold mb-8 text-[color:var(--ink-strong)]">
                  Frequently asked
                </h2>
                <div className="flex flex-col gap-8">
                  {guide.faqs.map((faq, i) => (
                    <div key={i}>
                      <p className="text-base font-semibold mb-2 text-[color:var(--ink)]">
                        {faq.question}
                      </p>
                      <p className="text-[15px] leading-relaxed text-[color:var(--muted-strong)]">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <aside
            className="lg:sticky lg:top-32 lg:border-l border-[color:var(--line)] px-6 py-12 lg:py-14 flex flex-col gap-6"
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
        <section className="bg-[color:var(--surface-raised)] py-20 px-6 border-t border-[color:var(--line)]">
          <div className="max-w-6xl mx-auto">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.15em] text-[color:var(--accent)]">
              Explore more in {guide.category}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
