/**
 * flashcards.js
 * Flashcard mastery storage + deck-building utilities.
 *
 * Mastery storage shape (localStorage):
 * {
 *   [questionId]: {
 *     mastered:     boolean,
 *     reviewCount:  number,
 *     gotItCount:   number,
 *     lastReviewed: ISO string | null,
 *   }
 * }
 *
 * Wrong-questions registry:
 * { [questionId]: topicId }
 */

const FC_KEY    = "learninghub_fc_mastery";
const WRONG_KEY = "learninghub_wrong_ids";

// ── Mastery ──────────────────────────────────────────────────────────────────

export function loadMastery() {
  try { return JSON.parse(localStorage.getItem(FC_KEY) || "{}"); }
  catch { return {}; }
}

export function saveMastery(data) {
  try { localStorage.setItem(FC_KEY, JSON.stringify(data)); } catch {}
}

export function getCardRecord(qid) {
  const m = loadMastery();
  return m[qid] || { mastered: false, reviewCount: 0, gotItCount: 0, lastReviewed: null };
}

export function markCard(qid, gotIt) {
  const m   = loadMastery();
  const rec = m[qid] || { mastered: false, reviewCount: 0, gotItCount: 0, lastReviewed: null };
  const newGot = rec.gotItCount + (gotIt ? 1 : 0);
  m[qid] = {
    mastered:     newGot >= 3,          // mastered after 3 consecutive "Got it"
    reviewCount:  rec.reviewCount + 1,
    gotItCount:   gotIt ? newGot : 0,   // reset streak on miss
    lastReviewed: new Date().toISOString(),
  };
  saveMastery(m);
  return m[qid];
}

export function resetCardMastery(qid) {
  const m = loadMastery();
  delete m[qid];
  saveMastery(m);
}

// ── Wrong-question registry ──────────────────────────────────────────────────

export function loadWrongIds() {
  try { return JSON.parse(localStorage.getItem(WRONG_KEY) || "{}"); }
  catch { return {}; }
}

export function recordWrongAnswers(questions, answers) {
  const wrong = loadWrongIds();
  questions.forEach((q, i) => {
    if (answers[i] === "incorrect") wrong[q.id] = true;
  });
  try { localStorage.setItem(WRONG_KEY, JSON.stringify(wrong)); } catch {}
}

export function clearWrongIds() {
  try { localStorage.removeItem(WRONG_KEY); } catch {}
}

export function clearWrongId(qid) {
  const wrong = loadWrongIds();
  delete wrong[qid];
  try { localStorage.setItem(WRONG_KEY, JSON.stringify(wrong)); } catch {}
}

// ── Deck builders ────────────────────────────────────────────────────────────

/**
 * Build a flashcard array from raw question objects.
 * Each card = { id, front, back, hint, rationale, topicId, topicLabel }
 */
export function buildCards(questions, topicId = "", topicLabel = "") {
  return questions.map((q) => {
    const correct = q.answerOptions.find((o) => o.isCorrect);
    return {
      id:         q.id,
      front:      q.question,
      back:       correct?.text || "—",
      hint:       q.hint || "",
      rationale:  correct?.rationale || "",
      topicId,
      topicLabel,
    };
  });
}

/**
 * Build a bookmarks deck from all topics.
 * @param {object[]} allTopics   - full quizLibrary
 * @param {Set}      bookmarkSet - from loadBookmarks()
 */
export function buildBookmarkDeck(allTopics, bookmarkSet) {
  const cards = [];
  allTopics.forEach((t) => {
    t.questions.forEach((q) => {
      if (bookmarkSet.has(q.id)) {
        cards.push(...buildCards([q], t.id, t.topic));
      }
    });
  });
  return cards;
}

/**
 * Build a growth-areas deck from wrong-question registry.
 */
export function buildGrowthDeck(allTopics) {
  const wrong = loadWrongIds();
  const ids   = new Set(Object.keys(wrong));
  const cards = [];
  allTopics.forEach((t) => {
    t.questions.forEach((q) => {
      if (ids.has(q.id)) {
        cards.push(...buildCards([q], t.id, t.topic));
      }
    });
  });
  return cards;
}

/**
 * Build a custom deck from a subset of question IDs.
 */
export function buildCustomDeck(allTopics, selectedIds) {
  const set   = new Set(selectedIds);
  const cards = [];
  allTopics.forEach((t) => {
    t.questions.forEach((q) => {
      if (set.has(q.id)) {
        cards.push(...buildCards([q], t.id, t.topic));
      }
    });
  });
  return cards;
}
