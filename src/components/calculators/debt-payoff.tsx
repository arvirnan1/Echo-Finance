"use client";

import { useState } from "react";
import {
  simulateDebtPayoff,
  formatMoney,
  formatDuration,
} from "@/lib/finance";
import { TrendChart } from "@/components/charts";
import { useCurrency } from "@/lib/i18n";

export function DebtPayoffCalculator() {
  const [balance, setBalance] = useState<string>("12000");
  const [rate, setRate] = useState<string>("18.99");
  const [payment, setPayment] = useState<string>("300");
  const [extra, setExtra] = useState<string>("100");
  const currency = useCurrency();

  const debtBalance = Number(balance) || 0;
  const annualRate = Number(rate) || 0;
  const monthlyPayment = Number(payment) || 0;
  const extraPayment = Number(extra) || 0;

  const baseline = simulateDebtPayoff(debtBalance, annualRate, monthlyPayment);
  const accelerated = simulateDebtPayoff(
    debtBalance,
    annualRate,
    monthlyPayment + extraPayment,
  );

  const chartData = baseline.points.map((p) => ({
    label: p.label,
    value: p.value,
  }))

  const compareChartData = accelerated.points.map((p) => ({
    label: p.label,
    value: p.value,
  }))

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 20,
        }}
      >
        <div>
          <label
            htmlFor="balance"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Outstanding balance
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
              id="balance"
              type="number"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="rate"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            APR
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="rate"
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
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
            htmlFor="payment"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Current monthly payment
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
              id="payment"
              type="number"
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="extra"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Extra monthly payment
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
              id="extra"
              type="number"
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              style={{ paddingLeft: 28 }}
            />
          </div>
        </div>
      </div>

      {!baseline.isViable && (
        <div
          style={{
            padding: "14px 18px",
            borderRadius: 10,
            background: "rgba(239, 68, 68, 0.08)",
            border: "1px solid rgba(239, 68, 68, 0.25)",
            color: "#ef4444",
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          {baseline.payoffLabel === "Payment too low"
            ? `Your payment of ${currency}${formatMoney(monthlyPayment)}/mo doesn't cover monthly interest (~${currency}${
                baseline.firstMonthInterest > 0
                  ? formatMoney(baseline.firstMonthInterest)
                  : "0"
              }). Increase your payment to make progress.`
            : "Your payment is too low to pay off this debt. Increase the monthly payment."}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        <div
          style={{
            padding: "20px 22px",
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
            Baseline payoff
          </p>
          <p
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: baseline.isViable
                ? "var(--ink-strong)"
                : "#ef4444",
            }}
          >
            {baseline.payoffLabel}
          </p>
          <div
            style={{
              marginTop: 12,
              paddingTop: 12,
              borderTop: "1px solid var(--line)",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
            }}
          >
            <div>
              <p style={{ fontSize: 11, color: "var(--muted)" }}>Total interest</p>
              <p style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>
                {baseline.isViable ? `${currency}${formatMoney(baseline.totalInterest)}` : "—"}
              </p>
            </div>
            <div>
              <p style={{ fontSize: 11, color: "var(--muted)" }}>Months</p>
              <p style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>
                {baseline.isViable ? baseline.months : "—"}
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "20px 22px",
            borderRadius: 14,
            background:
              "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(6,182,212,0.05))",
            border: "1px solid rgba(16,185,129,0.2)",
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--accent)",
              marginBottom: 8,
            }}
          >
            With +${currency}{formatMoney(extraPayment)}/mo extra
          </p>
          <p
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: accelerated.isViable
                ? "var(--ink-strong)"
                : "#ef4444",
            }}
          >
            {accelerated.payoffLabel}
          </p>
          {baseline.isViable && accelerated.isViable && (
            <div
              style={{
                marginTop: 12,
                paddingTop: 12,
                borderTop: "1px solid rgba(16,185,129,0.2)",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              <div>
                <p style={{ fontSize: 11, color: "var(--muted)" }}>
                  Interest saved
                </p>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: "var(--accent)",
                  }}
                >
                  -{currency}{formatMoney(
                    Math.max(baseline.totalInterest - accelerated.totalInterest, 0),
                  )}
                </p>
              </div>
              <div>
                <p style={{ fontSize: 11, color: "var(--muted)" }}>Time saved</p>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: "var(--accent)",
                  }}
                >
                  {baseline.months > accelerated.months
                    ? formatDuration(baseline.months - accelerated.months)
                    : "—"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {chartData.length > 1 && baseline.isViable && (
        <div
          style={{
            borderRadius: 16,
            border: "1px solid var(--line)",
            overflow: "hidden",
            background: "var(--surface)",
          }}
        >
          <div
            style={{
              padding: "16px 20px 8px",
              borderBottom: "1px solid var(--line)",
              display: "flex",
              gap: 20,
              alignItems: "center",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                color: "var(--muted)",
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 3,
                  borderRadius: 2,
                  background: "#94a3b8",
                  display: "inline-block",
                }}
              />
              Baseline
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                color: "var(--muted)",
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 3,
                  borderRadius: 2,
                  background: "#10b981",
                  display: "inline-block",
                }}
              />
              With extra payment
            </span>
          </div>
          <TrendChart data={chartData} compareData={compareChartData} compareLabel="With extra payment" />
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
            Each month, interest accrues on the remaining balance at{" "}
            <code
              style={{
                fontFamily: "var(--font-geist-mono)",
                background: "var(--panel-soft)",
                padding: "1px 5px",
                borderRadius: 4,
              }}
            >
              APR / 12
            </code>
            . The payment above the interest portion reduces the principal.
            When the balance hits zero, the debt is paid off.
          </p>
          <p style={{ marginTop: 8 }}>
            The accelerated scenario adds your extra payment on top of the base
            payment each month. The chart shows both trajectories side by side.
          </p>
          <p style={{ marginTop: 8 }}>
            If your payment barely covers interest (or less), the balance will
            never decrease. The first month&apos;s interest charge is shown so
            you can verify your payment is making progress.
          </p>
        </div>
      </details>
    </div>
  );
}
