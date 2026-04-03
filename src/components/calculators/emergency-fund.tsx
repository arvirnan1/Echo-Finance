"use client";

import { useState } from "react";
import {
  calculateEmergencyFund,
  formatMoney,
} from "@/lib/finance";
import { useCurrency } from "@/lib/i18n";

export function EmergencyFundCalculator() {
  const [spend, setSpend] = useState<string>("3500");
  const [months, setMonths] = useState<string>("6");
  const [current, setCurrent] = useState<string>("2000");
  const [monthly, setMonthly] = useState<string>("400");
  const currency = useCurrency();

  const essential = Number(spend) || 0;
  const coverMonths = Number(months) || 6;
  const currentSavings = Number(current) || 0;
  const monthlyContribution = Number(monthly) || 0;

  const result = calculateEmergencyFund(
    essential,
    coverMonths,
    currentSavings,
    monthlyContribution,
  );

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
            htmlFor="spend"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Essential monthly spend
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
              id="spend"
              type="number"
              value={spend}
              onChange={(e) => setSpend(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="months"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Target months of cover
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="months"
              type="number"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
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
              mo
            </span>
          </div>
        </div>
        <div>
          <label
            htmlFor="current"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Current emergency savings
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
              id="current"
              type="number"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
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
          {coverMonths}-month target
        </p>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <span
            className="font-display"
            style={{
              fontSize: 42,
              color: "var(--ink-strong)",
            }}
          >
            {currency}{formatMoney(result.target)}
          </span>
        </div>
        <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>
          {formatMoney(essential)}/mo × {coverMonths} mo
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 16,
        }}
      >
        {[
          {
            label: "Current runway",
            value: `${result.currentRunway.toFixed(1)} mo`,
            detail: `${currency}${formatMoney(currentSavings)} saved`,
          },
          {
            label: "Gap to target",
            value: result.gap > 0 ? `${currency}${formatMoney(result.gap)}` : "Funded",
            detail:
              result.gap > 0
                ? `${Math.ceil(result.gap / Math.max(monthlyContribution, 1))} mo at current pace`
                : "You've reached your target",
          },
          {
            label: "Months to goal",
            value:
              result.monthsToGoal !== null
                ? `${result.monthsToGoal} mo`
                : "Funded",
            detail:
              result.monthsToGoal !== null && result.monthsToGoal > 0
                ? `~${(result.monthsToGoal / 12).toFixed(1)} years`
                : "No contribution needed",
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

      <div>
        <p
          style={{
            fontSize: 13,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--muted-strong)",
            marginBottom: 12,
          }}
        >
          Scenario comparison
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: 12,
          }}
        >
          {result.scenarios.map((s) => {
            const pct = Math.min((currentSavings / s.target) * 100, 100);
            return (
              <div
                key={s.months}
                style={{
                  padding: "14px 14px",
                  borderRadius: 12,
                  border: "1px solid var(--line)",
                  background: "var(--panel-soft)",
                }}
              >
                <p
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--muted)",
                    marginBottom: 8,
                  }}
                >
                  {s.months} mo
                </p>
                <p
                  className="font-display"
                  style={{
                    fontSize: 18,
                    color: "var(--ink-strong)",
                    marginBottom: 8,
                  }}
                >
                  {currency}{formatMoney(s.target)}
                </p>
                <div
                  style={{
                    height: 4,
                    borderRadius: 2,
                    background: "var(--line)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${pct}%`,
                      background:
                        pct >= 100 ? "var(--accent)" : "var(--accent-secondary)",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--muted)",
                    marginTop: 4,
                    textAlign: "right",
                  }}
                >
                  {pct.toFixed(0)}%
                </p>
              </div>
            );
          })}
        </div>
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
            Essential monthly spend is the cost of your non-negotiable
            obligations: housing, utilities, food, transport, insurance, and
            minimum debt payments. Leave lifestyle spending out of this number.
          </p>
          <p style={{ marginTop: 8 }}>
            The target is that monthly spend multiplied by your chosen coverage
            window. Three months suits stable incomes with strong benefits. Six
            months is the most common general recommendation. Nine to twelve
            months fits households with higher income volatility or more
            dependents.
          </p>
          <p style={{ marginTop: 8 }}>
            The gap is how much more you need to save to reach the target. The
            time-to-goal estimate assumes you add your monthly contribution
            consistently without drawing the balance down.
          </p>
        </div>
      </details>
    </div>
  );
}
