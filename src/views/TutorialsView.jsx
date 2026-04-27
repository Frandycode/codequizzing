/**
 * TutorialsView.jsx
 * Stack picker (icons only, Project Ideas style) → Level tabs (synced with TopBar toggle)
 * → lesson list with completion bars and content counts.
 */
import { useState } from "react";
import { ChevronRight, Lock } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import TopBar from "../components/TopBar";
import { StackIcon, STACK_META, STACK_ORDER } from "../components/StackIcons";
import { getLessons, TUTORIAL_STACKS } from "../data/tutorialLibrary";
import { useMountDelay } from "../hooks/useMountDelay";
import { SkeletonList } from "../components/Skeleton";
import { getLessonCompletion } from "../utils/tutorialStorage";

const LEVELS = [
  { id: "beginner", label: "Beginner", icon: <FaSeedling size={11}/>, color: "#22c55e", bg: "rgba(34,197,94,.12)"  },
  { id: "advanced", label: "Advanced", icon: <FaBolt     size={11}/>, color: "#f59e0b", bg: "rgba(245,158,11,.12)" },
  { id: "pro",      label: "Pro",      icon: <FaFire     size={11}/>, color: "#ef4444", bg: "rgba(239,68,68,.12)"  },
];

// All stacks that will eventually have tutorials
const ALL_STACKS = STACK_ORDER;

function completionColor(pct) {
  if (pct === 100) return "#22c55e";
  if (pct >= 50)  return "#f59e0b";
  return "#4b5563";
}

export default function TutorialsView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings, onOpenLesson, onGoQuiz, onGoPuzzle }) {
  const ready = useMountDelay();
  const [activeStack, setActiveStack] = useState(TUTORIAL_STACKS[0]);
  const [activeLevel, setActiveLevel] = useState("beginner");

  const handleLevelChange = (lvl) => setActiveLevel(lvl);

  const lessons    = getLessons(activeStack, activeLevel);
  const stackColor = STACK_META[activeStack]?.color || "#4a7cf7";
  const levelPct   = lessons.length
    ? Math.round(lessons.reduce((s, l) => s + getLessonCompletion(l.id), 0) / lessons.length)
    : 0;

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      <TopBar
        title="Tutorials"
        onBack={onBack}
        isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText="Learning with CodeBreeder Tutorials! #CodeBreeder"
        level={activeLevel}
        onLevelChange={handleLevelChange}
      />

      {/* ── Stack bar — icons only ── */}
      {!ready ? (
        <div style={{ display:"flex", gap:8, padding:"10px 14px", flexShrink:0,
          borderBottom:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}` }}>
          {[0,60,120,180,240].map(d => (
            <div key={d} className="skel-badge" style={{ width:38, height:38, borderRadius:10, flexShrink:0, animationDelay:`${d}ms` }} />
          ))}
        </div>
      ) : (
      <div style={{
        display: "flex", gap: 8, padding: "10px 14px 10px",
        overflowX: "auto", flexShrink: 0,
        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
      }}>
        {ALL_STACKS.map((s) => {
          const active    = s === activeStack;
          const available = TUTORIAL_STACKS.includes(s);
          const col       = STACK_META[s]?.color || "#4a7cf7";
          return (
            <button
              key={s}
              onClick={() => available && setActiveStack(s)}
              disabled={!available}
              title={s}
              aria-label={s}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                border: `1.5px solid ${active ? col : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)")}`,
                background: active ? `${col}22` : "transparent",
                cursor: available ? "pointer" : "not-allowed",
                opacity: available ? 1 : 0.35,
                transition: "all .18s",
                boxShadow: active ? `0 0 0 1px ${col}44` : "none",
              }}
            >
              <StackIcon stack={s} size={20} />
            </button>
          );
        })}
      </div>
      )}

      {/* ── Level tabs ── */}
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

      {/* ── Progress bar ── */}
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

      {/* ── Lesson list (scrollable, constrained) ── */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 16px 12px", minHeight: 0 }}>
        {!ready ? <SkeletonList count={5} /> : lessons.map((lesson) => {
          const pct        = getLessonCompletion(lesson.id);
          const hasContent = Boolean(lesson.content);
          const col        = completionColor(pct);
          return (
            <button
              key={lesson.id}
              onClick={() => onOpenLesson(lesson)}
              style={{
                display: "flex", alignItems: "center", width: "100%",
                padding: "14px 16px", marginBottom: 8, borderRadius: 14,
                border: `1.5px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
                background: isDark ? "rgba(255,255,255,.03)" : "#fff",
                cursor: "pointer", textAlign: "left", gap: 14,
                transition: "all .15s",
              }}
            >
              {/* Content count badge */}
              <div style={{
                width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                background: hasContent ? `${stackColor}18` : "transparent",
                border: `1px solid ${hasContent ? stackColor + "30" : (isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.06)")}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700,
                color: hasContent ? stackColor : (isDark ? "#374151" : "#d1d5db"),
              }}>
                {hasContent ? 1 : "–"}
              </div>

              {/* Title + mini progress */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: isDark ? "#e2e4e9" : "#181a22", marginBottom: 3 }}>
                  {lesson.title}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ flex: 1, height: 3, borderRadius: 2, background: isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.07)", overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: col, borderRadius: 2, transition: "width .4s" }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: col, minWidth: 30, textAlign: "right" }}>{pct}%</span>
                </div>
              </div>

              {hasContent
                ? <ChevronRight size={16} color={isDark ? "#374151" : "#d1d5db"} />
                : <Lock size={13} color={isDark ? "#2d3140" : "#d1d5db"} />
              }
            </button>
          );
        })}
      </div>

      {/* ── Test your knowledge footer ── */}
      <div style={{
        flexShrink: 0,
        padding: "10px 16px 18px",
        borderTop: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
      }}>
        <div style={{
          fontSize: 11, fontWeight: 600, textAlign: "center",
          color: isDark ? "#4b5563" : "#c9cdd6",
          letterSpacing: "0.03em", marginBottom: 10,
          textTransform: "uppercase",
        }}>
          Test your knowledge
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onGoQuiz} style={{
            flex: 1, padding: "11px 0", borderRadius: 12, border: "none",
            background: isDark ? "rgba(74,124,247,.15)" : "rgba(74,124,247,.1)",
            color: "#4a7cf7", fontFamily: "inherit", fontSize: 13, fontWeight: 700,
            cursor: "pointer", transition: "background .15s",
          }}>
            Quiz
          </button>
          <button onClick={onGoPuzzle} style={{
            flex: 1, padding: "11px 0", borderRadius: 12, border: "none",
            background: isDark ? "rgba(168,85,247,.15)" : "rgba(168,85,247,.1)",
            color: "#a855f7", fontFamily: "inherit", fontSize: 13, fontWeight: 700,
            cursor: "pointer", transition: "background .15s",
          }}>
            Puzzle
          </button>
        </div>
      </div>
    </div>
  );
}
