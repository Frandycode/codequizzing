/**
 * rank.js
 * Computes the user's chess rank badge based on total XP + streak bonus.
 * Color (green/orange/red) reflects the level they've been studying most.
 *
 * Tiers (effective XP):
 *   Pawn   0 – 149
 *   Knight 150 – 399
 *   Bishop 400 – 799
 *   Rook   800 – 1 499
 *   Queen  1 500 – 2 999
 *   King   3 000 +
 *
 * Streak bonus (added to effective XP only, not saved):
 *   3-6 days   +50
 *   7-13 days  +150
 *   14+ days   +300
 */

import { loadProgress, loadStreak } from "./storage";

export const CHESS_RANKS = [
  { id: "pawn",   label: "Pawn",   minXP: 0    },
  { id: "knight", label: "Knight", minXP: 150  },
  { id: "bishop", label: "Bishop", minXP: 400  },
  { id: "rook",   label: "Rook",   minXP: 800  },
  { id: "queen",  label: "Queen",  minXP: 1500 },
  { id: "king",   label: "King",   minXP: 3000 },
];

// Color thresholds (based on share of recent sessions per mode)
const PRO_THRESHOLD  = 0.30; // 30 %+ pro sessions → red
const ADV_THRESHOLD  = 0.35; // 35 %+ advanced sessions → orange

export const RANK_COLORS = {
  beginner: "#22c55e",
  advanced: "#f59e0b",
  pro:      "#ef4444",
};

export function computeRankData() {
  const progress = loadProgress();
  const streak   = loadStreak();

  // ── Total XP ─────────────────────────────────────────────────────────────
  const totalXP = Object.values(progress).reduce(
    (sum, r) => sum + (r.totalXP || 0),
    0,
  );

  // ── Streak bonus ─────────────────────────────────────────────────────────
  let streakBonus = 0;
  if (streak.count >= 14) streakBonus = 300;
  else if (streak.count >= 7) streakBonus = 150;
  else if (streak.count >= 3) streakBonus = 50;

  const effectiveXP = totalXP + streakBonus;

  // ── Rank tier ─────────────────────────────────────────────────────────────
  let rankIdx = 0;
  for (let i = 0; i < CHESS_RANKS.length; i++) {
    if (effectiveXP >= CHESS_RANKS[i].minXP) rankIdx = i;
  }
  const rank     = CHESS_RANKS[rankIdx];
  const nextRank = CHESS_RANKS[rankIdx + 1] || null;

  const pctToNext = nextRank
    ? Math.min(100, Math.round(
        ((effectiveXP - rank.minXP) / (nextRank.minXP - rank.minXP)) * 100,
      ))
    : 100;
  const xpToNext = nextRank ? Math.max(0, nextRank.minXP - effectiveXP) : 0;

  // ── Color: dominant study level (last 10 sessions per topic) ─────────────
  let bCount = 0, aCount = 0, pCount = 0;
  Object.values(progress).forEach((rec) => {
    (rec.history || []).slice(-10).forEach((h) => {
      if      (h.mode === "beginner") bCount++;
      else if (h.mode === "advanced") aCount++;
      else if (h.mode === "pro")      pCount++;
    });
  });
  const totalSessions = bCount + aCount + pCount;

  let colorKey = "beginner";
  if (totalSessions > 0) {
    if (pCount / totalSessions >= PRO_THRESHOLD)  colorKey = "pro";
    else if (aCount / totalSessions >= ADV_THRESHOLD) colorKey = "advanced";
  }
  const color      = RANK_COLORS[colorKey];
  const colorLabel = colorKey.charAt(0).toUpperCase() + colorKey.slice(1);

  // ── Extra stats for the stats page ────────────────────────────────────────
  let totalAttempts = 0;
  let bestPct       = 0;
  let pctSum        = 0;
  let topicsTried   = 0;
  const allHistory  = [];

  Object.entries(progress).forEach(([id, rec]) => {
    if (!rec.attempts) return;
    topicsTried++;
    totalAttempts += rec.attempts;
    if (rec.bestPct > bestPct) bestPct = rec.bestPct;
    pctSum += rec.bestPct;
    (rec.history || []).forEach((h) => allHistory.push({ ...h, topicId: id }));
  });

  const avgScore = topicsTried ? Math.round(pctSum / topicsTried) : 0;

  // Recent sessions sorted newest-first
  const recentSessions = allHistory
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 8);

  // Mode distribution across ALL history
  let totalB = 0, totalA = 0, totalP = 0;
  allHistory.forEach((h) => {
    if      (h.mode === "beginner") totalB++;
    else if (h.mode === "advanced") totalA++;
    else if (h.mode === "pro")      totalP++;
  });
  const modeDist = { beginner: totalB, advanced: totalA, pro: totalP };

  return {
    rank, rankIdx, nextRank,
    totalXP, effectiveXP, streakBonus,
    pctToNext, xpToNext,
    streak, color, colorKey, colorLabel,
    totalAttempts, bestPct, avgScore, topicsTried,
    recentSessions, modeDist,
  };
}
