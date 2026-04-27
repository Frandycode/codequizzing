/**
 * storage.js
 * Thin wrappers around localStorage for persisting per-topic progress.
 *
 * Stored shape (JSON):
 * {
 *   [topicId]: {
 *     bestScore:  number,
 *     bestPct:    number,
 *     totalXP:    number,
 *     attempts:   number,
 *     lastMode:   string|null,
 *     history:    Array<{ date, score, total, pct, mode }>
 *   }
 * }
 */

import { STORAGE_KEY } from "../data/shared/constants";

const BOOKMARKS_KEY = "learninghub_bookmarks";

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function getTopicRecord(topicId) {
  const all = loadProgress();
  return all[topicId] || {
    bestScore: 0, bestPct: 0, totalXP: 0, attempts: 0, lastMode: null, history: [],
  };
}

export function updateTopicRecord(topicId, { score, total, xpEarned, mode }) {
  const all = loadProgress();
  const prev = all[topicId] || {
    bestScore: 0, bestPct: 0, totalXP: 0, attempts: 0, lastMode: null, history: [],
  };
  const pct = Math.round((score / total) * 100);
  const historyEntry = { date: new Date().toISOString(), score, total, pct, mode };
  all[topicId] = {
    bestScore: Math.max(prev.bestScore, score),
    bestPct:   Math.max(prev.bestPct, pct),
    totalXP:   prev.totalXP + xpEarned,
    attempts:  prev.attempts + 1,
    lastMode:  mode,
    history:   [...(prev.history || []), historyEntry].slice(-20),
  };
  saveProgress(all);
  return all[topicId];
}

export function clearProgress() {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
}

export function clearSelectedProgress(topicIds) {
  const all = loadProgress();
  topicIds.forEach((id) => { delete all[id]; });
  saveProgress(all);
}

// ── Bookmarks ────────────────────────────────────────────────────────────────

export function loadBookmarks() {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function toggleBookmark(questionId) {
  const bm = loadBookmarks();
  if (bm.has(questionId)) bm.delete(questionId);
  else bm.add(questionId);
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify([...bm]));
  } catch {}
  return bm;
}

export function isBookmarked(questionId) {
  return loadBookmarks().has(questionId);
}

// ── User profile / settings ───────────────────────────────────────────────────
const USERNAME_KEY     = "cq_username";
const AVATAR_KEY       = "cq_avatar";
const STREAK_KEY       = "cq_streak";
const LAST_SESSION_KEY = "cq_last_session";
const SETTINGS_KEY     = "cq_settings";

export function loadUsername() {
  try { return localStorage.getItem(USERNAME_KEY) || null; } catch { return null; }
}
export function saveUsername(name) {
  try { localStorage.setItem(USERNAME_KEY, name.trim()); } catch {}
}
export function clearUsername() {
  try { localStorage.removeItem(USERNAME_KEY); } catch {}
}
export function loadAvatar() {
  try { return localStorage.getItem(AVATAR_KEY) || null; } catch { return null; }
}
export function saveAvatar(id) {
  try { localStorage.setItem(AVATAR_KEY, id); } catch {}
}

// ── Streak ────────────────────────────────────────────────────────────────────
export function loadStreak() {
  try { return JSON.parse(localStorage.getItem(STREAK_KEY) || "null") || { count: 0, lastDate: null }; }
  catch { return { count: 0, lastDate: null }; }
}
export function touchStreak() {
  const today = new Date().toISOString().slice(0, 10);
  const s = loadStreak();
  if (s.lastDate === today) return s;
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const updated = { count: s.lastDate === yesterday ? s.count + 1 : 1, lastDate: today };
  try { localStorage.setItem(STREAK_KEY, JSON.stringify(updated)); } catch {}
  return updated;
}

// ── Last session ──────────────────────────────────────────────────────────────
export function loadLastSession() {
  try { return JSON.parse(localStorage.getItem(LAST_SESSION_KEY) || "null"); }
  catch { return null; }
}
export function saveLastSession(data) {
  try { localStorage.setItem(LAST_SESSION_KEY, JSON.stringify({ ...data, date: new Date().toISOString() })); } catch {}
}

// ── App settings ──────────────────────────────────────────────────────────────
const DEFAULT_SETTINGS = {
  defaultDifficulty: "beginner",
  defaultQuestionCount: 10,
  defaultTimer: 0,
  soundEnabled: true,
  breakReminder: "auto",
};
export function loadSettings() {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") }; }
  catch { return { ...DEFAULT_SETTINGS }; }
}
export function saveSetting(key, value) {
  const s = loadSettings();
  s[key] = value;
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch {}
}
export function clearAllData() {
  const keys = [STORAGE_KEY, BOOKMARKS_KEY, STREAK_KEY, LAST_SESSION_KEY, "cq_tutorial_progress"];
  keys.forEach(k => { try { localStorage.removeItem(k); } catch {} });
}
