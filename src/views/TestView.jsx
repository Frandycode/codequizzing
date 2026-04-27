/**
 * TestView.jsx — Practice › Test
 *
 * Screens:
 *   browse   — stack bar, level tabs, progress bar, topic cards + footer
 *   settings — pre-session setup (difficulty, timer, count)
 *   session  — one question at a time: prompt → text input → submit → feedback
 *   result   — score summary with per-question breakdown
 */

import { useState, useMemo, useRef, useEffect } from "react";
import { ChevronRight, Construction, CheckCircle2, XCircle, ArrowRight, RotateCcw, Home, Flame, Zap, Bookmark, Volume2, VolumeX, Keyboard } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import { LuCoffee } from "react-icons/lu";
import TopBar             from "../components/TopBar";
import SessionSetupScreen from "../components/SessionSetupScreen";
import Modal              from "../components/Modal";
import ControlRow         from "../components/ControlRow";
import { StackIcon, STACK_META, STACK_ORDER } from "../components/StackIcons";
import ProgRow             from "../components/ProgRow";
import TimerArc           from "../components/TimerArc";
import KbShortcutsPanel   from "../components/KbShortcutsPanel";
import { useMountDelay }   from "../hooks/useMountDelay";
import { useSound }        from "../hooks/useSound";
import { useQuizTimer }    from "../hooks/useQuizTimer";
import testLibrary from "../data/testLibrary";

// ── Constants ─────────────────────────────────────────────────────────────────

const LEVELS = [
  { id: "beginner", label: "Beginner", icon: <FaSeedling size={11}/>, color: "#22c55e", bg: "rgba(34,197,94,.12)"  },
  { id: "advanced", label: "Advanced", icon: <FaBolt     size={11}/>, color: "#f59e0b", bg: "rgba(245,158,11,.12)" },
  { id: "pro",      label: "Pro",      icon: <FaFire     size={11}/>, color: "#ef4444", bg: "rgba(239,68,68,.12)"  },
];

const STORAGE_KEY = "cq_test_progress";

// ── Storage helpers ───────────────────────────────────────────────────────────

function loadTestProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
}

function saveTestProgress(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function recordTopicResult(topicId, pct) {
  const all  = loadTestProgress();
  const prev = all[topicId] || { attempts: 0, bestPct: 0 };
  all[topicId] = {
    attempts: prev.attempts + 1,
    bestPct:  Math.max(prev.bestPct, pct),
  };
  saveTestProgress(all);
}

// ── Answer checking ───────────────────────────────────────────────────────────

function isCorrect(userInput, question) {
  const clean = (s) => (s || "").trim().toLowerCase();
  const user  = clean(userInput);
  if (!user) return false;
  if (user === clean(question.answer)) return true;
  return (question.alts || []).some((a) => user === clean(a));
}

// ── Prompt renderer — highlights ___ as an underline blank ───────────────────

function Prompt({ text }) {
  const parts = text.split("___");
  return (
    <span>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <span style={{
              display: "inline-block", minWidth: 72, height: "1.1em",
              borderBottom: "2.5px solid #4a7cf7",
              verticalAlign: "bottom", margin: "0 4px",
            }} />
          )}
        </span>
      ))}
    </span>
  );
}

function scoreColor(pct) {
  if (pct >= 90) return "#22c55e";
  if (pct >= 70) return "#f59e0b";
  return "#ef4444";
}

// ── RESULT SCREEN ─────────────────────────────────────────────────────────────

