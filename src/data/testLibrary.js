/**
 * testLibrary.js — barrel for fill-in-the-blank test banks
 *
 * Each entry:
 *   id         — "stack-test-level-NN"
 *   stack      — display name matching StackIcon keys
 *   topic      — topic label shown on the card
 *   questions  — array of fill-in-the-blank question objects
 *
 * Question shape:
 *   id          — unique string
 *   prompt      — sentence with ___ as the blank
 *   answer      — canonical correct answer (comparison is trimmed + case-insensitive)
 *   alts        — [] additional accepted answers (optional)
 *   hint        — one-sentence nudge
 *   explanation — why the answer is correct
 */

import pythonTestsBeginner from "./python/tests/beginner";

const testLibrary = [

  // ── Python — Beginner ────────────────────────────────────────────────────
  ...pythonTestsBeginner.topics.map((t) => ({
    id:        t.id,
    stack:     "Python",
    level:     "beginner",
    topic:     t.topic,
    questions: t.questions,
  })),

];

export default testLibrary;
