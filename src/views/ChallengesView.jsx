/**
 * ChallengesView.jsx — Build › Challenges
 *
 * Screens:
 *   browse  — stack bar, level tabs, progress bar, challenge cards
 *   session — code fill-in-the-blank: one blank at a time, hint on demand
 *   result  — score + per-blank breakdown + Retry / Back
 */

import { useState, useMemo, useRef, useEffect } from "react";
import { ChevronRight, Construction, CheckCircle2, XCircle, ArrowRight, RotateCcw, Home, Star } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import TopBar        from "../components/TopBar";
import { StackIcon, STACK_META, STACK_ORDER } from "../components/StackIcons";
import { useMountDelay } from "../hooks/useMountDelay";
import challengeLibrary from "../data/challengeLibrary";

// ── Constants ─────────────────────────────────────────────────────────────────

const LEVELS = [
  { id: "beginner", label: "Beginner", icon: <FaSeedling size={11}/>, color: "#22c55e", bg: "rgba(34,197,94,.12)"  },
  { id: "advanced", label: "Advanced", icon: <FaBolt     size={11}/>, color: "#f59e0b", bg: "rgba(245,158,11,.12)" },
  { id: "pro",      label: "Pro",      icon: <FaFire     size={11}/>, color: "#ef4444", bg: "rgba(239,68,68,.12)"  },
];

const STORAGE_KEY = "cq_challenge_progress";

// ── Storage ───────────────────────────────────────────────────────────────────

function loadChallengeProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
}

function recordChallengeResult(id, pct) {
  try {
    const all  = loadChallengeProgress();
    const prev = all[id] || { attempts: 0, bestPct: 0 };
    all[id] = { attempts: prev.attempts + 1, bestPct: Math.max(prev.bestPct, pct) };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {}
}

// ── Answer checking ───────────────────────────────────────────────────────────

function isCorrect(input, blank) {
  const clean = (s) => (s || "").trim().toLowerCase().replace(/\s+/g, " ");
  const user  = clean(input);
  if (!user) return false;
  if (user === clean(blank.answer)) return true;
  return (blank.alts || []).some((a) => user === clean(a));
}

// ── Stars component ───────────────────────────────────────────────────────────

function Stars({ value, color = "#f59e0b" }) {
  return (
    <span style={{ display: "inline-flex", gap: 2 }}>
      {[1, 2, 3].map((i) => (
        <Star key={i} size={11}
          fill={i <= value ? color : "none"}
          color={i <= value ? color : "#4b5563"}
          strokeWidth={1.5} />
      ))}
    </span>
  );
}

// ── Skill pill ────────────────────────────────────────────────────────────────

function SkillTag({ label, color }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 999,
      background: `${color}18`, color, border: `1px solid ${color}30`,
      whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

// ── Code renderer — lines + blank slots ──────────────────────────────────────

function CodeBlock({ lines, currentBlankIdx, answers, submitted, results, onAnswerChange, onKeyDown, inputRefs }) {
  let blankCounter = -1;

  return (
    <div style={{
      fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
      fontSize: 12.5, lineHeight: 1.9,
      background: "rgba(0,0,0,.35)",
      border: "1px solid rgba(255,255,255,.08)",
      borderRadius: 12, padding: "16px 18px",
      overflowX: "auto",
    }}>
      {lines.map((line, i) => {
        if (line.type === "line") {
          return (
            <div key={i} style={{ color: "#d1d5db", whiteSpace: "pre" }}>
              {line.text || "\u00A0"}
            </div>
          );
        }

        // blank
        blankCounter++;
        const bIdx     = blankCounter;
        const isCurrent = bIdx === currentBlankIdx;
        const isDone    = submitted || bIdx < currentBlankIdx;
        const isRight   = isDone && results[bIdx]?.correct;
        const isWrong   = isDone && !results[bIdx]?.correct;
        const val       = answers[bIdx] || "";

        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, margin: "2px 0" }}>
            {/* blank input inline with code */}
            <input
              ref={(el) => { if (inputRefs) inputRefs.current[bIdx] = el; }}
              value={val}
              onChange={(e) => !isDone && onAnswerChange(bIdx, e.target.value)}
              onKeyDown={(e) => onKeyDown(e, bIdx)}
              disabled={isDone || !isCurrent}
              placeholder={isCurrent ? line.placeholder : (isDone ? "" : "─ locked ─")}
              style={{
                fontFamily: "inherit", fontSize: 12.5,
                padding: "3px 10px", borderRadius: 7,
                border: isRight ? "1.5px solid #22c55e"
                      : isWrong ? "1.5px solid #ef4444"
                      : isCurrent ? "1.5px solid #4a7cf7"
                      : "1.5px solid rgba(255,255,255,.1)",
                background: isRight ? "rgba(34,197,94,.12)"
                          : isWrong ? "rgba(239,68,68,.12)"
                          : isCurrent ? "rgba(74,124,247,.1)"
                          : "rgba(255,255,255,.04)",
                color: isDone ? (isRight ? "#4ade80" : "#f87171") : "#e2e4e9",
                outline: "none", minWidth: 180, width: "auto",
                transition: "border-color .15s, background .15s",
                cursor: !isCurrent && !isDone ? "not-allowed" : "text",
              }}
            />
            {isRight && <CheckCircle2 size={13} color="#22c55e" style={{ flexShrink: 0 }} />}
            {isWrong && <XCircle      size={13} color="#ef4444" style={{ flexShrink: 0 }} />}
          </div>
        );
      })}
    </div>
  );
}

