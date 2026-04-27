/**
 * LessonView.jsx
 * Renders a single tutorial lesson:
 *   - Scrollable content (heading, callout, text, table, code, example)
 *   - Pop Quiz (5 MCQ questions, 10% each = 50%)
 *   - Puzzle  (5 drag-drop questions, 10% each = 50%)
 *   - Completion state persisted via tutorialStorage
 */
import { useState } from "react";
import { ChevronLeft, CheckCircle, ChevronRight, RotateCcw, Trophy, BookOpen, Construction, Lightbulb } from "lucide-react";
import { FaFlask, FaPuzzlePiece } from "react-icons/fa";
import TopBar from "../components/TopBar";
import PuzzleEngine from "../components/PuzzleEngine";
import { getLessonRecord, markTestPassed, markPuzzlePassed, getLessonCompletion, clearTutorialLesson } from "../utils/tutorialStorage";

// ── Syntax role colors ────────────────────────────────────────────────────────
const ROLE_COLORS = {
  keyword:  "#f97316",
  string:   "#f59e0b",
  number:   "#38bdf8",
  boolean:  "#a78bfa",
  comment:  "#6b7280",
  operator: "#e2e4e9",
  plain:    "#e2e4e9",
};

// ── Content block renderers ───────────────────────────────────────────────────
function Heading({ text, isDark }) {
  return (
    <h2 style={{ fontSize: 18, fontWeight: 800, color: isDark ? "#e2e4e9" : "#181a22", margin: "18px 0 8px" }}>
      {text}
    </h2>
  );
}

function Callout({ text, isDark }) {
  return (
    <div style={{
      borderLeft: "4px solid #4a7cf7",
      background: isDark ? "rgba(74,124,247,.08)" : "rgba(74,124,247,.07)",
      borderRadius: "0 8px 8px 0",
      padding: "12px 14px", margin: "8px 0",
    }}>
      <p style={{ margin: 0, fontSize: 14, color: isDark ? "#c5cad5" : "#374151", lineHeight: 1.6 }}>{text}</p>
    </div>
  );
}

function TextBlock({ spans, isDark }) {
  return (
    <p style={{ margin: "8px 0", fontSize: 14, color: isDark ? "#9ba3af" : "#4b5563", lineHeight: 1.65 }}>
      {spans.map((s, i) =>
        s.highlight ? (
          <code key={i} style={{
            background: isDark ? "rgba(74,124,247,.15)" : "rgba(74,124,247,.1)",
            color: "#4a7cf7", borderRadius: 4, padding: "1px 6px", fontSize: 13, fontFamily: "monospace",
          }}>{s.text}</code>
        ) : (
          <span key={i}>{s.text}</span>
        )
      )}
    </p>
  );
}

