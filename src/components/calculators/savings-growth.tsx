"use client";

import { useState } from "react";
import {
  calculateSavingsProjection,
  formatMoney,
  formatPercent,
} from "@/lib/finance";
import { TrendChart } from "@/components/charts";
import { useCurrency } from "@/lib/i18n";

export function SavingsGrowthCalculator() {
  const [initial, setInitial] = useState<string>("5000");
  const [monthly, setMonthly] = useState<string>("500");
  const [returnRate, setReturnRate] = useState<string>("7");
  const [years, setYears] = useState<string>("20");
  const currency = useCurrency();

  const initialBalance = Number(initial) || 0;
  const monthlyContribution = Number(monthly) || 0;
  const annualReturn = Number(returnRate) || 0;
  const numYears = Number(years) || 0;

  const result = calculateSavingsProjection(
    initialBalance,
    monthlyContribution,
    annualReturn,
    numYears,
  );

  const chartData = result.points.map((p) => ({
    label: p.label,
    value: p.value,
    contribution: p.contribution,
    growth: p.growth,
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 20,
        }}
      >
        <div>
          <label
            htmlFor="initial"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Starting balance
          </label>
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--muted)",
                fontSize: 15,
                pointerEvents: "none",
              }}
            >
              {currency}
            </span>
            <input
              id="initial"
              type="number"
              value={initial}
              onChange={(e) => setInitial(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="monthly"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Monthly contribution
          </label>
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--muted)",
                fontSize: 15,
                pointerEvents: "none",
              }}
            >
              {currency}
            </span>
            <input
              id="monthly"
              type="number"
              value={monthly}
              onChange={(e) => setMonthly(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="returnRate"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Expected annual return
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="returnRate"
              type="number"
              value={returnRate}
              onChange={(e) => setReturnRate(e.target.value)}
              style={{ paddingRight: 28 }}
            />
            <span
              style={{
                position: "absolute",
                right: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--muted)",
                fontSize: 15,
                pointerEvents: "none",
              }}
            >
              %
            </span>
          </div>
        </div>
        <div>
          <label
            htmlFor="years"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Time horizon
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="years"
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              style={{ paddingRight: 36 }}
            />
            <span
              style={{
                position: "absolute",
                right: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--muted)",
                fontSize: 14,
                pointerEvents: "none",
              }}
            >
              yrs
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "24px 28px",
          borderRadius: 16,
          background:
            "linear-gradient(135deg, #0c1425 0%, #142030 100%)",
          color: "white",
        }}
      >
        <p
          style={{
            fontSize: 13,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "rgba(255,255,255,0.55)",
            marginBottom: 8,
          }}
        >
          Projected balance in {numYears} year{numYears !== 1 ? "s" : ""}
        </p>
        <span
          style={{
            fontSize: 42,
            fontWeight: 800,
            letterSpacing: "-0.04em",
          }}
        >
          {currency}{formatMoney(result.futureValue)}
        </span>
      </div>

      {chartData.length > 1 && (
        <div
          style={{
            borderRadius: 16,
            border: "1px solid var(--line)",
            overflow: "hidden",
            background: "var(--surface)",
          }}
        >
          <TrendChart data={chartData} />
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 16,
        }}
      >
        {[
          {
            label: "Total contributions",
            value: `${currency}${formatMoney(result.contributionTotal)}`,
            detail: `${currency}${formatMoney(monthlyContribution)}/mo × ${numYears * 12} mo`,
          },
          {
            label: "Investment growth",
            value: `${currency}${formatMoney(result.growthTotal)}`,
            detail:
              result.contributionTotal > 0
                ? `${formatPercent((result.growthTotal / result.contributionTotal) * 100)} of total`
                : "N/A",
          },
          {
            label: "Growth share",
            value: formatPercent(
              (result.futureValue > 0
                ? result.growthTotal / result.futureValue
                : 0) * 100,
            ),
            detail:
              numYears < 5
                ? "Early years: contributions dominate"
                : numYears < 15
                ? "Middle years: growth begins compounding"
                : "Later years: growth overtakes contributions",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              padding: "18px 16px",
              borderRadius: 14,
              border: "1px solid var(--line)",
              background: "var(--surface)",
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--muted)",
                marginBottom: 8,
              }}
            >
              {stat.label}
            </p>
            <p
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "var(--ink-strong)",
              }}
            >
              {stat.value}
            </p>
            <p
              style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}
            >
              {stat.detail}
            </p>
          </div>
        ))}
      </div>

      <details
        style={{
          padding: "16px 18px",
          borderRadius: 10,
          border: "1px solid var(--line)",
          background: "var(--surface-raised)",
          fontSize: 13,
          color: "var(--muted-strong)",
        }}
      >
        <summary
          style={{
            fontWeight: 600,
            cursor: "pointer",
            listStyle: "none",
            color: "var(--ink)",
          }}
        >
          How this works
        </summary>
        <div style={{ marginTop: 12, lineHeight: 1.7 }}>
          <p>
            This uses monthly compounding: each month the balance grows by
            <code style={{ fontFamily: "var(--font-geist-mono)", background: "var(--panel-soft)", padding: "1px 5px", borderRadius: 4 }}>
              (1 + r/12)
            </code>{" "}
            and then receives the monthly contribution. Returns are not
            adjusted for inflation or taxes.
          </p>
          <p style={{ marginTop: 8 }}>
            A 7% nominal return is a common long-run assumption for diversified
            equity portfolios. Actual returns vary significantly by year.
            Modeling a range (e.g., 5% conservative, 7% base, 9% optimistic)
            gives better planning intuition than a single number.
          </p>
          <p style={{ marginTop: 8 }}>
            Notice how the contribution line grows steadily while the total
            balance line curves upward over time — that curve is compounding
            doing its work.
          </p>
        </div>
      </details>
    </div>
  );
}
