/**
 * constants.js — App-wide configuration constants.
 */

export const MODES = {
  beginner: {
    id:          "beginner",
    label:       "Beginner",
    icon:        "🌱",
    color:       "#22c55e",
    desc:        "Hints always available. Skip & jump between questions freely.",
    hintsFor:    () => Infinity,
    canSkip:     true,
    skipWarning: false,
    skipLimit:   () => Infinity,      // unlimited skips
    xpMultiplier: 1.0,
  },
  advanced: {
    id:          "advanced",
    label:       "Advanced",
    icon:        "⚡",
    color:       "#f59e0b",
    desc:        "Limited hints. Skip limit — skipped = wrong.",
    hintsFor:    (n) => Math.floor(n / 5),   // 5→1, 10→2, 15→3, 20→4
    canSkip:     true,
    skipWarning: true,
    skipLimit:   (n) => Math.floor(n / 5),   // same ratio as hints
    xpMultiplier: 1.5,
  },
  pro: {
    id:          "pro",
    label:       "Pro",
    icon:        "🔥",
    color:       "#ef4444",
    desc:        "No hints. No skipping. Answer every question.",
    hintsFor:    () => 0,
    canSkip:     false,
    skipWarning: false,
    skipLimit:   () => 0,
    xpMultiplier: 2.0,
  },
};

export const TIMER_OPTIONS  = [0, 15, 30, 45, 60];
export const XP_PER_CORRECT = 10;
export const XP_STREAK_BONUS= 5;
export const STORAGE_KEY    = "learninghub_progress";
export const LABELS         = ["A", "B", "C", "D"];
export const MIN_QUESTIONS  = 5;
export const MAX_QUESTIONS  = 20;

// Fixed display order for stack tabs everywhere in the app
export const STACK_ORDER = ["Linux","Git","Python","JavaScript","DSA"];


export const SESSION_BREAK_LIMIT = 30; // questions before forced break

// ── Brand palette ─────────────────────────────────────────────────────────────
export const BRAND = {
  primary:   "#c9a84c",   // gold  — logo, active tabs, key CTAs
  secondary: "#8b95a5",   // slate — inactive icons, secondary text
  primaryDim: "rgba(201,168,76,.15)",
  primaryBorder: "rgba(201,168,76,.3)",
};