function ResultScreen({ topic, results, onRetry, onBack, isDark }) {
  const correct = results.filter((r) => r.correct).length;
  const pct     = Math.round((correct / results.length) * 100);
  const col     = scoreColor(pct);

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "24px 16px" }}>
      {/* Score hero */}
      <div style={{
        textAlign: "center", padding: "28px 20px",
        background: "rgba(255,255,255,.04)",
        border: `2px solid ${col}44`, borderRadius: 20, marginBottom: 18,
      }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: col, lineHeight: 1 }}>{pct}%</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#9ca3af", marginTop: 6 }}>
          {correct} / {results.length} correct
        </div>
        <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>{topic}</div>
      </div>

      {/* Per-question breakdown */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {results.map((r, i) => (
          <div key={i} style={{
            borderRadius: 12, padding: "12px 14px",
            background: "rgba(255,255,255,.03)",
            border: `1px solid ${r.correct ? "#22c55e33" : "#ef444433"}`,
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div style={{ marginTop: 2, flexShrink: 0 }}>
                {r.correct
                  ? <CheckCircle2 size={16} color="#22c55e" />
                  : <XCircle      size={16} color="#ef4444" />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, color: isDark ? "#d1d5db" : "#374151", lineHeight: 1.5, marginBottom: 4 }}>
                  {r.question.prompt.replace("___", `[${r.question.answer}]`)}
                </div>
                {!r.correct && r.userAnswer && (
                  <div style={{ fontSize: 11.5, color: "#ef4444", marginBottom: 3 }}>
                    Your answer: <strong>{r.userAnswer}</strong>
                  </div>
                )}
                {!r.correct && !r.userAnswer && (
                  <div style={{ fontSize: 11.5, color: "#ef4444", marginBottom: 3 }}>Skipped</div>
                )}
                <div style={{ fontSize: 11.5, color: "#6b7280", lineHeight: 1.45 }}>
                  {r.question.explanation}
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
          background: "#4a7cf7", color: "#fff", fontFamily: "inherit",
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
          <Home size={14} /> Topics
        </button>
      </div>
    </div>
  );
}

// ── SESSION SCREEN ────────────────────────────────────────────────────────────

function SessionScreen({ topicEntry, onFinish, onAbort, isDark, stackColor, limit = 5, mode = "beginner", timerSecs = 0, totalAnswered = 0, sessionBreakLimit = 30 }) {
  const questions = useMemo(() => {
    const shuffled = [...topicEntry.questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(limit, shuffled.length));
  }, [topicEntry, limit]);

  const [idx,       setIdx]       = useState(0);
  const [input,     setInput]     = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [correct,   setCorrect]   = useState(false);
  const [showHint,  setShowHint]  = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [skipsUsed, setSkipsUsed] = useState(0);
  const [streak,    setStreak]    = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [results,   setResults]   = useState([]);
  const [soundOn,   setSoundOn]   = useState(true);
  const [showKb,    setShowKb]    = useState(false);
  const inputRef = useRef(null);
  const { playCorrect, playWrong } = useSound();
  const { timeLeft } = useQuizTimer(timerSecs, idx, submitted, () => {});

  // answers array for ProgRow (length = questions.length, filled as we go)
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(undefined));

  const totalHints = mode === "pro" ? 0 : mode === "advanced" ? Math.max(1, Math.floor(questions.length / 5)) : Infinity;
  const maxSkips   = mode === "pro" ? 0 : mode === "advanced" ? Math.max(1, Math.floor(questions.length / 5)) : Infinity;
  const canHintNow = totalHints === Infinity ? true : hintsUsed < totalHints;
  const canSkipNow = maxSkips  === Infinity ? true : skipsUsed < maxSkips;

  const q = questions[idx];

  useEffect(() => {
    if (!submitted && inputRef.current) inputRef.current.focus();
  }, [idx, submitted]);

  const doStartOver = () => {
    setIdx(0); setInput(""); setSubmitted(false); setCorrect(false);
    setShowHint(false); setHintsUsed(0); setSkipsUsed(0); setResults([]);
    setStreak(0); setSessionXP(0);
    setAnswers(Array(questions.length).fill(undefined));
  };

  const handleSubmit = () => {
    if (submitted) return;
    const ok = isCorrect(input, q);
    setCorrect(ok);
    setSubmitted(true);
    if (soundOn) { ok ? playCorrect() : playWrong(); }
    const newAnswers = [...answers];
    newAnswers[idx] = ok ? "correct" : "incorrect";
    setAnswers(newAnswers);
    if (ok) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setSessionXP(x => x + (newStreak >= 3 ? 15 : 10));
    } else {
      setStreak(0);
    }
    setResults(prev => [...prev, { question: q, userAnswer: input.trim(), correct: ok }]);
  };

  const handleSkip = () => {
    if (!canSkipNow || submitted) return;
    setSkipsUsed(s => s + 1);
    const newAnswers = [...answers];
    newAnswers[idx] = "incorrect";
    setAnswers(newAnswers);
    setStreak(0);
    const entry = { question: q, userAnswer: "", correct: false, skipped: true };
    const all = [...results, entry];
    if (idx + 1 < questions.length) {
      setResults(all);
      setIdx(i => i + 1);
      setInput(""); setSubmitted(false); setCorrect(false); setShowHint(false);
    } else {
      const finalPct = Math.round((all.filter(r => r.correct).length / all.length) * 100);
      recordTopicResult(topicEntry.id, finalPct);
      onFinish(all);
    }
  };

  const handleNext = () => {
    if (idx + 1 < questions.length) {
      setIdx(i => i + 1);
      setInput(""); setSubmitted(false); setCorrect(false); setShowHint(false);
    } else {
      const finalPct = Math.round((results.filter(r => r.correct).length / results.length) * 100);
      recordTopicResult(topicEntry.id, finalPct);
      onFinish(results);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") { if (!submitted) handleSubmit(); else handleNext(); }
  };

  const toggleHint = () => {
    if (!showHint && !canHintNow) return;
    if (!showHint) setHintsUsed(h => h + 1);
    setShowHint(h => !h);
  };

  const hintsLeft = totalHints === Infinity ? Infinity : Math.max(0, totalHints - hintsUsed);
  const skipsLeft = maxSkips  === Infinity ? Infinity : Math.max(0, maxSkips - skipsUsed);

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, position: "relative" }}>

      {/* ── ProgRow — same as Quiz ── */}
      <ProgRow total={questions.length} current={idx} answers={answers} />

      {/* ── Stats strip — identical to Quiz ── */}
      <div className="quiz-strip">
        <span className={`streak-pill${streak === 0 ? " dim" : ""}`}>
          <Flame size={12} /> {streak}
        </span>
        <span className="xp-session">
          <Zap size={12} /> {sessionXP} XP
        </span>
        {totalAnswered > 0 && (
          <span style={{ fontSize:10, color: totalAnswered >= sessionBreakLimit ? "#f87171" : "#6b7280",
            display:"flex", alignItems:"center", gap:3 }}>
            <LuCoffee size={12} style={{marginRight:3}}/>{totalAnswered}/{sessionBreakLimit}
          </span>
        )}
        <button className="sound-btn" onClick={() => setSoundOn(s => !s)}
          title={soundOn ? "Mute sounds" : "Enable sounds"}>
          {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
        </button>
        <TimerArc secondsLeft={timeLeft} totalSeconds={timerSecs} />
      </div>

      {/* ── Question num row ── */}
      <div className="q-area" role="region" aria-label="Question area">
        <div className="q-num-row">
          <div className="q-num">{idx + 1}.</div>
          <button style={{ background:"none", border:"none", cursor:"pointer", padding:2,
            color: isDark ? "#4b5563" : "#c9cdd6", display:"flex", alignItems:"center" }}
            title="Bookmark" aria-label="Bookmark question">
            <Bookmark size={14} />
          </button>
        </div>

        {/* Prompt card */}
        <div style={{
          background: isDark ? "rgba(255,255,255,.04)" : "#fff",
          border: `1.5px solid ${isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"}`,
          borderRadius: 14, padding: "16px 16px", marginBottom: 12,
        }}>
          <div style={{ fontSize: 13.5, color: isDark ? "#d1d5db" : "#374151", lineHeight: 1.8 }}>
            <Prompt text={q.prompt} />
          </div>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => { if (!submitted) setInput(e.target.value); }}
          onKeyDown={handleKey}
          placeholder="Type your answer…"
          disabled={submitted}
          style={{
            width: "100%", padding: "12px 14px",
            borderRadius: 12, fontFamily: "inherit", fontSize: 14,
            border: `1.5px solid ${isDark ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.12)"}`,
            background: isDark ? "rgba(255,255,255,.05)" : "#fff",
            color: isDark ? "#e2e4e9" : "#181a22",
            outline: "none", boxSizing: "border-box",
          }}
        />

        {/* Inline hint */}
        {showHint && q.hint && (
          <div style={{
            marginTop: 12, padding: "12px 14px", borderRadius: 12,
            background: isDark ? "rgba(251,191,36,.08)" : "rgba(251,191,36,.06)",
            border: "1px solid rgba(251,191,36,.3)",
            animation: "stSheetUp .2s ease",
          }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".07em",
              textTransform: "uppercase", color: "#fbbf24", marginBottom: 5 }}>Hint</div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6,
              color: isDark ? "#d1d5db" : "#374151" }}>{q.hint}</p>
          </div>
        )}

        {/* ── Inline result feedback (replaces popup overlay) ── */}
        {submitted && (
          <div style={{ marginTop: 12 }}>
            {/* Color-coded input */}
            <input readOnly value={input} style={{
              width: "100%", padding: "12px 14px", borderRadius: 12,
              fontFamily: "inherit", fontSize: 14,
              border: `2px solid ${correct ? "#22c55e" : "#ef4444"}`,
              background: correct
                ? (isDark ? "rgba(34,197,94,.1)" : "rgba(34,197,94,.06)")
                : (isDark ? "rgba(239,68,68,.1)"  : "rgba(239,68,68,.06)"),
              color: isDark ? "#e2e4e9" : "#181a22",
              outline: "none", boxSizing: "border-box", marginBottom: 10,
            }} />
            {/* Feedback strip */}
            <div style={{
              padding: "11px 13px", borderRadius: 12,
              background: correct
                ? (isDark ? "rgba(34,197,94,.1)" : "rgba(34,197,94,.08)")
                : (isDark ? "rgba(239,68,68,.1)"  : "rgba(239,68,68,.06)"),
              border: `1px solid ${correct ? "#22c55e44" : "#ef444444"}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                {correct ? <CheckCircle2 size={14} color="#22c55e" /> : <XCircle size={14} color="#ef4444" />}
                <span style={{ fontSize: 13, fontWeight: 700, color: correct ? "#22c55e" : "#ef4444" }}>
                  {correct ? "Correct!" : `Answer: ${q.answer}`}
                </span>
              </div>
              <div style={{ fontSize: 12, color: isDark ? "#9ba3af" : "#4b5563", lineHeight: 1.5 }}>
                {q.explanation}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Control row — action switches to Next after submit ── */}
      <ControlRow
        mode={mode}
        onStartOver={doStartOver}
        onSkip={handleSkip}
        skipsLeft={skipsLeft}
        canSkip={canSkipNow && !submitted && questions.length > 1}
        onHint={totalHints !== 0 ? toggleHint : undefined}
        hintsLeft={hintsLeft}
        hintOpen={showHint}
        isDark={isDark}
        actionLabel={submitted
          ? (idx + 1 < questions.length ? "Next →" : "See Results")
          : "Submit"}
        onAction={submitted ? handleNext : handleSubmit}
        actionDisabled={!submitted && !input.trim()}
        actionColor={submitted ? "#4a7cf7" : stackColor}
      />

      {showKb && <KbShortcutsPanel onClose={() => setShowKb(false)} isDark={isDark} />}
      <button className="kb-fab" onClick={() => setShowKb(s => !s)}
        title="Keyboard shortcuts" aria-label="Keyboard shortcuts">
        <Keyboard size={13} />
      </button>
    </div>
  );
}

// ── MAIN VIEW ─────────────────────────────────────────────────────────────────

export default function TestView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings, onGoFlashcards, onGoStudyGuide, onGoRobotBattle }) {
  const ready = useMountDelay();

  const availableStacks = useMemo(
    () => STACK_ORDER.filter((s) => testLibrary.some((t) => t.stack === s)),
    []
  );

  const [activeStack,    setActiveStack]    = useState(availableStacks[0] || STACK_ORDER[0]);
  const [activeLevel,    setActiveLevel]    = useState("beginner");
  const [screen,         setScreen]         = useState("browse");
  const [activeTopic,    setActiveTopic]    = useState(null);
  const [sessionResults, setSessionResults] = useState([]);
  const [sessionLimit,   setSessionLimit]   = useState(5);
  const [sessionMode,    setSessionMode]    = useState("beginner");
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const stackColor = STACK_META[activeStack]?.color || "#4a7cf7";
  const progress   = loadTestProgress();

  const topics = useMemo(() =>
    testLibrary.filter((t) => t.stack === activeStack && t.level === activeLevel),
    [activeStack, activeLevel]
  );

  const levelPct = useMemo(() => {
    if (!topics.length) return 0;
    const done = topics.filter((t) => (progress[t.id]?.attempts || 0) > 0).length;
    return Math.round((done / topics.length) * 100);
  }, [topics, progress]);

  const hasTopics = availableStacks.includes(activeStack) && topics.length > 0;

  const openTopic      = (t) => { setActiveTopic(t); setSessionResults([]); setScreen("settings"); };
  const handleFinish   = (r) => { setSessionResults(r); setScreen("result"); };
  const handleRetry    = ()  => { setSessionResults([]); setScreen("session"); };
  const backToBrowse   = ()  => { setActiveTopic(null); setScreen("browse"); };
  const guardedBack    = ()  => { if (screen === "session") { setShowExitConfirm(true); } else { backToBrowse(); } };
  const handleStartSession = ({ limit, mode }) => { setSessionLimit(limit); setSessionMode(mode); setScreen("session"); };

  // ── Settings ───────────────────────────────────────────────────────────────
  if (screen === "settings" && activeTopic) {
    return (
      <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title={`Test: ${activeTopic.topic}`} onBack={backToBrowse}
          isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="About to take a test on CodeBreeder! #CodeBreeder" />
        <SessionSetupScreen
          type="test" topic={activeTopic}
          isDark={isDark} stackColor={stackColor}
          onStart={handleStartSession} onBack={backToBrowse}
          onGoRobotBattle={onGoRobotBattle}
        />
      </div>
    );
  }

  // ── Session ────────────────────────────────────────────────────────────────
  if (screen === "session" && activeTopic) {
    return (
      <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title={`Test: ${activeTopic.topic}`} onBack={guardedBack}
          isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="Testing my Python knowledge on CodeBreeder! #CodeBreeder" />
        <SessionScreen
          topicEntry={activeTopic} onFinish={handleFinish}
          onAbort={backToBrowse} isDark={isDark} stackColor={stackColor}
          limit={sessionLimit} mode={sessionMode} />
        {showExitConfirm && (
          <Modal
            icon={<XCircle size={26} color="#ef4444" />}
            title="Abandon Test?"
            body="Your current test progress will be lost. This cannot be undone."
            cancelLabel="Keep going"
            confirmLabel="Exit test"
            confirmClass="red"
            onCancel={() => setShowExitConfirm(false)}
            onConfirm={() => { setShowExitConfirm(false); backToBrowse(); }}
          />
        )}
      </div>
    );
  }

  // ── Result ─────────────────────────────────────────────────────────────────
  if (screen === "result" && activeTopic) {
    const pct = Math.round((sessionResults.filter((r) => r.correct).length / sessionResults.length) * 100);
    return (
      <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title="Test Result" onBack={backToBrowse}
          isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText={`I scored ${pct}% on CodeBreeder Test! #CodeBreeder`} />
        <ResultScreen topic={activeTopic.topic} results={sessionResults}
          onRetry={handleRetry} onBack={backToBrowse} isDark={isDark} />
      </div>
    );
  }

  // ── Browse ─────────────────────────────────────────────────────────────────
  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>

      <TopBar title="Test" onBack={onBack}
        isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText="Testing my knowledge on CodeBreeder! #CodeBreeder"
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
            const col       = STACK_META[s]?.color || "#4a7cf7";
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

      {/* Topic cards */}
      <div style={{ flex:1, overflowY:"auto", padding:"8px 16px 12px", minHeight:0 }}>
        {!ready ? (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {[0,60,120].map(d => (
              <div key={d} className="skel-card" style={{ height:64, animationDelay:`${d}ms` }}>
                <div className="skel-badge" />
                <div style={{ flex:1, display:"flex", flexDirection:"column", gap:8 }}>
                  <div className="skel-line" style={{ width:"55%", height:12, borderRadius:5 }} />
                  <div className="skel-line" style={{ width:"35%", height:9, borderRadius:4 }} />
                </div>
                <div className="skel-chevron" />
              </div>
            ))}
          </div>
        ) : !hasTopics ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"48px 24px", textAlign:"center" }}>
            <div style={{ display:"flex", justifyContent:"center", marginBottom:12 }}>
              <Construction size={30} color="#f59e0b" />
            </div>
            <div style={{ fontSize:14, fontWeight:700, color:isDark?"#e2e4e9":"#181a22", marginBottom:6 }}>
              No {activeLevel} tests yet
            </div>
            <div style={{ fontSize:12.5, color:"#6b7280", lineHeight:1.5 }}>
              {activeStack} {activeLevel} tests are coming soon.
            </div>
          </div>
        ) : (
          topics.map((t) => {
            const rec = progress[t.id];
            const pct = rec?.bestPct || 0;
            const col = pct >= 90 ? "#22c55e" : pct >= 70 ? "#f59e0b" : "#4b5563";
            return (
              <button key={t.id} onClick={() => openTopic(t)} style={{
                display:"flex", alignItems:"center", width:"100%",
                padding:"14px 16px", marginBottom:8, borderRadius:14,
                border:`1.5px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}`,
                background: isDark?"rgba(255,255,255,.03)":"#fff",
                cursor:"pointer", textAlign:"left", gap:14, transition:"all .15s",
              }}>
                <div style={{
                  width:32, height:32, borderRadius:10, flexShrink:0,
                  background:`${stackColor}18`, border:`1px solid ${stackColor}30`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:11, fontWeight:700, color:stackColor,
                }}>
                  {t.questions.length}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:isDark?"#e2e4e9":"#181a22", marginBottom:3 }}>
                    {t.topic}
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

      {/* ── Footer ── */}
      <div style={{
        flexShrink:0, padding:"10px 16px 18px",
        borderTop:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}`,
      }}>
        <div style={{ fontSize:11, fontWeight:600, textAlign:"center", color:isDark?"#4b5563":"#c9cdd6", letterSpacing:"0.03em", marginBottom:10, textTransform:"uppercase" }}>
          Not feeling confident yet?
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={onGoFlashcards} style={{
            flex:1, padding:"11px 0", borderRadius:12, border:"none",
            background:isDark?"rgba(74,124,247,.15)":"rgba(74,124,247,.1)",
            color:"#4a7cf7", fontFamily:"inherit", fontSize:13, fontWeight:700, cursor:"pointer",
          }}>Flashcards</button>
          <button onClick={onGoStudyGuide} style={{
            flex:1, padding:"11px 0", borderRadius:12, border:"none",
            background:isDark?"rgba(34,197,94,.12)":"rgba(34,197,94,.08)",
            color:"#22c55e", fontFamily:"inherit", fontSize:13, fontWeight:700, cursor:"pointer",
          }}>Study Guide</button>
        </div>
      </div>
    </div>
  );
}
