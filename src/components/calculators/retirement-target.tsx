"use client";

import { useState } from "react";
import {
  calculateRetirementTarget,
  formatMoney,
  formatPercent,
  formatDuration,
} from "@/lib/finance";
import { TrendChart } from "@/components/charts";
import { useCurrency } from "@/lib/i18n";

export function RetirementTargetCalculator() {
  const [currentAge, setCurrentAge] = useState<string>("30");
  const [retirementAge, setRetirementAge] = useState<string>("65");
  const [currentSavings, setCurrentSavings] = useState<string>("25000");
  const [monthly, setMonthly] = useState<string>("600");
  const [returnRate, setReturnRate] = useState<string>("7");
  const [spending, setSpending] = useState<string>("60000");
  const [withdrawalRate, setWithdrawalRate] = useState<string>("4");
  const currency = useCurrency();

  const age = Number(currentAge) || 30;
  const retireAge = Number(retirementAge) || 65;
  const savings = Number(currentSavings) || 0;
  const monthlyContribution = Number(monthly) || 0;
  const annualReturn = Number(returnRate) || 0;
  const desiredSpending = Number(spending) || 0;
  const withdrawal = Number(withdrawalRate) || 4;

  const result = calculateRetirementTarget(
    age,
    retireAge,
    savings,
    monthlyContribution,
    annualReturn,
    desiredSpending,
    withdrawal,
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
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 20,
        }}
      >
        <div>
          <label
            htmlFor="currentAge"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Current age
          </label>
          <input
            id="currentAge"
            type="number"
            value={currentAge}
            onChange={(e) => setCurrentAge(e.target.value)}
          />
        </div>
        <div>
          <label
            htmlFor="retirementAge"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Target retirement age
          </label>
          <input
            id="retirementAge"
            type="number"
            value={retirementAge}
            onChange={(e) => setRetirementAge(e.target.value)}
          />
        </div>
        <div>
          <label
            htmlFor="currentSavings"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Current retirement savings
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
              id="currentSavings"
              type="number"
              value={currentSavings}
              onChange={(e) => setCurrentSavings(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="monthlyContribution"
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
              id="monthlyContribution"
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
            htmlFor="spending"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Desired annual spending in retirement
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
              id="spending"
              type="number"
              value={spending}
              onChange={(e) => setSpending(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="withdrawalRate"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Safe withdrawal rate
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="withdrawalRate"
              type="number"
              value={withdrawalRate}
              onChange={(e) => setWithdrawalRate(e.target.value)}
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
      </div>

      <div
        style={{
          padding: "24px 28px",
          borderRadius: 16,
          background: "var(--panel-soft)",
          border: "1px solid var(--line-strong)",
          color: "white",
        }}
      >
        <p
          style={{
            fontSize: 13,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: "var(--accent)",
            marginBottom: 8,
          }}
        >
          Portfolio target
        </p>
        <span
          className="font-display"
          style={{
            fontSize: 42,
            color: "var(--ink-strong)",
          }}
        >
          {currency}{formatMoney(result.target)}
        </span>
        <p
          style={{
            fontSize: 13,
            color: "var(--muted)",
            marginTop: 6,
          }}
        >
          Based on {formatPercent(withdrawal)} withdrawal rate on{" "}
          {currency}{formatMoney(desiredSpending)}/yr lifestyle
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
        }}
      >
        {[
          {
            label: "Projected balance",
            value: `${currency}${formatMoney(result.projectedBalance)}`,
            detail:
              result.projectedBalance >= result.target
                ? "On track"
                : `${formatPercent((result.projectedBalance / result.target) * 100)} of target`,
            status:
              result.projectedBalance >= result.target
                ? "var(--accent)"
                : "var(--accent-secondary)",
          },
          {
            label: "Shortfall",
            value:
              result.gap > 0 ? `${currency}${formatMoney(result.gap)}` : "Fully funded",
            detail:
              result.gap > 0
                ? `Need ~${currency}${formatMoney(result.requiredMonthlyContribution)}/mo to close the gap`
                : "Current pace exceeds target",
            status: result.gap > 0 ? "var(--accent-secondary)" : "var(--accent)",
          },
          {
            label: "Years to retirement",
            value: `${result.yearsToInvest} yrs`,
            detail:
              result.yearsToInvest > 0
                ? `${retireAge - age} years until age ${retireAge}`
                : "At or past retirement age",
            status: "var(--ink-strong)",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              padding: "18px 16px",
              borderRadius: 14,
              border: "1px solid var(--line)",
              background: "var(--panel-soft)",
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
              className="font-display"
              style={{
                fontSize: 22,
                color: stat.status,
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

      {chartData.length > 1 && (
        <div
          style={{
            borderRadius: 16,
            border: "1px solid var(--line)",
            overflow: "hidden",
            background: "var(--panel-soft)",
          }}
        >
          <TrendChart data={chartData} />
        </div>
      )}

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
            The portfolio target is derived from the 4% rule (or your chosen
            withdrawal rate): divide desired annual spending by the withdrawal
            rate to get the nest egg needed. At a 4% withdrawal rate,{" "}
            $60,000/year requires roughly $1.5M saved.
          </p>
          <p style={{ marginTop: 8 }}>
            The projection uses the same monthly compounding model as the savings
            calculator — it shows what your current contribution pace may build
            over the investment horizon, not a guarantee.
          </p>
          <p style={{ marginTop: 8 }}>
            The shortfall is the gap between the target and the projected
            balance. The &quot;required monthly contribution&quot; solves
            backwards from the target using the same compounding formula.
          </p>
          <p style={{ marginTop: 8 }}>
            This is a planning tool, not financial advice. Actual retirement
            needs depend on healthcare costs, taxes, Social Security, housing
            decisions, and spending flexibility that a simple formula cannot
            capture.
          </p>
        </div>
      </details>
    </div>
  );
}
