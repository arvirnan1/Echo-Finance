"use client";

import { useState } from "react";
import { calculateLoanPayment, formatMoney, formatPercent } from "@/lib/finance";
import { useCurrency } from "@/lib/i18n";

export function LoanPaymentCalculator() {
  const [principal, setPrincipal] = useState<string>("35000");
  const [rate, setRate] = useState<string>("6.5");
  const [term, setTerm] = useState<string>("5");
  const [downPayment, setDownPayment] = useState<string>("0");
  const currency = useCurrency();

  const loanPrincipal = Number(principal) || 0;
  const annualRate = Number(rate) || 0;
  const termYears = Number(term) || 0;
  const down = Number(downPayment) || 0;

  const result = calculateLoanPayment(loanPrincipal, annualRate, termYears, down);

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
            htmlFor="principal"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Purchase price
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
              id="principal"
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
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
            Annual interest rate (APR)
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
            htmlFor="term"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Loan term
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="term"
              type="number"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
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
        <div>
          <label
            htmlFor="downPayment"
            style={{
              display: "block",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--muted-strong)",
              marginBottom: 6,
            }}
          >
            Down payment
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
              id="downPayment"
              type="number"
              value={downPayment}
              onChange={(e) => setDownPayment(e.target.value)}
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
            color: "var(--accent-secondary)",
            marginBottom: 8,
          }}
        >
          Monthly payment (EMI)
        </p>
        <span
          className="font-display"
          style={{
            fontSize: 42,
            color: "var(--ink-strong)",
          }}
        >
{currency}{formatMoney(result.monthlyPayment)}
        </span>
        <p
          style={{
            fontSize: 13,
            color: "var(--muted)",
            marginTop: 6,
          }}
        >
          {formatPercent((result.totalInterest / (result.financedAmount || 1)) * 100)} of financed amount in interest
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
            label: "Financed amount",
            value: `${currency}${formatMoney(result.financedAmount)}`,
            detail:
              Number(downPayment) > 0
                ? `${currency}${formatMoney(Number(principal))} - ${currency}${formatMoney(Number(downPayment))} down`
                : "No down payment",
          },
          {
            label: "Total interest",
            value: `${currency}${formatMoney(result.totalInterest)}`,
            detail:
              result.totalInterest > 0
                ? `${((result.totalInterest / result.financedAmount) * 100).toFixed(1)}% of financed amount`
                : "0% (0% APR)",
          },
          {
            label: "Total paid",
            value: `${currency}${formatMoney(result.totalPaid)}`,
            detail: `${termYears} yrs × 12 mo × ${currency}${formatMoney(result.monthlyPayment)}`,
          },
          {
            label: "Income needed",
            value: `${currency}${formatMoney(result.recommendedMonthlyIncome)}`,
            detail: "At 28% DTI ratio ( lenders typically allow up to 28-36%)",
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

      {result.financedAmount > 0 && termYears > 0 && (
        <div
          style={{
            height: 8,
            borderRadius: 4,
            overflow: "hidden",
            display: "flex",
            background: "var(--panel-soft)",
          }}
        >
          <div
            style={{
              width: `${(result.financedAmount / result.totalPaid) * 100}%`,
              background: "var(--accent)",
              transition: "width 0.2s ease",
            }}
          />
          <div
            style={{
              width: `${(result.totalInterest / result.totalPaid) * 100}%`,
              background: "var(--accent-secondary)",
              transition: "width 0.2s ease",
            }}
          />
        </div>
      )}
      {result.financedAmount > 0 && (
        <div
          style={{
            display: "flex",
            gap: 20,
            fontSize: 12,
            color: "var(--muted)",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 2,
                background: "var(--accent)",
                display: "inline-block",
              }}
            />
            Principal
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 2,
                background: "var(--accent-secondary)",
                display: "inline-block",
              }}
            />
            Interest
          </span>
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
            Fixed-rate loan payments follow standard amortization: a constant
            monthly payment split between interest and principal. Early in the
            loan, more goes to interest; later, more goes to principal.
          </p>
          <p style={{ marginTop: 8 }}>
            The EMI formula (for non-zero rates) is:{" "}
            <code
              style={{
                fontFamily: "var(--font-geist-mono)",
                background: "var(--panel-soft)",
                padding: "1px 5px",
                borderRadius: 4,
              }}
            >
              P × r(1+r)<sup>n</sup> / ((1+r)<sup>n</sup> - 1)
            </code>
            , where P is the financed amount, r is the monthly rate, and n is
            total months.
          </p>
          <p style={{ marginTop: 8 }}>
            The income estimate assumes the 28% debt-to-income rule — lenders
            typically cap monthly debt payments at 28% of gross monthly income.
            This is a conservative planning reference, not a lender&apos;s exact
            calculation.
          </p>
          <p style={{ marginTop: 8 }}>
            Actual loan offers depend on credit score, lender guidelines, and
            other factors. This calculator uses list price, not negotiation or
            trade-in value.
          </p>
        </div>
      </details>
    </div>
  );
}
