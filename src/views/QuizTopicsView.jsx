/**
 * QuizTopicsView.jsx  —  Practice › Quiz
 *
 * Mirrors TutorialsView exactly:
 *   TopBar (with level pill)
 *   Stack bar  — icons only
 *   Level tabs — Beginner / Advanced / Pro
 *   Progress bar
 *   Topic cards — question-count badge + name + best-score bar + chevron
 */
import { useState, useMemo } from "react";
import { ChevronRight , Construction } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import TopBar from "../components/TopBar";
import { StackIcon, STACK_ORDER, STACK_META } from "../components/StackIcons";
import quizLibrary from "../data/quizLibrary";
import { loadProgress } from "../utils/storage";
import { useMountDelay } from "../hooks/useMountDelay";
import { SkeletonList } from "../components/Skeleton";

const LEVELS = [
  { id: "beginner", label: "Beginner", icon: <FaSeedling size={11}/>, color: "#22c55e", bg: "rgba(34,197,94,.12)"  },
  { id: "advanced", label: "Advanced", icon: <FaBolt     size={11}/>, color: "#f59e0b", bg: "rgba(245,158,11,.12)" },
  { id: "pro",      label: "Pro",      icon: <FaFire     size={11}/>, color: "#ef4444", bg: "rgba(239,68,68,.12)"  },
];

function inferLevel(topic) {
  const id = topic.id.toLowerCase();
  if (/-pro(-?\d+)?$/.test(id))      return "pro";
  if (/-advanced(-?\d+)?$/.test(id)) return "advanced";
  return "beginner";
}

function scoreColor(pct) {
  if (pct === 100) return "#22c55e";
  if (pct >= 50)   return "#f59e0b";
  return "#4b5563";
}

