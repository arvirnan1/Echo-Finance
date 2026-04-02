import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { calculatorPreviews, siteData } from "@/data/site";
import { BudgetSplitCalculator } from "@/components/calculators/budget-split";
import { EmergencyFundCalculator } from "@/components/calculators/emergency-fund";
import { SavingsGrowthCalculator } from "@/components/calculators/savings-growth";
import { DebtPayoffCalculator } from "@/components/calculators/debt-payoff";
import { RetirementTargetCalculator } from "@/components/calculators/retirement-target";
import { LoanPaymentCalculator } from "@/components/calculators/loan-payment";
import { Breadcrumb, SidebarCard, RelatedLink } from "@/components/ui-components";

const CALCULATORS: Record<string, React.ComponentType> = {
  "budget-split": BudgetSplitCalculator,
  "emergency-fund": EmergencyFundCalculator,
  "savings-growth": SavingsGrowthCalculator,
  "debt-payoff": DebtPayoffCalculator,
  "retirement-target": RetirementTargetCalculator,
  "loan-payment": LoanPaymentCalculator,
};

const calculatorMeta: Record<
  string,
  { title: string; description: string; guideSlug?: string }
> = {
  "budget-split": {
    title: "Budget Split Calculator",
    description:
      "Divide your monthly income into needs, wants, and future buckets using a customizable framework.",
    guideSlug: "budget-system",
  },
  "emergency-fund": {
    title: "Emergency Fund Calculator",
    description:
      "Size your cash buffer against essential spending, current savings, and monthly contribution pace.",
    guideSlug: "emergency-fund",
  },
  "debt-payoff": {
    title: "Debt Payoff Calculator",
    description:
      "Compare baseline vs. accelerated debt payoff timelines, interest saved, and payoff curves.",
    guideSlug: "debt-payoff",
  },
  "savings-growth": {
    title: "Savings Growth Calculator",
    description:
      "Project compound growth over time with customizable return assumptions and contribution levels.",
    guideSlug: "compound-growth",
  },
  "retirement-target": {
    title: "Retirement Target Calculator",
    description:
      "Convert a desired retirement lifestyle into a portfolio target and a monthly contribution plan.",
    guideSlug: "retirement-target",
  },
  "loan-payment": {
    title: "Loan Payment Calculator",
    description:
      "Calculate monthly payments, total interest, and the income level needed to support a loan.",
    guideSlug: undefined,
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return calculatorPreviews.map((calc) => ({ slug: calc.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = calculatorMeta[slug];
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
  };
}

const assumptions: Record<string, string> = {
  "budget-split": "Percentages are user-defined. Sum should equal 100% for a complete plan.",
  "emergency-fund": "Based on essential monthly expenses and simple monthly contribution pacing.",
  "debt-payoff": "Interest modeled monthly using stated APR and fixed payment amount.",
  "savings-growth": "Monthly compounding. Does not account for taxes, inflation, or fees.",
  "retirement-target": "Uses a withdrawal-rate shortcut. Not adjusted for Social Security or taxes.",
  "loan-payment": "Fixed-rate amortization with equal monthly installments (EMI).",
};

export default async function ToolDetailPage({ params }: Props) {
  const { slug } = await params;
  const meta = calculatorMeta[slug];
  if (!meta) notFound();

  const CalculatorComponent = CALCULATORS[slug];
  const relatedGuides = meta.guideSlug
    ? siteData.guides.filter((g) => g.slug === meta.guideSlug)
    : [];

  return (
    <>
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
              { label: "Tools", href: "/tools" },
              { label: meta.title.replace(" Calculator", "") },
            ]}
          />
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              marginBottom: 12,
              color: "var(--ink-strong)",
            }}
          >
            {meta.title}
          </h1>
          <p className="text-lg" style={{ color: "var(--muted)", maxWidth: 580, lineHeight: 1.65 }}>
            {meta.description}
          </p>
        </div>
      </section>

      <section style={{ background: "var(--surface)", padding: "48px 24px 80px" }}>
        <div
          className="tool-detail-grid"
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: 48,
            alignItems: "start",
          }}
        >
          <div className="rounded-3xl border border-[color:var(--line)] p-8">
            <CalculatorComponent />
          </div>

          <aside className="sticky top-6 flex flex-col gap-5">
            <SidebarCard title="Assumptions">
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted-strong)" }}>
                {assumptions[slug]}
              </p>
            </SidebarCard>

            {relatedGuides.length > 0 && (
              <SidebarCard title="Related guide" variant="default">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/learn/${guide.slug}`}
                    className="block text-[15px] font-semibold mb-2 hover:opacity-80 transition-opacity"
                    style={{ color: "var(--ink)" }}
                  >
                    {guide.title}
                  </Link>
                ))}
                <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                  {relatedGuides[0].excerpt.slice(0, 100)}...
                </p>
                <div className="mt-3">
                  <RelatedLink label="Read guide" href={`/learn/${relatedGuides[0].slug}`} />
                </div>
              </SidebarCard>
            )}

            <SidebarCard title="Methodology">
              <RelatedLink label="See how all calculators work" href="/methodology" />
            </SidebarCard>
          </aside>
        </div>
      </section>
    </>
  );
}
