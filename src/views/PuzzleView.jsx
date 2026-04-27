/**
 * PuzzleView.jsx — Practice › Puzzle
 *
 * Flow: Browse → Session → Result
 * Session chrome matches QuizView: TopBar + progress+timer strip + skip row + mode content.
 * Only the answer mechanism differs (drag-drop via PuzzleEngine).
 *
 * Skip rules mirror quiz:
 *   beginner → unlimited skips
 *   advanced → 25% of questions (min 2), skip warns, skipped = wrong
 *   pro      → no skipping
 */
import { useState, useCallback, memo, useRef, useEffect } from "react";
import { Lock, ChevronRight, RotateCcw, CheckCircle, Flame, XCircle, Bookmark, Volume2, VolumeX, Keyboard, Zap } from "lucide-react";
import { FaSeedling, FaBolt, FaFire, FaPuzzlePiece } from "react-icons/fa";
import { LuCoffee } from "react-icons/lu";
import { GiExitDoor } from "react-icons/gi";
import TopBar             from "../components/TopBar";
import ControlRow         from "../components/ControlRow";
import PuzzleEngine       from "../components/PuzzleEngine";
import Modal              from "../components/Modal";
import TimerArc           from "../components/TimerArc";
import SessionSetupScreen from "../components/SessionSetupScreen";
import { StackIcon, STACK_META, STACK_ORDER } from "../components/StackIcons";
import { getPuzzleTopics, PUZZLE_STACKS }     from "../data/puzzleLibrary";
import ProgRow              from "../components/ProgRow";
import { TIMER_OPTIONS, MODES }               from "../data/shared/constants";
import { useQuizTimer }                       from "../hooks/useQuizTimer";
import { getTopicRecord, updateTopicRecord }  from "../utils/storage";
import { useMountDelay }  from "../hooks/useMountDelay";
import { useSound }       from "../hooks/useSound";
import KbShortcutsPanel  from "../components/KbShortcutsPanel";
import { SkeletonList } from "../components/Skeleton";

const LEVELS = [
  { id:"beginner", label:"Beginner", icon:<FaSeedling size={11}/>, color:"#22c55e", bg:"rgba(34,197,94,.12)"  },
  { id:"advanced", label:"Advanced", icon:<FaBolt     size={11}/>, color:"#f59e0b", bg:"rgba(245,158,11,.12)" },
  { id:"pro",      label:"Pro",      icon:<FaFire     size={11}/>, color:"#ef4444", bg:"rgba(239,68,68,.12)"  },
];

// ─── Skip rules per level (mirrors MODES in quiz) ─────────────────────────────
const SKIP_RULES = {
  beginner: { canSkip: true,  skipWarning: false, skipLimit: () => Infinity },
  advanced: { canSkip: true,  skipWarning: true,  skipLimit: (n) => Math.floor(n / 5) },
  pro:      { canSkip: false, skipWarning: false,  skipLimit: () => 0 },
};

