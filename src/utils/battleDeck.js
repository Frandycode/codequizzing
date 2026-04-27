/**
 * battleDeck.js
 * Builds a randomised battle deck from ALL existing question banks.
 *
 * Sources (auto-expanded as new stacks/tutorials are added):
 *   1. quizLibrary      → MCQ questions  (every stack & level)
 *   2. tutorialLibrary  → popQuizQuestions (MCQ) + puzzleQuestions (puzzle)
 *
 * Returned question shape:
 *   { type: "mcq",    id, question, hint, answerOptions }
 *   { type: "puzzle", id, prompt, lines, tokens, answer, hint }
 */
import quizLibrary     from "../data/quizLibrary";
import tutorialLibrary from "../data/tutorialLibrary";
import { shuffle }     from "./shuffle";

/** Derive level string from a quizLibrary entry id */
function levelFromId(id = "") {
  if (id.includes("-pro-"))      return "pro";
  if (id.includes("-advanced-")) return "advanced";
  return "beginner";
}

/**
 * buildBattleDeck(stack, level, count)
 * Returns a shuffled array of `count` battle questions for the given stack/level.
 * If the pool is smaller than count, returns the full pool shuffled.
 */
export function buildBattleDeck(stack, level, count = 12) {
  const pool = [];

  // ── 1. Quiz MCQ ──────────────────────────────────────────────────────────
  quizLibrary
    .filter((t) => t.stack === stack && levelFromId(t.id) === level)
    .forEach((topic) => {
      topic.questions.forEach((q) => {
        pool.push({ type: "mcq", ...q });
      });
    });

  // ── 2. Tutorial popQuizQuestions (MCQ) + puzzleQuestions ─────────────────
  tutorialLibrary
    .filter((l) => l.stack === stack && l.level === level)
    .forEach((lesson) => {
      (lesson.popQuizQuestions || []).forEach((q) => {
        pool.push({ type: "mcq", ...q });
      });
      (lesson.puzzleQuestions || []).forEach((q) => {
        pool.push({ type: "puzzle", ...q });
      });
    });

  return shuffle(pool).slice(0, count);
}

/** Returns total question count available for a stack/level (for UI display) */
export function getPoolSize(stack, level) {
  let total = 0;

  quizLibrary
    .filter((t) => t.stack === stack && levelFromId(t.id) === level)
    .forEach((t) => { total += t.questions.length; });

  tutorialLibrary
    .filter((l) => l.stack === stack && l.level === level)
    .forEach((l) => {
      total += (l.popQuizQuestions || []).length;
      total += (l.puzzleQuestions  || []).length;
    });

  return total;
}
