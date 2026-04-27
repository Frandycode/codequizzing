/**
 * challengeLibrary.js — barrel for coding challenges
 *
 * Each entry exported to the view:
 *   id          — unique string
 *   stack       — display name matching StackIcon keys
 *   level       — "beginner" | "advanced" | "pro"
 *   title       — challenge name
 *   topic       — grouping label
 *   difficulty  — 1–3 (star rating)
 *   timeEst     — rough time string
 *   skills      — string[] tags
 *   brief       — task description
 *   code        — array of line/blank objects
 *   outro       — what the student practised
 */

import pythonChallengesBeginner from "./python/challenges/beginner";

const challengeLibrary = [

  // ── Python — Beginner ────────────────────────────────────────────────────
  ...pythonChallengesBeginner.map((c) => ({
    ...c,
    stack: "Python",
    level: "beginner",
  })),

];

export default challengeLibrary;
