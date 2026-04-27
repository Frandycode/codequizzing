/**
 * tutorialStorage.js
 * Tracks per-lesson completion for the Tutorials section.
 *
 * Stored shape:
 * {
 *   [lessonId]: {
 *     testPassed:   boolean,  // Pop Quiz passed (+50%)
 *     puzzlePassed: boolean,  // Puzzle passed (+50%)
 *     testScore:    number,   // best pop quiz score (0-100)
 *     puzzleScore:  number,   // best puzzle score (0-100)
 *     completedAt:  string|null
 *   }
 * }
 *
 * Scoring: 5 questions × 10% each = 50% per section. 100% = fully complete.
 * A section is "passed" when its score >= 60 (3/5 correct).
 */

const TUTORIAL_KEY = "cq_tutorial_progress";

export function loadTutorialProgress() {
  try {
    const raw = localStorage.getItem(TUTORIAL_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveTutorialProgress(data) {
  try {
    localStorage.setItem(TUTORIAL_KEY, JSON.stringify(data));
  } catch {}
}

export function getLessonRecord(lessonId) {
  const all = loadTutorialProgress();
  return all[lessonId] || {
    testPassed: false, puzzlePassed: false,
    testScore: 0, puzzleScore: 0, completedAt: null,
  };
}

/** Mark pop quiz as passed. score = 0-100 (% correct). Passes at >= 60. */
export function markTestPassed(lessonId, score = 100) {
  const all = loadTutorialProgress();
  const prev = all[lessonId] || { testPassed: false, puzzlePassed: false, testScore: 0, puzzleScore: 0, completedAt: null };
  const passed = score >= 60;
  const updated = {
    ...prev,
    testPassed: prev.testPassed || passed,
    testScore: Math.max(prev.testScore, score),
    completedAt: (prev.testPassed || passed) && prev.puzzlePassed
      ? (prev.completedAt || new Date().toISOString())
      : prev.completedAt,
  };
  all[lessonId] = updated;
  saveTutorialProgress(all);
  return updated;
}

/** Mark puzzle as passed. score = 0-100. Passes at >= 60. */
export function markPuzzlePassed(lessonId, score = 100) {
  const all = loadTutorialProgress();
  const prev = all[lessonId] || { testPassed: false, puzzlePassed: false, testScore: 0, puzzleScore: 0, completedAt: null };
  const passed = score >= 60;
  const updated = {
    ...prev,
    puzzlePassed: prev.puzzlePassed || passed,
    puzzleScore: Math.max(prev.puzzleScore, score),
    completedAt: prev.testPassed && (prev.puzzlePassed || passed)
      ? (prev.completedAt || new Date().toISOString())
      : prev.completedAt,
  };
  all[lessonId] = updated;
  saveTutorialProgress(all);
  return updated;
}

/** Returns 0, 50, or 100 */
export function getLessonCompletion(lessonId) {
  const rec = getLessonRecord(lessonId);
  return (rec.testPassed ? 50 : 0) + (rec.puzzlePassed ? 50 : 0);
}

export function clearTutorialProgress() {
  try { localStorage.removeItem(TUTORIAL_KEY); } catch {}
}

/** Clear a single lesson's progress */
export function clearTutorialLesson(lessonId) {
  const all = loadTutorialProgress();
  delete all[lessonId];
  saveTutorialProgress(all);
}