function TableBlock({ headers, rows, isDark }) {
  const border = isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.09)";
  return (
    <div style={{ overflowX: "auto", margin: "8px 0" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} style={{ textAlign: "left", padding: "8px 10px", borderBottom: `2px solid ${border}`, color: isDark ? "#6b7280" : "#9ba3af", fontWeight: 700, fontSize: 11, textTransform: "uppercase", letterSpacing: ".05em" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} style={{ borderBottom: `1px solid ${border}` }}>
              {row.map((cell, ci) => (
                <td key={ci} style={{ padding: "9px 10px", color: isDark ? "#c5cad5" : "#374151", fontWeight: ci === 0 ? 700 : 400, verticalAlign: "top" }}>
                  {ci === 2 ? <code style={{ fontFamily: "monospace", color: "#f59e0b", fontSize: 12 }}>{cell}</code> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CodeBlock({ lines, isDark }) {
  return (
    <div style={{
      background: "#0d0f15", borderRadius: 10, overflow: "hidden",
      border: "1px solid rgba(255,255,255,.07)", margin: "10px 0",
    }}>
      <div style={{ display: "flex" }}>
        <div style={{ padding: "12px 0", borderRight: "1px solid rgba(255,255,255,.06)", flexShrink: 0, minWidth: 32, background: "rgba(255,255,255,.02)" }}>
          {lines.map((_, i) => (
            <div key={i} style={{ padding: "0 10px", fontSize: 12, color: "#374151", fontFamily: "monospace", lineHeight: "1.8", textAlign: "right", userSelect: "none" }}>
              {i + 1}
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 14px", overflowX: "auto", flex: 1 }}>
          {lines.map((line, i) => (
            <div key={i} style={{ fontFamily: "monospace", fontSize: 13, lineHeight: "1.8", whiteSpace: "pre" }}>
              {line.tokens?.length > 0
                ? line.tokens.map((tok, ti) => (
                    <span key={ti} style={{ color: ROLE_COLORS[tok.role] || "#e2e4e9" }}>{tok.text}</span>
                  ))
                : <span style={{ color: "#e2e4e9" }}>{line.text}</span>
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExampleBlock({ title, prompt, code, output, isDark }) {
  return (
    <div style={{ margin: "12px 0" }}>
      <h3 style={{ fontSize: 15, fontWeight: 700, color: isDark ? "#e2e4e9" : "#181a22", margin: "0 0 6px" }}>{title}</h3>
      <p style={{ fontSize: 13.5, color: isDark ? "#9ba3af" : "#4b5563", margin: "0 0 10px", lineHeight: 1.5 }}>{prompt}</p>
      <CodeBlock lines={code} isDark={isDark} />
      {output !== undefined && (
        <div style={{ margin: "6px 0" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#6b7280", marginBottom: 4 }}>Output:</div>
          <div style={{
            background: isDark ? "rgba(255,255,255,.04)" : "#fff",
            border: `1px solid ${isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.09)"}`,
            borderRadius: 8, padding: "8px 12px",
            fontFamily: "monospace", fontSize: 14, color: isDark ? "#e2e4e9" : "#181a22",
          }}>
            {output}
          </div>
        </div>
      )}
    </div>
  );
}

function ContentBlock({ block, isDark }) {
  switch (block.type) {
    case "heading":  return <Heading text={block.text} isDark={isDark} />;
    case "callout":  return <Callout text={block.text} isDark={isDark} />;
    case "text":     return <TextBlock spans={block.spans} isDark={isDark} />;
    case "table":    return <TableBlock headers={block.headers} rows={block.rows} isDark={isDark} />;
    case "code":     return <CodeBlock lines={block.lines} isDark={isDark} />;
    case "example":  return <ExampleBlock {...block} isDark={isDark} />;
    default:         return null;
  }
}

// ── Hint toggle (Tutorial — always unrestricted) ─────────────────────────────
function HintToggle({ hint, isDark }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen((o) => !o)} style={{
        background: "none",
        border: `1px solid ${open ? "rgba(251,191,36,.35)" : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)")}`,
        borderRadius: 8, padding: "6px 12px", fontSize: 12,
        color: open ? "#fbbf24" : (isDark ? "#9ca3af" : "#6b7280"),
        cursor: "pointer", fontFamily: "inherit",
        display: "flex", alignItems: "center", gap: 5,
      }}>
        <Lightbulb size={12} /> {open ? "Hide hint" : "Show hint"}
      </button>
      {open && (
        <div style={{
          marginTop: 6, fontSize: 12.5, color: isDark ? "#9ca3af" : "#4b5563",
          padding: "9px 12px", borderRadius: 9,
          background: isDark ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.03)",
          border: `1px solid ${isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.06)"}`,
        }}>
          {hint}
        </div>
      )}
    </div>
  );
}

// ── Pop Quiz (MCQ) Engine ─────────────────────────────────────────────────────
function PopQuizEngine({ questions, isDark, onPass }) {
  const [qIndex, setQIndex]       = useState(0);
  const [selected, setSelected]   = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores]       = useState([]);   // 0|1 per question
  const [done, setDone]           = useState(false);
  const [finalPct, setFinalPct]   = useState(0);

  const q = questions[qIndex];
  const totalQ = questions.length;

  const toggle = (i) => {
    if (submitted) return;
    if (q.multiCorrect) {
      setSelected(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
    } else {
      setSelected([i]);
    }
  };

  const handleSubmit = () => {
    if (!selected.length) return;
    setSubmitted(true);
    const correctIndices = q.answerOptions
      .map((o, i) => o.isCorrect ? i : null)
      .filter(i => i !== null);
    const isCorrect =
      correctIndices.length === selected.length &&
      correctIndices.every(i => selected.includes(i));
    setScores(prev => [...prev, isCorrect ? 1 : 0]);
  };

  const handleNext = () => {
    if (qIndex + 1 < totalQ) {
      setQIndex(qIndex + 1);
      setSelected([]);
      setSubmitted(false);
    } else {
      // scores still has N-1 entries at this point (last one not yet appended due to batching)
      // recalculate the last question's correctness directly
      const correctIndices = q.answerOptions.map((o,i)=>o.isCorrect?i:null).filter(i=>i!==null);
      const lastCorrect = correctIndices.length===selected.length && correctIndices.every(i=>selected.includes(i));
      const allScores = [...scores, lastCorrect ? 1 : 0];
      const pct = Math.round((allScores.reduce((a,b)=>a+b,0) / totalQ) * 100);
      setFinalPct(pct);
      setDone(true);
      // ↑ onPass is called from Done button — NOT here — so score screen actually renders
    }
  };

  const border = isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.09)";

  if (done) {
    return (
      <div style={{ textAlign: "center", padding: "32px 0" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>
          {finalPct === 100
            ? <Trophy size={36} color="#c9a84c" />
            : finalPct >= 60
              ? <CheckCircle size={36} color="#22c55e" />
              : <BookOpen size={36} color="#6b7280" />}
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: finalPct >= 60 ? "#22c55e" : "#f59e0b", marginBottom: 8 }}>
          {finalPct}%
        </div>
        <div style={{ fontSize: 14, color: isDark ? "#9ba3af" : "#6b7280", marginBottom: 16 }}>
          {scores.length > 0 ? scores.reduce((a,b)=>a+b,0) : Math.round(finalPct/100*totalQ)}/{totalQ} correct
        </div>
        <div style={{ fontSize: 13, color: isDark ? "#6b7280" : "#9ba3af", marginBottom: 20 }}>
          {finalPct >= 60 ? "Pop Quiz passed! ✓" : "Score below 60% — try again to pass"}
        </div>
        <button onClick={() => onPass(finalPct)} style={{
          background: "#4a7cf7", color: "#fff", border: "none",
          borderRadius: 10, padding: "10px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer",
        }}>Done</button>
      </div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <div style={{ flex: 1, height: 4, borderRadius: 2, background: isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)", overflow: "hidden" }}>
          <div style={{ width: `${(qIndex / totalQ) * 100}%`, height: "100%", background: "#4a7cf7", borderRadius: 2, transition: "width .3s" }} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#4a7cf7", minWidth: 40, textAlign: "right" }}>
          {qIndex + 1}/{totalQ}
        </span>
      </div>

      {/* Question */}
      <div style={{ marginBottom: 12 }}>
        {q.multiCorrect && (
          <div style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", letterSpacing: ".05em", textTransform: "uppercase", marginBottom: 6 }}>
            Select all that apply
          </div>
        )}
        <p style={{ fontSize: 14, fontWeight: 600, color: isDark ? "#e2e4e9" : "#181a22", margin: 0, lineHeight: 1.55, whiteSpace: "pre-line" }}>
          {q.question}
        </p>
      </div>

      {/* Options */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        {q.answerOptions.map((opt, i) => {
          const isChosen = selected.includes(i);
          let bg = isDark ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.03)";
          let borderColor = isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)";
          let textColor = isDark ? "#c5cad5" : "#374151";

          if (submitted) {
            if (opt.isCorrect) {
              bg = "rgba(34,197,94,.1)"; borderColor = "#22c55e"; textColor = "#22c55e";
            } else if (isChosen && !opt.isCorrect) {
              bg = "rgba(239,68,68,.1)"; borderColor = "#ef4444"; textColor = "#ef4444";
            }
          } else if (isChosen) {
            bg = "rgba(74,124,247,.12)"; borderColor = "#4a7cf7";
          }

          return (
            <button key={i} onClick={() => toggle(i)} style={{
              background: bg, border: `1.5px solid ${borderColor}`,
              borderRadius: 10, padding: "10px 14px",
              textAlign: "left", cursor: submitted ? "default" : "pointer",
              transition: "all .15s",
            }}>
              <div style={{ fontSize: 13.5, color: textColor, fontWeight: isChosen || (submitted && opt.isCorrect) ? 600 : 400 }}>
                {opt.text}
              </div>
              {submitted && (isChosen || opt.isCorrect) && opt.rationale && (
                <div style={{ fontSize: 12, color: isDark ? "#6b7280" : "#9ba3af", marginTop: 5, lineHeight: 1.5 }}>
                  {opt.rationale}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Hint + Skip + Submit — unrestricted in Tutorial mode */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {!submitted && q.hint && (
          <HintToggle hint={q.hint} isDark={isDark} />
        )}
        {!submitted && (
          <button onClick={() => {
            setScores(prev => [...prev, 0]);
            if (qIndex + 1 < totalQ) {
              setQIndex(qIndex + 1); setSelected([]); setSubmitted(false);
            } else {
              const all = [...scores, 0];
              const pct = Math.round((all.reduce((a,b)=>a+b,0) / totalQ) * 100);
              setFinalPct(pct); setDone(true);
            }
          }} style={{
            background: "none", border: `1px solid ${isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)"}`,
            borderRadius: 8, padding: "6px 12px", fontSize: 12,
            color: isDark ? "#9ca3af" : "#6b7280", cursor: "pointer", fontFamily: "inherit",
            textAlign: "left",
          }}>Skip →</button>
        )}
        {!submitted ? (
          <button onClick={handleSubmit} disabled={!selected.length} style={{
            width: "100%", background: selected.length ? "#4a7cf7" : (isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.06)"),
            color: selected.length ? "#fff" : "#6b7280", border: "none",
            borderRadius: 10, padding: "12px", fontSize: 14, fontWeight: 700,
            cursor: selected.length ? "pointer" : "not-allowed", transition: "all .15s",
          }}>
            Submit Answer
          </button>
        ) : (
          <button onClick={handleNext} style={{
            width: "100%", background: "#4a7cf7", color: "#fff", border: "none",
            borderRadius: 10, padding: "12px", fontSize: 14, fontWeight: 700, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}>
            {qIndex + 1 < totalQ ? "Next Question" : "See Results"}
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

// ── Puzzle runner (cycles through 5 questions) ─────────────────────────────────
function PuzzleRunner({ questions, isDark, onPass, onClose }) {
  const [qIndex, setQIndex]       = useState(0);
  const [scores, setScores]       = useState([]);
  const [done, setDone]           = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const handleNext = (score) => {
    const newScores = [...scores, score];
    setScores(newScores);
    if (newScores.length >= questions.length) {
      const avg = Math.round(newScores.reduce((a, b) => a + b, 0) / newScores.length);
      setFinalScore(avg);
      setDone(true);
    } else {
      setQIndex(q => q + 1);
    }
  };

  if (done) {
    return (
      <div style={{ textAlign: "center", padding: "32px 0" }}>
        <div style={{ marginBottom:12, display:"flex", justifyContent:"center" }}>{finalScore >= 60 ? <FaPuzzlePiece size={36} color="#a78bfa" /> : <BookOpen size={36} color="#6b7280" />}</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: finalScore >= 60 ? "#22c55e" : "#f59e0b", marginBottom: 8 }}>
          {finalScore}%
        </div>
        <div style={{ fontSize: 14, color: isDark ? "#9ba3af" : "#6b7280", marginBottom: 16 }}>
          {scores.filter(s => s > 0).length}/{questions.length} solved
        </div>
        <div style={{ fontSize: 13, color: isDark ? "#6b7280" : "#9ba3af", marginBottom: 20 }}>
          {finalScore >= 60 ? "Puzzle passed! ✓" : "Score below 60% — try again to pass"}
        </div>
        <button onClick={() => onPass(finalScore)} style={{
          background: "#a78bfa", color: "#fff", border: "none",
          borderRadius: 10, padding: "10px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer",
        }}>Done</button>
      </div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <div style={{ flex: 1, height: 4, borderRadius: 2, background: "rgba(255,255,255,.08)", overflow: "hidden" }}>
          <div style={{ width: `${(qIndex / questions.length) * 100}%`, height: "100%", background: "#a78bfa", borderRadius: 2 }} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#a78bfa" }}>{qIndex + 1}/{questions.length}</span>
      </div>
      {/* Skip — unrestricted in Tutorial */}
      <div style={{ marginBottom: 8, textAlign: "right" }}>
        <button onClick={() => handleNext(0)} style={{
          background: "none", border: `1px solid rgba(167,139,250,.25)`,
          borderRadius: 8, padding: "5px 12px", fontSize: 12,
          color: "#a78bfa", cursor: "pointer", fontFamily: "inherit",
        }}>Skip →</button>
      </div>
      <PuzzleEngine
        key={qIndex}
        question={questions[qIndex]}
        isDark={isDark}
        mode="puzzle"
        onNext={handleNext}
        onClose={onClose}
        showClose={false}
      />
    </div>
  );
}

// ── Score bar color helper ─────────────────────────────────────────────────────
function scoreBarColor(pct) {
  if (pct === 0) return "transparent";
  if (pct <= 25)  return "#ef4444";   // red
  if (pct <= 50)  return "#f97316";   // orange
  if (pct <= 75)  return "#eab308";   // yellow
  return "#22c55e";                   // green
}

// ── Activity button ────────────────────────────────────────────────────────────
function ActivityBtn({ icon, label, done, color, onClick, score }) {
  const barColor = scoreBarColor(score || 0);
  return (
    <button onClick={onClick} style={{
      flex: 1, borderRadius: 14, padding: "18px 12px",
      border: `1.5px solid ${done ? "rgba(34,197,94,.35)" : `${color}33`}`,
      background: done ? "rgba(34,197,94,.07)" : `${color}11`,
      cursor: "pointer",
      display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
      transition: "all .15s", overflow: "hidden", position: "relative",
    }}>
      <div style={{ position: "relative" }}>
        {icon}
        {done && (
          <CheckCircle size={14} color="#22c55e" style={{ position: "absolute", top: -4, right: -6, background: "#0d0f15", borderRadius: "50%" }} />
        )}
      </div>
      <span style={{ fontSize: 14, fontWeight: 700, color: done ? "#22c55e" : color }}>{label}</span>
      <span style={{ fontSize: 11, color: done ? "#22c55e" : "#6b7280" }}>
        {done ? "Completed ↺ retry" : "+50% completion"}
      </span>
      {/* Score tube bar at bottom */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: 4, background: "rgba(255,255,255,.06)",
      }}>
        <div style={{
          height: "100%", width: `${score || 0}%`,
          background: barColor, transition: "width .4s",
          borderRadius: "0 2px 0 0",
        }} />
      </div>
    </button>
  );
}

// ── Main view ─────────────────────────────────────────────────────────────────
export default function LessonView({ lesson, isDark, onToggleDark, onBack, onGoHome, onOpenSettings }) {
  const [rec, setRec] = useState(() => getLessonRecord(lesson.id));
  const [activeMode, setActiveMode] = useState(null); // null | "quiz" | "puzzle"

  const completion = (rec.testPassed ? 50 : 0) + (rec.puzzlePassed ? 50 : 0);

  const handleQuizPass = (score) => {
    const updated = markTestPassed(lesson.id, score);
    setRec(updated);
    setActiveMode(null);
  };
  const handlePuzzlePass = (score) => {
    const updated = markPuzzlePassed(lesson.id, score);
    setRec(updated);
    setActiveMode(null);
  };
  const handleResetLesson = () => {
    clearTutorialLesson(lesson.id);
    setRec({ testPassed: false, puzzlePassed: false, testScore: 0, puzzleScore: 0, completedAt: null });
    setActiveMode(null);
  };

  const comingSoon = !lesson.content;
  // Support both old field names and new ones
  const quizQuestions   = lesson.popQuizQuestions  || null;
  const puzzleQuestions = lesson.puzzleQuestions   || null;

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      <TopBar
        title={lesson.title}
        onBack={onBack}
        isDark={isDark}
        onToggleDark={onToggleDark}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        shareText={`Studying ${lesson.title} on CodeBreeder! #CodeBreeder`}
      />

      {/* Completion bar */}
      <div style={{ padding: "8px 18px 4px", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <div style={{ flex: 1, height: 4, borderRadius: 2, background: isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)", overflow: "hidden" }}>
          <div style={{ width: `${completion}%`, height: "100%", borderRadius: 2, background: completion === 100 ? "#22c55e" : "#4a7cf7", transition: "width .4s" }} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: completion === 100 ? "#22c55e" : "#4a7cf7", minWidth: 36, textAlign: "right" }}>
          {completion}%
        </span>
      </div>

      {/* Scrollable body */}
      <div style={{ flex: 1, overflowY: "auto", padding: "4px 18px 24px" }}>
        {comingSoon ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 0", gap: 12 }}>
            <div style={{ display:"flex", justifyContent:"center", marginBottom:4 }}><Construction size={36} color="#f59e0b" /></div>
            <div style={{ fontSize: 16, fontWeight: 700, color: isDark ? "#e2e4e9" : "#181a22" }}>Coming Soon</div>
            <div style={{ fontSize: 13, color: "#6b7280", textAlign: "center" }}>This lesson is being built. Check back soon!</div>
          </div>
        ) : (
          <>
            {lesson.content.map((block, i) => (
              <ContentBlock key={i} block={block} isDark={isDark} />
            ))}

            {/* ── Assess your knowledge ── */}
            <div style={{ margin: "24px 0 8px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", color: "#6b7280", marginBottom: 12 }}>
                Assess your knowledge
              </div>

              {activeMode === null ? (
                <div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <ActivityBtn
                      icon={<FaFlask size={28} color={rec.testPassed ? "#22c55e" : "#4a7cf7"} />}
                      label="Pop Quiz"
                      done={rec.testPassed}
                      color="#4a7cf7"
                      score={rec.testScore || 0}
                      onClick={() => quizQuestions && setActiveMode("quiz")}
                    />
                    <ActivityBtn
                      icon={<FaPuzzlePiece size={28} color={rec.puzzlePassed ? "#22c55e" : "#a78bfa"} />}
                      label="Puzzle"
                      done={rec.puzzlePassed}
                      color="#a78bfa"
                      score={rec.puzzleScore || 0}
                      onClick={() => puzzleQuestions && setActiveMode("puzzle")}
                    />
                  </div>
                  {(rec.testPassed || rec.puzzlePassed) && (
                    <button onClick={handleResetLesson} style={{
                      marginTop: 10, width: "100%", padding: "9px 0",
                      borderRadius: 10, border: "1px solid rgba(239,68,68,.3)",
                      background: "rgba(239,68,68,.07)", color: "#ef4444",
                      fontSize: 12, fontWeight: 600, cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                    }}>
                      <RotateCcw size={12} /> Reset this lesson's progress
                    </button>
                  )}
                </div>
              ) : activeMode === "quiz" ? (
                <PopQuizEngine
                  questions={quizQuestions}
                  isDark={isDark}
                  onPass={handleQuizPass}
                  onClose={() => setActiveMode(null)}
                />
              ) : (
                <PuzzleRunner
                  questions={puzzleQuestions}
                  isDark={isDark}
                  onPass={handlePuzzlePass}
                  onClose={() => setActiveMode(null)}
                />
              )}
            </div>

            <div style={{ height: 16 }} />
          </>
        )}
      </div>
    </div>
  );
}
