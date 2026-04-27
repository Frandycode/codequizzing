/**
 * SessionSetupScreen.jsx
 * Shared settings UI for Quiz, Test, and Puzzle.
 * Props:
 *   type          — "quiz" | "test" | "puzzle"
 *   topic         — { topic/title, stack, questions[] }
 *   isDark
 *   stackColor
 *   onStart(settings) — called with { limit, mode, timer }
 *   onBack
 *   onGoRobotBattle
 */

import { useState } from "react";
import { Keyboard, Swords } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import { MODES, TIMER_OPTIONS, MIN_QUESTIONS, MAX_QUESTIONS } from "../data/shared/constants";
import { loadSettings } from "../utils/storage";

const MICONS = { beginner: FaSeedling, advanced: FaBolt, pro: FaFire };
const SETTINGS_KEY = "cq_session_prefs";

function loadPrefs() {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}"); } catch { return {}; }
}
function savePrefs(p) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(p)); } catch {}
}

const TYPE_LABEL = { quiz: "Quiz", test: "Test", puzzle: "Puzzle" };

export default function SessionSetupScreen({ type, topic, isDark, stackColor, onStart, onBack, onGoRobotBattle }) {
  const poolSize = topic.questions?.length || 0;
  const maxQ     = Math.min(MAX_QUESTIONS, poolSize);
  const prefs    = loadPrefs();
  const appSettings = loadSettings();   // user's saved defaults from SettingsSheet
  const [showBattleConfirm, setShowBattleConfirm] = useState(false);

  // Session prefs override app settings which override hardcoded defaults
  const [limit, setLimit] = useState(Math.min(prefs.numQuestions ?? appSettings.defaultQuestionCount ?? MIN_QUESTIONS, maxQ));
  const [mode,  setMode]  = useState(prefs.difficulty ?? appSettings.defaultDifficulty ?? "beginner");
  const [timer, setTimer] = useState(prefs.timer ?? appSettings.defaultTimer ?? 0);

  const topicName = topic.topic || topic.title || "";
  const label     = TYPE_LABEL[type] || "Quiz";
  const col       = stackColor || "#4a7cf7";

  const handleStart = () => {
    savePrefs({ numQuestions: limit, difficulty: mode, timer });
    onStart({ limit, mode, timer });
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "18px 16px 24px" }}>

      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: isDark ? "#e2e4e9" : "#181a22", marginBottom: 4 }}>
          Set up your {label.toLowerCase()}
        </div>
        <div style={{ fontSize: 12.5, color: "#6b7280" }}>
          {topic.stack} · {poolSize} question{poolSize !== 1 ? "s" : ""} in pool
        </div>
      </div>

      {/* Number of questions */}
      <div style={{
        padding: "10px 14px", borderRadius: 14, marginBottom: 16,
        background: isDark ? "rgba(255,255,255,.04)" : "#fff",
        border: `1px solid ${isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"}`,
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>
          Number of questions
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <span style={{ fontSize: 24, fontWeight: 800, color: col, minWidth: 28 }}>{limit}</span>
          <input
            type="range" min={MIN_QUESTIONS} max={maxQ} value={limit}
            onChange={(e) => setLimit(+e.target.value)}
            style={{ flex: 1, accentColor: col, cursor: "pointer" }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6b7280" }}>
          <span>{MIN_QUESTIONS}</span><span>{maxQ}</span>
        </div>
      </div>

      {/* Difficulty */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
          Difficulty
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {Object.values(MODES).map((m) => {
            const MIcon   = MICONS[m.id] || FaSeedling;
            const active  = mode === m.id;
            return (
              <button key={m.id} onClick={() => setMode(m.id)} style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "13px 16px", borderRadius: 12,
                border: `1.5px solid ${active ? m.color + "66" : (isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)")}`,
                background: active ? `${m.color}14` : (isDark ? "rgba(255,255,255,.03)" : "#fff"),
                cursor: "pointer", textAlign: "left", transition: "all .15s",
              }}>
                <span style={{ color: active ? m.color : (isDark ? "#4b5563" : "#c9cdd6"), flexShrink: 0 }}>
                  <MIcon size={16} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: active ? m.color : (isDark ? "#e2e4e9" : "#181a22"), marginBottom: 2 }}>
                    {m.label}
                  </div>
                  <div style={{ fontSize: 11.5, color: "#6b7280", lineHeight: 1.4 }}>{m.desc}</div>
                </div>
                <div style={{
                  width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                  border: `2px solid ${active ? m.color : (isDark ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.2)")}`,
                  background: active ? m.color : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {active && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Timer — not shown for Puzzle */}
      {type !== "puzzle" && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
            Timer per question
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {TIMER_OPTIONS.map((t) => {
              const active = timer === t;
              return (
                <button key={t} onClick={() => setTimer(t)} style={{
                  padding: "7px 14px", borderRadius: 999,
                  border: `1.5px solid ${active ? col : (isDark ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.12)")}`,
                  background: active ? `${col}18` : "transparent",
                  color: active ? col : (isDark ? "#9ca3af" : "#6b7280"),
                  fontFamily: "inherit", fontSize: 13, fontWeight: active ? 700 : 500,
                  cursor: "pointer", transition: "all .15s",
                }}>
                  {t === 0 ? "No timer" : `${t}s`}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Keyboard shortcuts */}
      <div style={{
        display: "flex", alignItems: "flex-start", gap: 10,
        padding: "10px 14px", borderRadius: 10, marginBottom: 16,
        background: isDark ? "rgba(255,255,255,.03)" : "rgba(0,0,0,.03)",
        border: `1px solid ${isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.06)"}`,
      }}>
        <Keyboard size={14} color="#6b7280" style={{ marginTop: 1, flexShrink: 0 }} />
        <div style={{ fontSize: 11.5, color: "#6b7280", lineHeight: 1.7 }}>
          Press {["A","B","C","D"].map((k) => <Kbd key={k}>{k}</Kbd>)} to select,&nbsp;
          <Kbd>↵</Kbd> or <Kbd>Space</Kbd> to advance,&nbsp;
          <Kbd>H</Kbd> hint, <Kbd>S</Kbd> skip.
        </div>
      </div>

      {/* Wanna play a game? */}
      {onGoRobotBattle && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, textAlign: "center", color: isDark ? "#4b5563" : "#6b7280", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Wanna play a game?
          </div>
          <button onClick={() => setShowBattleConfirm(true)} style={{
            width: "100%", padding: "12px 0", borderRadius: 12,
            border: `1.5px solid rgba(201,168,76,.3)`,
            background: "rgba(201,168,76,.08)",
            color: "#c9a84c", fontFamily: "inherit", fontSize: 13.5, fontWeight: 700,
            cursor: "pointer", transition: "all .15s",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            <Swords size={16} /> Robot Battle
          </button>
        </div>
      )}

      {/* Robot Battle confirm mini-popup */}
      {showBattleConfirm && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 200,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: "rgba(0,0,0,.55)", backdropFilter: "blur(4px)",
        }} onClick={() => setShowBattleConfirm(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: isDark ? "#1a1c25" : "#fff",
            border: `1px solid ${isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)"}`,
            borderRadius: 18, padding: "24px 22px", width: 280, textAlign: "center",
            boxShadow: "0 20px 60px rgba(0,0,0,.4)",
          }}>
            <Swords size={28} color="#c9a84c" style={{ marginBottom: 10 }} />
            <div style={{ fontSize: 15, fontWeight: 800, color: isDark ? "#e2e4e9" : "#181a22", marginBottom: 6 }}>
              Leave {TYPE_LABEL[type] || "session"}?
            </div>
            <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.5, marginBottom: 20 }}>
              Your current progress won't be saved. Head to Robot Battle instead?
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setShowBattleConfirm(false)} style={{
                flex: 1, padding: "10px 0", borderRadius: 10,
                border: `1px solid ${isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)"}`,
                background: "transparent", color: isDark ? "#d1d5db" : "#374151",
                fontFamily: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer",
              }}>Stay</button>
              <button onClick={() => { setShowBattleConfirm(false); onGoRobotBattle(); }} style={{
                flex: 1, padding: "10px 0", borderRadius: 10, border: "none",
                background: "rgba(201,168,76,.15)", color: "#c9a84c",
                fontFamily: "inherit", fontSize: 13, fontWeight: 700, cursor: "pointer",
              }}>
                <Swords size={13} style={{ marginRight: 5, verticalAlign: "middle" }} />
                Battle!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Start button */}
      <button onClick={handleStart} style={{
        width: "100%", padding: "14px 0", borderRadius: 14, border: "none",
        background: col, color: "#fff",
        fontFamily: "inherit", fontSize: 15, fontWeight: 800,
        cursor: "pointer", transition: "opacity .15s",
        letterSpacing: "0.01em",
      }}>
        Start {label}
      </button>
    </div>
  );
}

function Kbd({ children }) {
  return (
    <span style={{
      display: "inline-block", padding: "1px 5px", borderRadius: 4,
      background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.15)",
      fontFamily: "monospace", fontSize: 10.5, fontWeight: 700,
      color: "#9ca3af", margin: "0 1px",
    }}>
      {children}
    </span>
  );
}