// ─── Session screen ────────────────────────────────────────────────────────────
const SessionScreen = memo(function SessionScreen({
  topic, qIdx, timerSecs, level,
  skipsUsed, onPuzzleNext, onTimeUp, onSkip,
  isDark, onToggleDark, onGoHome, onOpenSettings,
  showAbort, onAbortRequest, onAbortCancel, onAbortConfirm,
  submitted, puzzleResult, onSubmitPuzzle,
  totalAnswered = 0, sessionBreakLimit = 30,
}) {
  const rules      = SKIP_RULES[level] || SKIP_RULES.beginner;
  const maxSkips   = rules.skipLimit(topic.questions.length);
  const skipsLeft  = maxSkips === Infinity ? Infinity : maxSkips - skipsUsed;
  const canSkipNow = rules.canSkip && skipsLeft > 0;
  const current    = topic.questions[qIdx];

  const totalHints = level === "pro" ? 0 : level === "advanced" ? Math.max(1, Math.floor(topic.questions.length / 5)) : Infinity;
  const [showHint,  setShowHint]  = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const canHintNow = totalHints === Infinity ? true : hintsUsed < totalHints;
  const hintsLeft  = totalHints === Infinity ? Infinity : Math.max(0, totalHints - hintsUsed);

  const [answers,   setAnswers]   = useState(() => Array(topic.questions.length).fill(undefined));
  const [soundOn,   setSoundOn]   = useState(true);
  const [showKb,    setShowKb]    = useState(false);
  const [sessionXP, setSessionXP] = useState(0);
  const [streak,    setStreak]    = useState(0);
  const { playCorrect, playWrong } = useSound();

  const handleToggleHint = () => {
    if (!showHint && !canHintNow) return;
    if (!showHint) setHintsUsed(h => h + 1);
    setShowHint(h => !h);
  };

  // Record answer in ProgRow when submitted
  useEffect(() => {
    if (submitted && puzzleResult) {
      setAnswers(prev => {
        const a = [...prev];
        a[qIdx] = puzzleResult.result === "pass" ? "correct" : "incorrect";
        return a;
      });
    }
  }, [submitted]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reset hint between questions
  useEffect(() => { setShowHint(false); }, [qIdx]);

  const { timeLeft } = useQuizTimer(timerSecs, qIdx, submitted, onTimeUp);

  const ACCENT = "#a78bfa";
  const isPass = puzzleResult?.result === "pass";

  return (
    <div className={`app${isDark ? "" : " light"}`}
      style={{ display:"flex", flexDirection:"column", position:"relative" }}>

      <TopBar title={`Puzzle: ${topic.title}`}
        onBack={onAbortRequest} isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText="Solving puzzles on CodeBreeder! #CodeBreeder" />

      <ProgRow total={topic.questions.length} current={qIdx} answers={answers} />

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

      {/* ── Question number + bookmark ── */}
      <div className="q-num-row" style={{ padding:"6px 20px 0" }}>
        <div className="q-num">{qIdx + 1}.</div>
        <button style={{ background:"none", border:"none", cursor:"pointer", padding:2,
          color: isDark ? "#4b5563" : "#c9cdd6", display:"flex", alignItems:"center" }}
          title="Bookmark" aria-label="Bookmark puzzle">
          <Bookmark size={14} />
        </button>
      </div>

      {/* ── Puzzle engine (scrollable) ── */}
      <div style={{ flex:1, overflowY:"auto", padding:"4px 0" }}>
        <PuzzleEngine
          key={`${topic.id}-${qIdx}`}
          question={current}
          isDark={isDark}
          showClose={false}
          onNext={onPuzzleNext}
          onSubmit={(r) => { onSubmitPuzzle(r); if (soundOn) { r.result === "pass" ? playCorrect() : playWrong(); } if (r.result === "pass") { setStreak(s => s + 1); setSessionXP(x => x + 10); } else { setStreak(0); } }}
          showHint={showHint}
          onToggleHint={handleToggleHint}
        />

        {/* ── Inline result feedback (replaces overlay) ── */}
        {submitted && puzzleResult && (
          <div style={{ margin:"10px 16px 4px" }}>
            {/* Filled token answer row */}
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, alignItems:"center", marginBottom:8 }}>
              {(puzzleResult.filled || []).map((slot, i) => (
                <span key={i} style={{
                  padding:"4px 12px", borderRadius:7, fontFamily:"monospace",
                  background: isPass ? "rgba(34,197,94,.15)" : "rgba(239,68,68,.12)",
                  border:`1.5px solid ${isPass ? "#22c55e66" : "#ef444466"}`,
                  color: isPass ? "#22c55e" : "#f87171",
                  fontSize:13, fontWeight:700,
                }}>
                  {slot ? slot.text : "?"}
                </span>
              ))}
            </div>
            {/* Feedback strip */}
            <div style={{
              padding:"11px 13px", borderRadius:10,
              background: isPass ? "rgba(34,197,94,.1)" : "rgba(239,68,68,.1)",
              border:`1px solid ${isPass ? "#22c55e44" : "#ef444444"}`,
              display:"flex", alignItems:"flex-start", gap:10,
            }}>
              {isPass
                ? <CheckCircle size={16} color="#22c55e" style={{ flexShrink:0, marginTop:1 }} />
                : <XCircle    size={16} color="#ef4444" style={{ flexShrink:0, marginTop:1 }} />}
              <div>
                <div style={{ fontSize:13, fontWeight:700, color: isPass ? "#22c55e" : "#ef4444" }}>
                  {isPass ? "Correct!" : "Not quite — correct order:"}
                </div>
                {!isPass && (
                  <div style={{ fontSize:12, color:"#9ba3af", marginTop:3, fontFamily:"monospace" }}>
                    {current.answer.join("  →  ")}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Control row — no blur, action button switches to Next when submitted ── */}
      <ControlRow
        mode={level}
        onStartOver={() => onPuzzleNext(-1)}
        onSkip={onSkip}
        skipsLeft={skipsLeft}
        canSkip={canSkipNow && !submitted}
        onHint={totalHints !== 0 ? handleToggleHint : undefined}
        hintsLeft={hintsLeft}
        hintOpen={showHint}
        isDark={isDark}
        actionLabel={submitted ? "Next Question →" : undefined}
        onAction={submitted ? () => onPuzzleNext(puzzleResult?.score ?? 0) : undefined}
        actionColor={submitted ? ACCENT : undefined}
      />

      {showAbort && (
        <Modal
          icon={<GiExitDoor size={28} color="#e05454" />}
          title="Leave Puzzle?"
          body="Your progress in this topic will not be saved. Are you sure?"
          cancelLabel="Keep Going"
          confirmLabel="Leave"
          confirmClass="modal-abort"
          onCancel={onAbortCancel}
          onConfirm={onAbortConfirm}
        />
      )}
      {showKb && <KbShortcutsPanel onClose={() => setShowKb(false)} isDark={isDark} />}
      <button className="kb-fab" onClick={() => setShowKb(s => !s)}
        title="Keyboard shortcuts" aria-label="Keyboard shortcuts">
        <Keyboard size={13} />
      </button>
    </div>
  );
});

// ─── Result screen ─────────────────────────────────────────────────────────────
function PuzzleResult({ title, scores, total, isDark, onRetry, onBack }) {
  const correct = scores.filter(s => s > 0).length;
  const pct     = Math.round((correct / total) * 100);
  const passed  = pct >= 60;

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center",
      justifyContent:"center", padding:"24px 20px", gap:16, overflowY:"auto" }}>

      <div style={{ display:"flex", justifyContent:"center" }}>
        {passed
          ? <CheckCircle size={52} color="#22c55e" />
          : <FaPuzzlePiece size={48} color="#a78bfa" />}
      </div>
      <div style={{ fontSize:21, fontWeight:800, color:passed?"#22c55e":"#f59e0b" }}>
        {passed ? "Puzzle Solved!" : "Keep Practising"}
      </div>
      <div style={{ fontSize:13, color:isDark?"#9ca3af":"#6b7280" }}>{title}</div>

      {/* Score card */}
      <div style={{ width:"100%", borderRadius:16, padding:"18px 20px",
        border:`1.5px solid ${passed?"rgba(34,197,94,.3)":"rgba(245,158,11,.3)"}`,
        background:isDark?"rgba(255,255,255,.03)":"rgba(0,0,0,.02)",
        display:"flex", flexDirection:"column", gap:12 }}>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:13, fontWeight:600 }}>Score</span>
          <span style={{ fontSize:16, fontWeight:800, color:passed?"#22c55e":"#f59e0b" }}>{pct}%</span>
        </div>
        <div style={{ height:6, borderRadius:99, background:"rgba(255,255,255,.07)", overflow:"hidden" }}>
          <div style={{ height:"100%", borderRadius:99, width:`${pct}%`,
            background:passed?"#22c55e":"#f59e0b", transition:"width .6s" }}/>
        </div>
        <div style={{ display:"flex", justifyContent:"space-around", fontSize:12.5, color:"#6b7280" }}>
          <span>✓ {correct} solved</span>
          <span>✗ {total - correct} missed</span>
          <span>of {total} puzzles</span>
        </div>

        {/* Per-question dots */}
        <div style={{ display:"flex", gap:6, flexWrap:"wrap", justifyContent:"center", marginTop:2 }}>
          {scores.map((s, i) => (
            <div key={i} style={{
              width:22, height:22, borderRadius:99,
              background: s > 0 ? "rgba(34,197,94,.2)" : "rgba(239,68,68,.2)",
              border:`1.5px solid ${s > 0 ? "#22c55e" : "#ef4444"}`,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:10, fontWeight:700, color:s > 0 ? "#22c55e" : "#ef4444",
            }}>
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display:"flex", gap:10, width:"100%", marginTop:4 }}>
        <button onClick={onRetry} style={{
          flex:1, padding:"12px 0", borderRadius:12, fontFamily:"inherit",
          fontWeight:700, fontSize:13.5, background:"#a78bfa", color:"#fff",
          border:"none", cursor:"pointer", display:"flex",
          alignItems:"center", justifyContent:"center", gap:6,
        }}>
          <RotateCcw size={13}/> Retry
        </button>
        <button onClick={onBack} style={{
          flex:1, padding:"12px 0", borderRadius:12, fontFamily:"inherit",
          fontWeight:700, fontSize:13.5, background:"transparent",
          color:isDark?"#e2e4e9":"#181a22",
          border:`1.5px solid ${isDark?"rgba(255,255,255,.12)":"rgba(0,0,0,.12)"}`,
          cursor:"pointer",
        }}>
          Topics
        </button>
      </div>
    </div>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────
export default function PuzzleView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings, onGoFlashcards, onGoStudyGuide, onGoRobotBattle }) {
  const [screen,      setScreen]      = useState("browse");
  const [activeStack, setActiveStack] = useState("Python");
  const [activeLevel, setActiveLevel] = useState("beginner");
  const [activeTopic, setActiveTopic] = useState(null);
  const [qIdx,        setQIdx]        = useState(0);
  const [scores,      setScores]      = useState([]);
  const [timerSecs,   setTimerSecs]   = useState(0);
  const [submitted,   setSubmitted]   = useState(false);
  const [skipsUsed,   setSkipsUsed]   = useState(0);
  const [showAbort,   setShowAbort]   = useState(false);
  const [showSkipWarn, setShowSkipWarn] = useState(false);
  const [puzzleResult,  setPuzzleResult]  = useState(null);

  const ready      = useMountDelay();
  const stackColor = STACK_META[activeStack]?.color || "#a78bfa";
  const topics     = getPuzzleTopics(activeStack, activeLevel);
  const hasTopics  = PUZZLE_STACKS.includes(activeStack);

  const getRecord = (topic) => getTopicRecord(topic.id + ":puzzle");

  // ── Session start / retry ───────────────────────────────────────────────────
  const startSession = (topic) => {
    setActiveTopic(topic);
    setScreen("settings");
  };

  const beginSession = () => {
    setQIdx(0);
    setScores([]);
    setSkipsUsed(0);
    setSubmitted(false);
    setScreen("session");
  };

  const handleRetry = () => {
    setQIdx(0);
    setScores([]);
    setSkipsUsed(0);
    setSubmitted(false);
    setScreen("session");
  };

  // ── Advance to next question (score = 0 for skipped/timed-out) ─────────────
  const handlePuzzleNext = useCallback((score) => {
    setSubmitted(false);
    setPuzzleResult(null);
    const newScores = [...scores, score];
    setScores(newScores);
    if (qIdx + 1 >= activeTopic.questions.length) {
      const correct = newScores.filter(s => s > 0).length;
      updateTopicRecord(activeTopic.id + ":puzzle", {
        score: correct,
        total: activeTopic.questions.length,
        xpEarned: correct * 10,
        mode: "puzzle",
      });
      setScreen("result");
    } else {
      setQIdx(i => i + 1);
    }
  }, [scores, qIdx, activeTopic]);

  // ── Skip ────────────────────────────────────────────────────────────────────
  const handleSkip = useCallback(() => {
    const rules = SKIP_RULES[activeLevel] || SKIP_RULES.beginner;
    if (!rules.canSkip) return;
    if (rules.skipWarning) { setShowSkipWarn(true); return; }
    doSkip();
  }, [activeLevel, scores, qIdx]);

  const doSkip = useCallback(() => {
    setShowSkipWarn(false);
    setSkipsUsed(s => s + 1);
    handlePuzzleNext(0);
  }, [handlePuzzleNext]);

  // ── Timer up ────────────────────────────────────────────────────────────────
  const handleTimeUp = useCallback(() => {
    handlePuzzleNext(0);
  }, [handlePuzzleNext]);

  // ── Abort ───────────────────────────────────────────────────────────────────
  const handleAbortConfirm = () => {
    setShowAbort(false);
    setScreen("browse");
  };

  // ── Settings ─────────────────────────────────────────────────────────────────
  if (screen === "settings" && activeTopic) {
    const col = STACK_META[activeStack]?.color || "#a855f7";
    return (
      <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title={activeTopic.title} onBack={() => setScreen("browse")}
          isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="About to tackle a puzzle on CodeBreeder! #CodeBreeder" />
        <SessionSetupScreen
          type="puzzle" topic={{ ...activeTopic, topic: activeTopic.title, questions: activeTopic.questions }}
          isDark={isDark} stackColor={col}
          onStart={beginSession} onBack={() => setScreen("browse")}
          onGoRobotBattle={onGoRobotBattle}
        />
      </div>
    );
  }

  // ── Browse ──────────────────────────────────────────────────────────────────
  if (screen === "browse") {
    const done    = topics.filter(t => getRecord(t).attempts > 0).length;
    const pctDone = topics.length ? Math.round((done / topics.length) * 100) : 0;

    return (
      <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title="Puzzle" onBack={onBack} isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="Solving puzzles on CodeBreeder! #CodeBreeder"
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
          {STACK_ORDER.map(s => {
            const active = s === activeStack;
            const col    = STACK_META[s]?.color || "#a78bfa";
            return (
              <button key={s} onClick={() => setActiveStack(s)} title={s} aria-label={s} style={{
                display:"flex", alignItems:"center", justifyContent:"center",
                width:38, height:38, borderRadius:10, flexShrink:0,
                border:`1.5px solid ${active ? col : (isDark?"rgba(255,255,255,.1)":"rgba(0,0,0,.12)")}`,
                background:active ? `${col}22` : "transparent", cursor:"pointer",
                boxShadow:active ? `0 0 0 1px ${col}44` : "none", transition:"all .18s",
              }}>
                <StackIcon stack={s} size={20}/>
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
                background:active ? bg : "transparent", cursor:"pointer",
                borderBottom:`2.5px solid ${active ? color : "transparent"}`,
                color:active ? color : (isDark?"#6b7280":"#9ba3af"),
                fontSize:12.5, fontWeight:active ? 700 : 500, transition:"all .15s",
                display:"flex", alignItems:"center", justifyContent:"center", gap:5,
              }}>
                <span style={{ color:active ? color : (isDark?"#4b5563":"#c9cdd6") }}>{icon}</span>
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
          <div style={{ flex:1, height:4, borderRadius:2,
            background:isDark?"rgba(255,255,255,.06)":"rgba(0,0,0,.07)", overflow:"hidden" }}>
            <div style={{ width:`${pctDone}%`, height:"100%", borderRadius:2, background:stackColor, transition:"width .4s" }}/>
          </div>
          <span style={{ fontSize:11, fontWeight:700, color:stackColor, minWidth:48, textAlign:"right" }}>
            {pctDone}% done
          </span>
        </div>
        )}



        {/* Topic cards */}
        <div style={{ flex:1, overflowY:"auto", padding:"8px 16px 12px", minHeight:0 }}>
          {!ready ? (<SkeletonList count={5} />) : !hasTopics || topics.length === 0 ? (
            <div style={{ textAlign:"center", marginTop:24, padding:"24px 20px", borderRadius:14,
              border:`1.5px dashed ${isDark?"rgba(167,139,250,.25)":"rgba(167,139,250,.35)"}`,
              background:isDark?"rgba(167,139,250,.05)":"rgba(167,139,250,.04)" }}>
              <div style={{ display:"flex", justifyContent:"center", marginBottom:10 }}>
                <FaPuzzlePiece size={28} color="#a78bfa" />
              </div>
              <div style={{ fontSize:13, fontWeight:700, color:isDark?"#a78bfa":"#7c3aed", marginBottom:4 }}>
                Coming Soon
              </div>
              <div style={{ fontSize:12, color:"#6b7280", lineHeight:1.5 }}>
                Puzzles for this stack and level are in development.
              </div>
            </div>
          ) : topics.map((topic) => {
            const rec       = getRecord(topic);
            const attempted = rec.attempts > 0;
            const bestPct   = rec.bestPct || 0;
            const barColor  = bestPct >= 60 ? "#22c55e" : bestPct > 0 ? "#f59e0b" : stackColor;

            return (
              <button key={topic.id} onClick={() => startSession(topic)} style={{
                display:"flex", alignItems:"center", width:"100%",
                padding:"14px 16px", marginBottom:8, borderRadius:14, textAlign:"left",
                border:`1.5px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}`,
                background:isDark?"rgba(255,255,255,.02)":"#fafafa",
                cursor:"pointer", gap:14, transition:"all .15s", fontFamily:"inherit",
              }}>
                <div style={{
                  width:32, height:32, borderRadius:10, flexShrink:0,
                  background:`${stackColor}18`, border:`1px solid ${stackColor}33`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:12, fontWeight:800, color:stackColor,
                }}>
                  {topic.lessonNumber}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:14, fontWeight:700,
                    color:isDark?"#e2e4e9":"#181a22", marginBottom:4 }}>
                    {topic.title}
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <div style={{ flex:1, height:3, borderRadius:2,
                      background:isDark?"rgba(255,255,255,.06)":"rgba(0,0,0,.07)", overflow:"hidden" }}>
                      <div style={{ width:`${bestPct}%`, height:"100%", borderRadius:2,
                        background:barColor, transition:"width .4s" }}/>
                    </div>
                    <span style={{ fontSize:11, fontWeight:700,
                      color:attempted ? barColor : (isDark?"#374151":"#d1d5db"),
                      minWidth:30, textAlign:"right" }}>
                      {attempted ? `${bestPct}%` : "–"}
                    </span>
                  </div>
                  <div style={{ fontSize:11, color:"#6b7280", marginTop:3 }}>
                    {topic.questions.length} puzzles
                  </div>
                </div>
                <ChevronRight size={14} color={stackColor} style={{ flexShrink:0 }} />
              </button>
            );
          })}
        </div>

        {/* ── Action footer ── */}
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

  // ── Session ─────────────────────────────────────────────────────────────────
  if (screen === "session" && activeTopic) {
    return (
      <>
        <SessionScreen
          topic={activeTopic}
          qIdx={qIdx}
          timerSecs={timerSecs}
          level={activeLevel}
          skipsUsed={skipsUsed}
          onPuzzleNext={handlePuzzleNext}
          onTimeUp={handleTimeUp}
          onSkip={handleSkip}
          onSubmitPuzzle={(r) => { setSubmitted(true); setPuzzleResult(r); }}
          submitted={submitted}
          puzzleResult={puzzleResult}
          isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          showAbort={showAbort}
          onAbortRequest={() => setShowAbort(true)}
          onAbortCancel={() => setShowAbort(false)}
          onAbortConfirm={handleAbortConfirm}
        />
        {/* Skip warning modal — advanced level */}
        {showSkipWarn && (() => {
          const rules    = SKIP_RULES[activeLevel];
          const maxSkips = rules.skipLimit(activeTopic.questions.length);
          const left     = maxSkips - skipsUsed;
          return (
            <Modal
              icon={<GiExitDoor size={28} color="#f59e0b" />}
              title="Skip this puzzle?"
              body={`In <strong>Advanced</strong> level, skipped puzzles count as <strong>wrong</strong>. Skips remaining: <strong>${left}</strong>.`}
              cancelLabel="Keep Trying"
              confirmLabel="Skip anyway"
              confirmClass="modal-abort"
              onCancel={() => setShowSkipWarn(false)}
              onConfirm={doSkip}
            />
          );
        })()}
      </>
    );
  }

  // ── Result ───────────────────────────────────────────────────────────────────
  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
      <TopBar title="Puzzle Results"
        onBack={() => setScreen("browse")} isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText="I solved puzzles on CodeBreeder! #CodeBreeder" />
      <PuzzleResult
        title={activeTopic?.title}
        scores={scores}
        total={activeTopic?.questions.length || 5}
        isDark={isDark}
        onRetry={handleRetry}
        onBack={() => setScreen("browse")}
      />
    </div>
  );
}
