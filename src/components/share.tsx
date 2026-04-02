"use client"

import { useState, useCallback } from "react"

type ShareState = "idle" | "success" | "error"

export function ShareButton({
  getShareUrl,
  label = "Share results",
}: {
  getShareUrl: () => string
  label?: string
}) {
  const [state, setState] = useState<ShareState>("idle")

  const handleShare = useCallback(async () => {
    const url = getShareUrl()

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Echo Finance Calculator",
          url,
        })
        setState("success")
      } else {
        await navigator.clipboard.writeText(url)
        setState("success")
        setTimeout(() => setState("idle"), 2000)
      }
    } catch {
      setState("error")
      setTimeout(() => setState("idle"), 2000)
    }
  }, [getShareUrl])

  return (
    <button
      type="button"
      onClick={handleShare}
      className="button-secondary"
      style={{
        fontSize: 13,
        padding: "8px 16px",
      }}
    >
      {state === "success" ? "Copied!" : state === "error" ? "Failed to share" : label}
    </button>
  )
}

export function ComparisonBar({
  baselineLabel,
  acceleratedLabel,
  baselineValue,
  acceleratedValue,
  formatValue,
}: {
  baselineLabel: string
  acceleratedLabel: string
  baselineValue: number
  acceleratedValue: number
  formatValue: (v: number) => string
}) {
  const maxValue = Math.max(baselineValue, acceleratedValue)
  const baselineWidth = maxValue > 0 ? (baselineValue / maxValue) * 100 : 0
  const acceleratedWidth = maxValue > 0 ? (acceleratedValue / maxValue) * 100 : 0

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          <span style={{ fontSize: 12, color: "var(--muted)" }}>{baselineLabel}</span>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{formatValue(baselineValue)}</span>
        </div>
        <div
          style={{
            height: 8,
            background: "var(--panel-soft)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${baselineWidth}%`,
              background: "var(--line-strong)",
              borderRadius: 4,
              transition: "width 0.3s ease",
            }}
          />
        </div>
      </div>

      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          <span style={{ fontSize: 12, color: "var(--accent)" }}>{acceleratedLabel}</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>
            {formatValue(acceleratedValue)}
          </span>
        </div>
        <div
          style={{
            height: 8,
            background: "var(--panel-soft)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${acceleratedWidth}%`,
              background: "var(--accent)",
              borderRadius: 4,
              transition: "width 0.3s ease",
            }}
          />
        </div>
      </div>
    </div>
  )
}