// ── RESULT SCREEN ─────────────────────────────────────────────────────────────

function ResultScreen({ challenge, results, onRetry, onBack, isDark, stackColor }) {
  const blanks  = challenge.code.filter((l) => l.type === "blank");
  const correct = results.filter((r) => r.correct).length;
  const pct     = Math.round((correct / blanks.length) * 100);
  const col     = pct >= 90 ? "#22c55e" : pct >= 70 ? "#f59e0b" : "#ef4444";

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "24px 16px" }}>
      {/* Score hero */}
      <div style={{
        textAlign: "center", padding: "28px 20px",
        background: "rgba(255,255,255,.04)",
        border: `2px solid ${col}44`, borderRadius: 20, marginBottom: 16,
      }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: col, lineHeight: 1 }}>{pct}%</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#9ca3af", marginTop: 6 }}>
          {correct} / {blanks.length} blanks correct
        </div>
        <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>{challenge.title}</div>
      </div>

      {/* Outro */}
      {pct === 100 && (
        <div style={{
          padding: "12px 16px", borderRadius: 12, marginBottom: 14,
          background: "rgba(34,197,94,.1)", border: "1px solid rgba(34,197,94,.25)",
          fontSize: 12.5, color: "#9ca3af", lineHeight: 1.6,
        }}>
          {challenge.outro}
        </div>
      )}

      {/* Per-blank breakdown */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {results.map((r, i) => (
          <div key={i} style={{
            borderRadius: 12, padding: "12px 14px",
            background: "rgba(255,255,255,.03)",
            border: `1px solid ${r.correct ? "#22c55e33" : "#ef444433"}`,
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div style={{ marginTop: 2, flexShrink: 0 }}>
                {r.correct ? <CheckCircle2 size={15} color="#22c55e" /> : <XCircle size={15} color="#ef4444" />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: "'Fira Code','Cascadia Code','Consolas',monospace",
                  fontSize: 11.5, color: "#9ba3af", marginBottom: 4,
                }}>
                  {r.blank.answer}
                </div>
                {!r.correct && r.userAnswer && (
                  <div style={{ fontSize: 11, color: "#ef4444", marginBottom: 3 }}>
                    You wrote: <strong>{r.userAnswer}</strong>
                  </div>
                )}
                <div style={{ fontSize: 11.5, color: "#6b7280", lineHeight: 1.45 }}>
                  {r.blank.explanation}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={onRetry} style={{
          flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
          background: stackColor, color: "#fff", fontFamily: "inherit",
          fontSize: 14, fontWeight: 700, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}>
          <RotateCcw size={14} /> Retry
        </button>
        <button onClick={onBack} style={{
          flex: 1, padding: "12px 0", borderRadius: 12,
          border: "1px solid rgba(255,255,255,.1)",
          background: "transparent", color: isDark ? "#d1d5db" : "#374151",
          fontFamily: "inherit", fontSize: 14, fontWeight: 700, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}>
          <Home size={14} /> Challenges
        </button>
      </div>
    </div>
  );
}

// ── SESSION SCREEN ────────────────────────────────────────────────────────────

function SessionScreen({ challenge, onFinish, onAbort, isDark, stackColor }) {
  const blanks = challenge.code.filter((l) => l.type === "blank");

  const [currentBlankIdx, setCurrentBlankIdx] = useState(0);
  const [answers,         setAnswers]         = useState({});
  const [submitted,       setSubmitted]       = useState(false);
  const [results,         setResults]         = useState([]);
  const [showHint,        setShowHint]        = useState(false);
  const [feedbackIdx,     setFeedbackIdx]     = useState(null);
  const inputRefs = useRef({});

  const currentBlank = blanks[currentBlankIdx];
  const isLast       = currentBlankIdx === blanks.length - 1;
  const pct          = Math.round(((currentBlankIdx + (submitted ? 1 : 0)) / blanks.length) * 100);

  useEffect(() => {
    const el = inputRefs.current[currentBlankIdx];
    if (el && !submitted) el.focus();
  }, [currentBlankIdx, submitted]);

  const handleAnswerChange = (idx, val) => setAnswers((prev) => ({ ...prev, [idx]: val }));

  const handleSubmitBlank = () => {
    if (submitted) return;
    const userAnswer = (answers[currentBlankIdx] || "").trim();
    const ok = isCorrect(userAnswer, currentBlank);
    const newResult = { blank: currentBlank, userAnswer, correct: ok };
    const newResults = [...results, newResult];
    setResults(newResults);
    setFeedbackIdx(currentBlankIdx);
    setSubmitted(true);
    setShowHint(false);

    // If this was the last blank, save progress after a short pause
    if (isLast) {
      const finalPct = Math.round((newResults.filter((r) => r.correct).length / blanks.length) * 100);
      recordChallengeResult(challenge.id, finalPct);
    }
  };

  const handleNext = () => {
    if (isLast) {
      onFinish(results);
      return;
    }
    setCurrentBlankIdx((i) => i + 1);
    setSubmitted(false);
    setFeedbackIdx(null);
    setShowHint(false);
  };

  const handleKey = (e, idx) => {
    if (e.key === "Enter" && idx === currentBlankIdx) {
      if (!submitted) handleSubmitBlank();
      else handleNext();
    }
  };

  const currentResult = feedbackIdx !== null ? results[feedbackIdx] : null;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      {/* Progress bar */}
      <div style={{ padding: "10px 16px 6px", flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
          <span style={{ fontSize: 11, color: "#6b7280" }}>
            Blank {currentBlankIdx + 1} of {blanks.length}
          </span>
          <span style={{ fontSize: 11, fontWeight: 700, color: stackColor }}>{pct}%</span>
        </div>
        <div style={{ height: 4, borderRadius: 2, background: isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.07)", overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: stackColor, borderRadius: 2, transition: "width .3s" }} />
        </div>
      </div>

      {/* Scrollable body */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 16px 24px" }}>
        {/* Brief (collapsed after first blank) */}
        {currentBlankIdx === 0 && !submitted && (
          <div style={{
            fontSize: 12.5, color: isDark ? "#9ca3af" : "#4b5563",
            lineHeight: 1.6, marginBottom: 12, padding: "10px 14px",
            background: isDark ? "rgba(255,255,255,.03)" : "#f9faff",
            borderRadius: 10, border: `1px solid ${isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.07)"}`,
          }}>
            {challenge.brief}
          </div>
        )}

        {/* Code block */}
        <CodeBlock
          lines={challenge.code}
          currentBlankIdx={currentBlankIdx}
          answers={answers}
          submitted={submitted}
          results={results}
          onAnswerChange={handleAnswerChange}
          onKeyDown={handleKey}
          inputRefs={inputRefs}
        />

        {/* Hint */}
        {!submitted && (
          <div style={{ marginTop: 10 }}>
            {!showHint ? (
              <button onClick={() => setShowHint(true)} style={{
                background: "none", border: "none", padding: 0,
                fontSize: 12, color: "#6b7280", cursor: "pointer", fontFamily: "inherit",
              }}>Show hint</button>
            ) : (
              <div style={{
                fontSize: 12.5, color: isDark ? "#9ca3af" : "#4b5563",
                padding: "9px 12px", borderRadius: 9, marginTop: 6,
                background: isDark ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.03)",
                border: `1px solid ${isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.06)"}`,
              }}>
                {currentBlank.hint}
              </div>
            )}
          </div>
        )}

        {/* Feedback */}
        {submitted && currentResult && (
          <div style={{
            marginTop: 12, padding: "12px 14px", borderRadius: 12,
            background: currentResult.correct
              ? (isDark ? "rgba(34,197,94,.1)"  : "rgba(34,197,94,.08)")
              : (isDark ? "rgba(239,68,68,.1)"  : "rgba(239,68,68,.06)"),
            border: `1px solid ${currentResult.correct ? "#22c55e44" : "#ef444444"}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              {currentResult.correct
                ? <CheckCircle2 size={15} color="#22c55e" />
                : <XCircle      size={15} color="#ef4444" />}
              <span style={{ fontSize: 13, fontWeight: 700, color: currentResult.correct ? "#22c55e" : "#ef4444" }}>
                {currentResult.correct ? "Correct!" : `Answer: ${currentBlank.answer}`}
              </span>
            </div>
            <div style={{ fontSize: 12, color: isDark ? "#9ba3af" : "#4b5563", lineHeight: 1.5 }}>
              {currentBlank.explanation}
            </div>
          </div>
        )}

        {/* CTA */}
        <div style={{ marginTop: 14 }}>
          {!submitted ? (
            <button
              onClick={handleSubmitBlank}
              disabled={!(answers[currentBlankIdx] || "").trim()}
              style={{
                width: "100%", padding: "13px 0", borderRadius: 12, border: "none",
                background: (answers[currentBlankIdx] || "").trim()
                  ? stackColor : (isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.07)"),
                color: (answers[currentBlankIdx] || "").trim() ? "#fff" : (isDark ? "#374151" : "#c9cdd6"),
                fontFamily: "inherit", fontSize: 14, fontWeight: 700,
                cursor: (answers[currentBlankIdx] || "").trim() ? "pointer" : "not-allowed",
                transition: "background .15s",
              }}>
              Submit
            </button>
          ) : (
            <button onClick={handleNext} style={{
              width: "100%", padding: "13px 0", borderRadius: 12, border: "none",
              background: stackColor, color: "#fff",
              fontFamily: "inherit", fontSize: 14, fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            }}>
              {isLast ? "See Results" : <><ArrowRight size={15} /> Next Blank</>}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── MAIN VIEW ─────────────────────────────────────────────────────────────────

export default function ChallengesView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings }) {
  const ready = useMountDelay();

  const availableStacks = useMemo(
    () => STACK_ORDER.filter((s) => challengeLibrary.some((c) => c.stack === s)),
    []
  );

  const [activeStack,    setActiveStack]    = useState(availableStacks[0] || STACK_ORDER[0]);
  const [activeLevel,    setActiveLevel]    = useState("beginner");
  const [screen,         setScreen]         = useState("browse");
  const [activeChallenge,setActiveChallenge]= useState(null);
  const [sessionResults, setSessionResults] = useState([]);

  const stackColor = STACK_META[activeStack]?.color || "#f59e0b";
  const progress   = loadChallengeProgress();

  const challenges = useMemo(() =>
    challengeLibrary.filter((c) => c.stack === activeStack && c.level === activeLevel),
    [activeStack, activeLevel]
  );

  const levelPct = useMemo(() => {
    if (!challenges.length) return 0;
    const done = challenges.filter((c) => (progress[c.id]?.attempts || 0) > 0).length;
    return Math.round((done / challenges.length) * 100);
  }, [challenges, progress]);

  const hasData = availableStacks.includes(activeStack) && challenges.length > 0;

  const openChallenge = (c)  => { setActiveChallenge(c); setSessionResults([]); setScreen("session"); };
  const handleFinish  = (r)  => { setSessionResults(r);  setScreen("result"); };
  const handleRetry   = ()   => { setSessionResults([]);  setScreen("session"); };
  const backToBrowse  = ()   => { setActiveChallenge(null); setScreen("browse"); };

  // ── Session ────────────────────────────────────────────────────────────────
  if (screen === "session" && activeChallenge) {
    return (
      <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title={activeChallenge.title} onBack={backToBrowse}
          isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="Tackling coding challenges on CodeBreeder! #CodeBreeder" />
        <SessionScreen
          challenge={activeChallenge} onFinish={handleFinish}
          onAbort={backToBrowse} isDark={isDark} stackColor={stackColor} />
      </div>
    );
  }

  // ── Result ─────────────────────────────────────────────────────────────────
  if (screen === "result" && activeChallenge) {
    return (
      <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title="Challenge Result" onBack={backToBrowse}
          isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="Just completed a coding challenge on CodeBreeder! #CodeBreeder" />
        <ResultScreen
          challenge={activeChallenge} results={sessionResults}
          onRetry={handleRetry} onBack={backToBrowse}
          isDark={isDark} stackColor={stackColor} />
      </div>
    );
  }

  // ── Browse ─────────────────────────────────────────────────────────────────
  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>

      <TopBar title="Challenges" onBack={onBack}
        isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText="Taking on Challenges in CodeBreeder! #CodeBreeder"
        level={activeLevel} onLevelChange={setActiveLevel} />

      {/* Stack bar */}
      {!ready ? (
        <div style={{ display:"flex", gap:8, padding:"10px 14px", flexShrink:0,
          borderBottom:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}` }}>
          {[0,60,120,180,240].map(d => (
            <div key={d} className="skel-badge" style={{ width:38, height:38, borderRadius:10, flexShrink:0, animationDelay:`${d}ms` }} />
          ))}
        </div>
      ) : (
        <div style={{ display:"flex", gap:8, padding:"10px 14px", overflowX:"auto", flexShrink:0,
          borderBottom:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}` }}>
          {STACK_ORDER.map((s) => {
            const active    = s === activeStack;
            const available = availableStacks.includes(s);
            const col       = STACK_META[s]?.color || "#f59e0b";
            return (
              <button key={s} onClick={() => available && setActiveStack(s)}
                disabled={!available} title={s} aria-label={s}
                style={{
                  display:"flex", alignItems:"center", justifyContent:"center",
                  width:38, height:38, borderRadius:10, flexShrink:0,
                  border:`1.5px solid ${active?col:(isDark?"rgba(255,255,255,.1)":"rgba(0,0,0,.12)")}`,
                  background: active?`${col}22`:"transparent",
                  cursor: available?"pointer":"not-allowed",
                  opacity: available?1:0.35, transition:"all .18s",
                  boxShadow: active?`0 0 0 1px ${col}44`:"none",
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
        <div style={{ display:"flex", flexShrink:0,
          borderBottom:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}` }}>
          {LEVELS.map(({ id, label, icon, color, bg }) => {
            const active = id === activeLevel;
            return (
              <button key={id} onClick={() => setActiveLevel(id)} style={{
                flex:1, padding:"9px 0", border:"none", fontFamily:"inherit",
                background: active?bg:"transparent", cursor:"pointer",
                borderBottom:`2.5px solid ${active?color:"transparent"}`,
                color: active?color:(isDark?"#6b7280":"#9ba3af"),
                fontSize:12.5, fontWeight:active?700:500, transition:"all .15s",
                display:"flex", alignItems:"center", justifyContent:"center", gap:5,
              }}>
                <span style={{ color: active?color:(isDark?"#4b5563":"#c9cdd6") }}>{icon}</span>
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
        <div style={{ padding:"10px 18px 2px", display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
          <div style={{ flex:1, height:4, borderRadius:2, background:isDark?"rgba(255,255,255,.06)":"rgba(0,0,0,.07)", overflow:"hidden" }}>
            <div style={{ width:`${levelPct}%`, height:"100%", borderRadius:2, background:stackColor, transition:"width .4s" }} />
          </div>
          <span style={{ fontSize:11, fontWeight:700, color:stackColor, minWidth:38, textAlign:"right" }}>
            {levelPct}% done
          </span>
        </div>
      )}

      {/* Cards */}
      <div style={{ flex:1, overflowY:"auto", padding:"8px 16px 24px" }}>
        {!ready ? (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {[0,60,120].map(d => (
              <div key={d} className="skel-card" style={{ height:72, animationDelay:`${d}ms` }}>
                <div className="skel-badge" />
                <div style={{ flex:1, display:"flex", flexDirection:"column", gap:8 }}>
                  <div className="skel-line" style={{ width:"50%", height:12, borderRadius:5 }} />
                  <div className="skel-line" style={{ width:"80%", height:9, borderRadius:4 }} />
                  <div className="skel-line" style={{ width:"35%", height:9, borderRadius:4 }} />
                </div>
                <div className="skel-chevron" />
              </div>
            ))}
          </div>
        ) : !hasData ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"48px 24px", textAlign:"center" }}>
            <div style={{ display:"flex", justifyContent:"center", marginBottom:12 }}>
              <Construction size={30} color="#f59e0b" />
            </div>
            <div style={{ fontSize:14, fontWeight:700, color:isDark?"#e2e4e9":"#181a22", marginBottom:6 }}>
              No {activeLevel} challenges yet
            </div>
            <div style={{ fontSize:12.5, color:"#6b7280", lineHeight:1.5 }}>
              {activeStack} {activeLevel} challenges are coming soon.
            </div>
          </div>
        ) : (
          challenges.map((c) => {
            const rec  = progress[c.id];
            const pct  = rec?.bestPct || 0;
            const col  = pct >= 90 ? "#22c55e" : pct >= 70 ? "#f59e0b" : "#4b5563";
            const done = (rec?.attempts || 0) > 0;
            return (
              <button key={c.id} onClick={() => openChallenge(c)} style={{
                display:"flex", alignItems:"center", width:"100%",
                padding:"14px 16px", marginBottom:8, borderRadius:14,
                border:`1.5px solid ${done ? stackColor+"44" : (isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)")}`,
                background: isDark?"rgba(255,255,255,.03)":"#fff",
                cursor:"pointer", textAlign:"left", gap:14, transition:"all .15s",
              }}>
                {/* Difficulty badge */}
                <div style={{
                  width:32, height:32, borderRadius:10, flexShrink:0,
                  background:`${stackColor}18`, border:`1px solid ${stackColor}30`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}>
                  <Stars value={c.difficulty} color={stackColor} />
                </div>

                {/* Title + meta + score bar */}
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:2 }}>
                    <span style={{ fontSize:14, fontWeight:700, color:isDark?"#e2e4e9":"#181a22" }}>
                      {c.title}
                    </span>
                    <span style={{ fontSize:10, color:"#6b7280", flexShrink:0 }}>{c.timeEst}</span>
                  </div>
                  <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:5 }}>
                    {c.skills.slice(0, 3).map((s) => (
                      <SkillTag key={s} label={s} color={stackColor} />
                    ))}
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <div style={{ flex:1, height:3, borderRadius:2, background:isDark?"rgba(255,255,255,.06)":"rgba(0,0,0,.07)", overflow:"hidden" }}>
                      <div style={{ width:`${pct}%`, height:"100%", background:col, borderRadius:2, transition:"width .4s" }} />
                    </div>
                    <span style={{ fontSize:11, fontWeight:700, color:pct>0?col:(isDark?"#374151":"#d1d5db"), minWidth:30, textAlign:"right" }}>
                      {pct > 0 ? `${pct}%` : "—"}
                    </span>
                  </div>
                </div>

                <ChevronRight size={16} color={isDark?"#374151":"#d1d5db"} />
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
