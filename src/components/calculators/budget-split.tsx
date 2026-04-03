"use client";

import { useState } from "react";
import {
  calculateBudgetSplit,
  formatMoney,
} from "@/lib/finance";
import { useCurrency } from "@/lib/i18n";

export function BudgetSplitCalculator() {
  const [income, setIncome] = useState<string>("5000");
  const [needs, setNeeds] = useState<string>("50");
  const [wants, setWants] = useState<string>("30");
  const [future, setFuture] = useState<string>("20");
  const currency = useCurrency();

  const monthlyIncome = Number(income) || 0;
  const result = calculateBudgetSplit(monthlyIncome, Number(needs), Number(wants), Number(future));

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
            htmlFor="income"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Monthly after-tax income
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
              id="income"
              type="number"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="needs"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Needs (housing, food, transport)
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="needs"
              type="number"
              value={needs}
              onChange={(e) => setNeeds(e.target.value)}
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
            htmlFor="wants"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Wants (dining, entertainment)
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="wants"
              type="number"
              value={wants}
              onChange={(e) => setWants(e.target.value)}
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
            htmlFor="future"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Future (savings, investments)
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="future"
              type="number"
              value={future}
              onChange={(e) => setFuture(e.target.value)}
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

      {result.difference !== 0 && (
        <div
          style={{
            padding: "14px 18px",
            borderRadius: 10,
            background:
              result.difference > 0
                ? "rgba(16, 185, 129, 0.08)"
                : "rgba(239, 68, 68, 0.08)",
            border: `1px solid ${
              result.difference > 0
                ? "rgba(16, 185, 129, 0.25)"
                : "rgba(239, 68, 68, 0.25)"
            }`,
            color:
              result.difference > 0 ? "var(--accent)" : "#ef4444",
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          {result.difference > 0
            ? `Allocations sum to ${result.totalShare}% — ${result.difference}% is unassigned.`
            : `Allocations sum to ${result.totalShare}% — ${Math.abs(result.difference)}% over budget.`}
        </div>
      )}

      <div
        className="budget-results-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}
      >
        {[
          {
            label: "Needs",
            amount: result.needsAmount,
            share: Number(needs),
            color: "var(--accent)",
          },
          {
            label: "Wants",
            amount: result.wantsAmount,
            share: Number(wants),
            color: "var(--accent-secondary)",
          },
          {
            label: "Future",
            amount: result.futureAmount,
            share: Number(future),
            color: "var(--ink)",
          },
        ].map((bucket) => (
          <div
            key={bucket.label}
            style={{
              padding: "20px 18px",
              borderRadius: 14,
              border: "1px solid var(--line)",
              background: "var(--panel-soft)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: bucket.color,
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--muted)",
                }}
              >
                {bucket.label}
              </span>
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--muted)",
                }}
              >
                {bucket.share}%
              </span>
            </div>
            <p
              style={{
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "var(--ink-strong)",
              }}
            >
              {currency}{formatMoney(bucket.amount)}
            </p>
            <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
              per month
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          height: 8,
          borderRadius: 4,
          overflow: "hidden",
          display: "flex",
          background: "var(--panel-soft)",
        }}
      >
        {[
          { share: Number(needs), color: "var(--accent)" },
          { share: Number(wants), color: "var(--accent-secondary)" },
          { share: Number(future), color: "var(--ink)" },
        ].map((bucket, i) => (
          <div
            key={i}
            style={{
              width: `${bucket.share}%`,
              background: bucket.color,
              transition: "width 0.2s ease",
            }}
          />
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
            This divides your monthly after-tax income into three categories based
            on your selected percentages. The classic 50/30/20 split is a
            starting point — flexible budgets tuned to your actual fixed costs
            tend to work better in practice.
          </p>
          <p style={{ marginTop: 8 }}>
            <strong>Needs</strong> cover essentials you must pay: rent or
            mortgage, utilities, groceries, insurance, minimum debt payments,
            and transport to work.
          </p>
          <p style={{ marginTop: 8 }}>
            <strong>Wants</strong> cover everything optional: dining out,
            subscriptions, hobbies, and lifestyle upgrades.
          </p>
          <p style={{ marginTop: 8 }}>
            <strong>Future</strong> is directed to savings, emergency funds,
            investing, and extra debt payments — money that compounds over time.
          </p>
        </div>
      </details>
    </div>
  );
}
