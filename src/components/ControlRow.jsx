/**
 * ControlRow.jsx
 * Exactly matches the hand-drawn mockup:
 *
 *   [↺ Start Over]  [skip ── 2 left ──]  (hint 2)
 *   [          Next / Submit button          ]
 *
 * Props:
 *   mode           "beginner" | "advanced" | "pro"
 *   onStartOver, onSkip, onHint, skipsLeft, hintsLeft, hintOpen, isDark, blurred
 *   actionLabel    string   — label for the bottom button
 *   onAction       fn
 *   actionDisabled bool
 *   actionColor    string   — hex accent for submit/next button
 */
import { RefreshCw } from "lucide-react";
import { FaRegLightbulb } from "react-icons/fa6";
import { BsSkipForwardFill } from "react-icons/bs";

export default function ControlRow({
  mode = "beginner",
  onStartOver,
  onSkip,
  skipsLeft,
  canSkip = true,
  onHint,
  hintsLeft,
  hintOpen = false,
  isDark,
  actionLabel,
  onAction,
  actionDisabled = false,
  actionColor,
}) {
  const showSkip = mode !== "pro";
  const showHint = mode !== "pro" && !!onHint;
  const isAdvanced = mode === "advanced";

  const skipEmpty    = isAdvanced && skipsLeft === 0;
  const hintEmpty    = isAdvanced && hintsLeft === 0;
  const skipDisabled = !canSkip || skipEmpty;
  const hintDisabled = hintEmpty && !hintOpen;

  const actionBg = actionDisabled
    ? (isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.07)")
    : actionColor || (isDark ? "#e2e4e9" : "#1a1c23");
  const actionFg = actionDisabled
    ? (isDark ? "#374151" : "#c9cdd6")
    : actionColor ? "#fff" : (isDark ? "#111318" : "#fff");

  return (
    <div style={{
      flexShrink: 0,
      padding: "10px 16px 4px",
    }}>

      {/* Row 1: [Start Over] [skip - wide] (hint) */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>

        <button onClick={onStartOver} style={{
          display: "flex", alignItems: "center", gap: 5,
          padding: "8px 12px", borderRadius: 10, border: "none",
          background: isDark ? "#1e2130" : "#e5e7eb",
          color: isDark ? "#9ba3af" : "#6b7280",
          fontSize: 12, fontWeight: 700, fontFamily: "inherit",
          cursor: "pointer", flexShrink: 0, whiteSpace: "nowrap",
        }}>
          <RefreshCw size={11} />
          Start Over
        </button>

        {showSkip ? (
          <button
            onClick={skipDisabled ? undefined : onSkip}
            disabled={skipDisabled}
            style={{
              flex: 1,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              padding: "8px 12px", borderRadius: 10,
              border: `1.5px solid ${
                skipDisabled
                  ? (isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)")
                  : (isDark ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.18)")
              }`,
              background: "transparent",
              color: skipDisabled ? (isDark ? "#2d3140" : "#d1d5db") : (isDark ? "#9ba3af" : "#4b5563"),
              fontSize: 12, fontWeight: 700, fontFamily: "inherit",
              cursor: skipDisabled ? "not-allowed" : "pointer",
              opacity: skipDisabled ? 0.5 : 1, whiteSpace: "nowrap",
            }}
          >
            <BsSkipForwardFill size={11} />
            skip
            {isAdvanced && skipsLeft !== Infinity && (
              <span style={{ fontSize: 11, fontWeight: 800, color: skipEmpty ? "#4b5563" : "#f59e0b" }}>
                {skipsLeft} left
              </span>
            )}
          </button>
        ) : (
          <div style={{ flex: 1 }} />
        )}

        {showHint && (
          <button
            onClick={hintDisabled ? undefined : onHint}
            disabled={hintDisabled}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
              padding: "8px 14px", borderRadius: 99,
              border: `1.5px solid ${
                hintOpen ? "#fbbf2466"
                  : hintDisabled ? (isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)")
                  : "rgba(251,191,36,.4)"
              }`,
              background: hintOpen ? "rgba(251,191,36,.12)" : "transparent",
              color: hintDisabled ? (isDark ? "#2d3140" : "#d1d5db") : "#fbbf24",
              fontSize: 12, fontWeight: 700, fontFamily: "inherit",
              cursor: hintDisabled ? "not-allowed" : "pointer",
              opacity: hintDisabled ? 0.5 : 1,
              flexShrink: 0, whiteSpace: "nowrap",
            }}
          >
            <FaRegLightbulb size={12} />
            hint
            {isAdvanced && hintsLeft !== Infinity && (
              <span style={{ fontSize: 11, fontWeight: 800, marginLeft: 3 }}>{hintsLeft}</span>
            )}
          </button>
        )}
      </div>

      {/* Row 2: Action button */}
      {actionLabel && (
        <button
          onClick={actionDisabled ? undefined : onAction}
          disabled={actionDisabled}
          style={{
            width: "100%", padding: "13px 0", borderRadius: 12, border: "none",
            background: actionBg, color: actionFg,
            fontFamily: "inherit", fontSize: 14, fontWeight: 700,
            cursor: actionDisabled ? "not-allowed" : "pointer",
            transition: "background .15s, opacity .15s",
            opacity: actionDisabled ? 0.4 : 1,
            marginBottom: 6,
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