export default function QuizTopicsView({
  isDark, onToggleDark,
  onBack, onGoHome, onOpenSettings,
  onSelectTopic, onGoFlashcards, onGoStudyGuide,
}) {
  const availableStacks = useMemo(
    () => STACK_ORDER.filter((s) => quizLibrary.some((t) => t.stack === s)),
    []
  );

  const [activeStack, setActiveStack] = useState(availableStacks[0]);
  const [activeLevel, setActiveLevel] = useState("beginner");

  const ready      = useMountDelay();
  const progress   = loadProgress();
  const stackColor = STACK_META[activeStack]?.color || "#c9a84c";

  const handleLevelChange = (lvl) => setActiveLevel(lvl);

  const topics = useMemo(() =>
    quizLibrary.filter(
      (t) => t.stack === activeStack && inferLevel(t) === activeLevel
    ),
  [activeStack, activeLevel]);

  const levelPct = useMemo(() => {
    if (!topics.length) return 0;
    const total = topics.reduce((s, t) => s + (t.questions?.length || 0), 0);
    const done  = topics.reduce((s, t) => {
      const rec = progress[t.id];
      return s + (rec?.attempts > 0 ? (t.questions?.length || 0) : 0);
    }, 0);
    return total > 0 ? Math.round((done / total) * 100) : 0;
  }, [topics, progress]);

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>

      <TopBar
        title="Quiz"
        onBack={onBack}
        isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText="Practicing quizzes on CodeBreeder! #CodeBreeder"
        level={activeLevel}
        onLevelChange={handleLevelChange}
      />

      {/* Stack bar */}
      {!ready ? (
        <div style={{ display:"flex", gap:8, padding:"10px 14px", flexShrink:0,
          borderBottom:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}` }}>
          {[0,60,120,180,240].map(d => (
            <div key={d} className="skel-badge" style={{ width:38, height:38, borderRadius:10, flexShrink:0, animationDelay:`${d}ms` }} />
          ))}
        </div>
      ) : (
      <div style={{
        display: "flex", gap: 8, padding: "10px 14px",
        overflowX: "auto", flexShrink: 0,
        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
      }}>
        {STACK_ORDER.map((s) => {
          const active    = s === activeStack;
          const available = availableStacks.includes(s);
          const col       = STACK_META[s]?.color || "#c9a84c";
          return (
            <button key={s}
              onClick={() => available && setActiveStack(s)}
              disabled={!available}
              title={s} aria-label={s}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                border: `1.5px solid ${active ? col : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)")}`,
                background: active ? `${col}22` : "transparent",
                cursor: available ? "pointer" : "not-allowed",
                opacity: available ? 1 : 0.35,
                transition: "all .18s",
                boxShadow: active ? `0 0 0 1px ${col}44` : "none",
              }}>
              <StackIcon stack={s} size={20} />
            </button>
          );
        })}
      </div>
      )}

      {/* Level tabs */}
      {!ready ? (
        <div style={{ display:"flex", flexShrink:0,
          borderBottom:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}` }}>
          {[0,70,140].map(d => (
            <div key={d} className="skel-line" style={{ flex:1, height:38, borderRadius:0, animationDelay:`${d}ms` }} />
          ))}
        </div>
      ) : (
      <div style={{
        display: "flex",
        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
        flexShrink: 0,
      }}>
        {LEVELS.map(({ id, label, icon, color, bg }) => {
          const active = id === activeLevel;
          return (
            <button key={id} onClick={() => handleLevelChange(id)} style={{
              flex: 1, padding: "9px 0", border: "none", fontFamily: "inherit",
              background: active ? bg : "transparent",
              cursor: "pointer",
              borderBottom: `2.5px solid ${active ? color : "transparent"}`,
              color: active ? color : (isDark ? "#6b7280" : "#9ba3af"),
              fontSize: 12.5, fontWeight: active ? 700 : 500,
              transition: "all .15s",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
            }}>
              <span style={{ color: active ? color : (isDark ? "#4b5563" : "#c9cdd6") }}>{icon}</span>
              {label}
            </button>
          );
        })}
      </div>
      )}

      {/* Progress bar */}
      {!ready ? (
        <div style={{ padding:"10px 18px 2px", flexShrink:0 }}>
          <div className="skel-line" style={{ height:4, borderRadius:2 }} />
        </div>
      ) : (
      <div style={{ padding: "10px 18px 2px", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <div style={{ flex: 1, height: 4, borderRadius: 2, background: isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.07)", overflow: "hidden" }}>
          <div style={{ width: `${levelPct}%`, height: "100%", borderRadius: 2, background: stackColor, transition: "width .4s" }} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, color: stackColor, minWidth: 38, textAlign: "right" }}>
          {levelPct}% done
        </span>
      </div>
      )}

      {/* Topic cards */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 16px 24px" }}>
        {!ready ? (<SkeletonList count={6} />) : topics.length === 0 ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 24px", textAlign: "center" }}>
            <div style={{ display:"flex", justifyContent:"center", marginBottom:12 }}><Construction size={30} color="#f59e0b" /></div>
            <div style={{ fontSize: 14, fontWeight: 700, color: isDark ? "#e2e4e9" : "#181a22", marginBottom: 6 }}>
              No {activeLevel} topics yet
            </div>
            <div style={{ fontSize: 12.5, color: "#6b7280", lineHeight: 1.5 }}>
              {activeStack} {activeLevel} questions are coming soon.
            </div>
          </div>
        ) : (
          topics.map((topic) => {
            const rec   = progress[topic.id];
            const pct   = rec?.bestPct || 0;
            const count = topic.questions?.length || 0;
            const col   = scoreColor(pct);
            return (
              <button
                key={topic.id}
                onClick={() => onSelectTopic(topic)}
                style={{
                  display: "flex", alignItems: "center", width: "100%",
                  padding: "14px 16px", marginBottom: 8, borderRadius: 14,
                  border: `1.5px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
                  background: isDark ? "rgba(255,255,255,.03)" : "#fff",
                  cursor: "pointer", textAlign: "left", gap: 14,
                  transition: "all .15s",
                }}
              >
                <div style={{
                  width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                  background: `${stackColor}18`,
                  border: `1px solid ${stackColor}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700, color: stackColor,
                }}>
                  {count}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: isDark ? "#e2e4e9" : "#181a22", marginBottom: 3 }}>
                    {topic.topic}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ flex: 1, height: 3, borderRadius: 2, background: isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.07)", overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: col, borderRadius: 2, transition: "width .4s" }} />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: col, minWidth: 30, textAlign: "right" }}>{pct}%</span>
                  </div>
                </div>

                <ChevronRight size={16} color={isDark ? "#374151" : "#d1d5db"} />
              </button>
            );
          })
        )}
      </div>

      {/* ── Footer ── */}
      <div style={{
        flexShrink: 0, padding: "10px 16px 18px",
        borderTop: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, textAlign: "center", color: isDark ? "#4b5563" : "#c9cdd6", letterSpacing: "0.03em", marginBottom: 10, textTransform: "uppercase" }}>
          Not feeling confident yet?
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onGoFlashcards} style={{
            flex: 1, padding: "11px 0", borderRadius: 12, border: "none",
            background: isDark ? "rgba(74,124,247,.15)" : "rgba(74,124,247,.1)",
            color: "#4a7cf7", fontFamily: "inherit", fontSize: 13, fontWeight: 700,
            cursor: "pointer",
          }}>Flashcards</button>
          <button onClick={onGoStudyGuide} style={{
            flex: 1, padding: "11px 0", borderRadius: 12, border: "none",
            background: isDark ? "rgba(34,197,94,.12)" : "rgba(34,197,94,.08)",
            color: "#22c55e", fontFamily: "inherit", fontSize: 13, fontWeight: 700,
            cursor: "pointer",
          }}>Study Guide</button>
        </div>
      </div>
    </div>
  );
}
