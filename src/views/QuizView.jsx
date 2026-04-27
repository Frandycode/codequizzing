/**
 * QuizView.jsx — Active quiz screen.
 *
 * Changes vs previous:
 * - Back button → 3-option modal (Cancel / Abort to menu / Start Over)
 * - Mid-quiz mode change PRESERVES progress; recalculates XP forward
 * - Advanced skip limit with gray-out; timer pauses while skip modal is open
 * - ContinueModal replaces simple end-choice modal
 * - Sound feedback, bookmarks, keyboard shortcuts all retained
 */
import { useState, useCallback } from "react";
import {
  Flame, Zap, RefreshCw, Keyboard,
  Check, Bookmark, BookmarkCheck, Volume2, VolumeX,
} from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import { FaRegLightbulb } from "react-icons/fa6";
import { LuCoffee } from "react-icons/lu";
import { GiExitDoor } from "react-icons/gi";
import TopBar          from "../components/TopBar";
import ProgRow         from "../components/ProgRow";
import TimerArc        from "../components/TimerArc";
import Modal           from "../components/Modal";
import KbShortcutsPanel from "../components/KbShortcutsPanel";
import ContinueModal   from "../components/ContinueModal";
import ControlRow      from "../components/ControlRow";
import { MODES, LABELS, XP_PER_CORRECT, XP_STREAK_BONUS } from "../data/shared/constants";
import { shuffleAvoidPos } from "../utils/shuffle";
import { useQuizTimer }    from "../hooks/useQuizTimer";
import { useKeyboardShortcuts } from "../hooks/useKeyboardShortcuts";
import { useSound }        from "../hooks/useSound";
import { toggleBookmark, loadBookmarks } from "../utils/storage";

export default function QuizView({
  lesson, questions, mode: initialMode, timerSecs,
  isDark, onToggleDark, onStartOver, onFinish, onContinue, onAbort, onGoHome, onOpenSettings,
  onSwitchDifficulty,
  totalAnswered = 0, sessionBreakLimit = 30,
}) {
  // ── Dynamic mode (can change mid-quiz without restart) ─────────────
  const [currentModeName, setCurrentModeName] = useState(initialMode);
  const mode       = MODES[currentModeName];
  const totalHints = mode.hintsFor(questions.length);
  const maxSkips   = mode.skipLimit(questions.length);

  const [answers,        setAnswers]        = useState(() => Array(questions.length).fill(undefined));
  const [idx,            setIdx]            = useState(0);
  const [selected,       setSelected]       = useState(null);
  const [showHint,       setShowHint]       = useState(false);
  const [hintsUsed,      setHintsUsed]      = useState(0);
  const [lastCorrectPos, setLastCorrectPos] = useState(-1);
  const [opts,           setOpts]           = useState(() => shuffleAvoidPos(questions[0].answerOptions, -1));
  const [skippedIdxs,    setSkippedIdxs]    = useState([]);
  const [skipsUsed,      setSkipsUsed]      = useState(0);
  const [modal,          setModal]          = useState(null);
  // "back-warn" | "skip-warn" | "start-over" | "mode-change" | "continue"
  const [streak,         setStreak]         = useState(0);
  const [sessionXP,      setSessionXP]      = useState(0);
  const [streakPop,      setStreakPop]       = useState(false);
  const [showKb,         setShowKb]         = useState(false);
  const [kbFocus,        setKbFocus]        = useState(null);
  const [soundOn,        setSoundOn]        = useState(true);
  const [bookmarks,      setBookmarks]      = useState(() => loadBookmarks());
  const [pendingMode,    setPendingMode]    = useState(null);
  const [pendingFinishXP,setPendingFinishXP]= useState(0);
  const [multiSelected,  setMultiSelected]  = useState([]);  // for multiCorrect questions

  const { playCorrect, playWrong } = useSound();

  // Timer is paused when answered OR any modal is open
  const timerPaused = !!selected || !!modal;

  // ── Navigation ─────────────────────────────────────────────────────
  const advanceAfterAnswer = useCallback((newAnswers, curIdx, correctPos, bonusXP = 0) => {
    for (let i = curIdx + 1; i < questions.length; i++) {
      if (newAnswers[i] === undefined) { loadQ(i, correctPos); return; }
    }
    for (let i = 0; i < curIdx; i++) {
      if (newAnswers[i] === undefined) { loadQ(i, correctPos); return; }
    }
    // All done — open continue modal
    setPendingFinishXP(sessionXP + bonusXP);
    setModal("continue");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, sessionXP]);

  const loadQ = useCallback((nextIdx, prevCorrectPos) => {
    setOpts(shuffleAvoidPos(questions[nextIdx].answerOptions, prevCorrectPos));
    setSelected(null);
    setShowHint(false);
    setKbFocus(null);
    setMultiSelected([]);
    setIdx(nextIdx);
  }, [questions]);

  // ── Timer ──────────────────────────────────────────────────────────
  const handleTimeUp = useCallback(() => {
    if (selected) return;
    if (currentModeName === "beginner") { doSkip(true); }
    else {
      const newAnswers = [...answers];
      newAnswers[idx] = "incorrect";
      setAnswers(newAnswers);
      setSelected("TIMEOUT");
      setStreak(0);
      if (soundOn) playWrong();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, answers, selected, currentModeName, soundOn]);

  const { timeLeft } = useQuizTimer(timerSecs, idx, timerPaused, handleTimeUp);

  // ── Answer ─────────────────────────────────────────────────────────
  const handleAnswer = useCallback((opt) => {
    if (selected) return;
    const correctPos = opts.findIndex((o) => o.isCorrect);
    setLastCorrectPos(correctPos);
    setSelected(opt);
    setSkippedIdxs((prev) => prev.filter((i) => i !== idx));

    const newAnswers  = [...answers];
    newAnswers[idx]   = opt.isCorrect ? "correct" : "incorrect";
    setAnswers(newAnswers);

    let xpGained = 0;
    if (opt.isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak >= 3) { setStreakPop(true); setTimeout(() => setStreakPop(false), 500); }
      const base = XP_PER_CORRECT * mode.xpMultiplier;
      xpGained = newStreak >= 3 ? (base + XP_STREAK_BONUS) : base;
      xpGained = Math.round(xpGained);
      setSessionXP((s) => s + xpGained);
      if (soundOn) playCorrect();
    } else {
      setStreak(0);
      if (soundOn) playWrong();
    }
    setKbFocus(null);
  }, [selected, opts, answers, idx, streak, mode, soundOn, playCorrect, playWrong]);

  // ── Multi-correct submit ───────────────────────────────────────────
  const handleSubmitMulti = useCallback(() => {
    if (selected) return;
    const correctIndices = opts.map((o, i) => o.isCorrect ? i : null).filter(i => i !== null);
    const allCorrect =
      correctIndices.length === multiSelected.length &&
      correctIndices.every(i => multiSelected.includes(i));
    const correctPos = correctIndices[0] ?? 0;
    setLastCorrectPos(correctPos);
    setSelected(allCorrect ? opts[correctPos] : opts.find((o, i) => !o.isCorrect && multiSelected.includes(i)) || opts[0]);
    setSkippedIdxs((prev) => prev.filter((i) => i !== idx));
    const newAnswers = [...answers];
    newAnswers[idx] = allCorrect ? "correct" : "incorrect";
    setAnswers(newAnswers);
    let xpGained = 0;
    if (allCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak >= 3) { setStreakPop(true); setTimeout(() => setStreakPop(false), 500); }
      const base = XP_PER_CORRECT * mode.xpMultiplier;
      xpGained = newStreak >= 3 ? (base + XP_STREAK_BONUS) : base;
      xpGained = Math.round(xpGained);
      setSessionXP((s) => s + xpGained);
      if (soundOn) playCorrect();
    } else {
      setStreak(0);
      if (soundOn) playWrong();
    }
    setKbFocus(null);
  }, [selected, opts, multiSelected, answers, idx, streak, mode, soundOn, playCorrect, playWrong]);

  // ── Skip ──────────────────────────────────────────────────────────
  const skipsLeft    = maxSkips === Infinity ? Infinity : maxSkips - skipsUsed;
  const canSkipNow   = mode.canSkip && skipsLeft > 0;

  const handleSkip = useCallback(() => {
    if (!canSkipNow) return;
    if (mode.skipWarning) { setModal("skip-warn"); return; }
    doSkip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, canSkipNow]);

  const doSkip = useCallback((fromTimer = false) => {
    setModal(null);
    if (!skippedIdxs.includes(idx)) {
      setSkippedIdxs((prev) => [...prev, idx]);
      setSkipsUsed((s) => s + 1);
    }
    for (let i = idx + 1; i < questions.length; i++) {
      if (answers[i] === undefined) { loadQ(i, lastCorrectPos); return; }
    }
    for (let i = 0; i < idx; i++) {
      if (answers[i] === undefined) { loadQ(i, lastCorrectPos); return; }
    }
    const newAnswers = [...answers];
    [...skippedIdxs, idx].forEach((si) => {
      if (newAnswers[si] === undefined) newAnswers[si] = "incorrect";
    });
    setPendingFinishXP(sessionXP);
    setModal("continue");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, answers, skippedIdxs, lastCorrectPos, questions, sessionXP]);

  const handleNext = useCallback(() => {
    advanceAfterAnswer([...answers], idx, lastCorrectPos, 0);
  }, [answers, idx, lastCorrectPos, advanceAfterAnswer]);

  // ── Hint ──────────────────────────────────────────────────────────
  const toggleHint = useCallback(() => {
    if (!showHint && totalHints !== Infinity && hintsUsed >= totalHints) return;
    if (!showHint) setHintsUsed((h) => h + 1);
    setShowHint((h) => !h);
  }, [showHint, totalHints, hintsUsed]);

  // ── Bookmark ──────────────────────────────────────────────────────
  const handleBookmark = useCallback(() => {
    const qid = questions[idx]?.id;
    if (!qid) return;
    setBookmarks(toggleBookmark(qid));
  }, [questions, idx]);

  // ── Mid-quiz mode change (no restart) ─────────────────────────────
  const handleModeClick = useCallback((newMode) => {
    if (newMode === currentModeName) return;
    setPendingMode(newMode);
    setModal("mode-change");
  }, [currentModeName]);

  const confirmModeChange = useCallback(() => {
    setModal(null);
    setPendingMode(null);
    // Reload questions for new difficulty via parent
    if (onSwitchDifficulty) {
      onSwitchDifficulty(pendingMode);
    } else {
      // Fallback: just change the mode label
      const newMode = MODES[pendingMode];
      const alreadyCorrect = answers.filter((a) => a === "correct").length;
      setSessionXP(Math.round(alreadyCorrect * XP_PER_CORRECT * newMode.xpMultiplier));
      setSkipsUsed(0); setHintsUsed(0);
      setCurrentModeName(pendingMode);
    }
  }, [pendingMode, answers, onSwitchDifficulty]);

  // ── Keyboard ──────────────────────────────────────────────────────
  useKeyboardShortcuts({
    blocked:      !!modal,
    answered:     !!selected,
    kbFocus,
    setKbFocus,
    onConfirm:    (i) => handleAnswer(opts[i]),
    onNext:       handleNext,
    onToggleHint: toggleHint,
    onSkip:       handleSkip,
    canSkip:      canSkipNow && !selected,
  });

  // ── Derived ────────────────────────────────────────────────────────
  const q            = questions[idx];
  const timedOut     = selected === "TIMEOUT";
  const hintAllowed  = totalHints === Infinity || hintsUsed < totalHints;
  const hintLabel    = totalHints === Infinity
    ? (showHint ? "Hide hint" : "Show hint")
    : showHint ? "Hide hint" : `Show hint (${Math.max(0, totalHints - hintsUsed)} left)`;
  const unanswered   = questions.map((_, i) => i).filter((i) => answers[i] === undefined);
  const isBookmarkedQ = bookmarks.has(q?.id);
  const answeredCount = answers.filter((a) => a !== undefined).length;

  return (
    <div
      className={`app${isDark ? "" : " light"}`}
      style={{ display: "flex", flexDirection: "column" }}
      role="main"
    >
      {/* ── Modals ── */}
      {modal === "back-warn" && (
        <Modal
          icon={<GiExitDoor size={28} color="#e05454" />}
          title="Leave quiz?"
          body="Choose what you'd like to do."
          actions={[
            { label: "Cancel",         cls: "modal-cancel",  onClick: () => setModal(null) },
            { label: "Abort to menu",  cls: "modal-abort",   onClick: onAbort },
            { label: "Start Over",     cls: "modal-confirm", onClick: onStartOver },
          ]}
          onCancel={() => setModal(null)}
        />
      )}
      {modal === "skip-warn" && (
        <Modal
          icon={<FaBolt size={22} color="#f59e0b" />}
          title="Skip this question?"
          body={`In <strong>Advanced</strong> mode, skipped questions are marked as <strong>wrong</strong>. Skips remaining: <strong>${skipsLeft}</strong>.`}
          confirmLabel="Skip anyway"
          confirmClass="blue"
          onConfirm={() => doSkip()}
          onCancel={() => setModal(null)}
        />
      )}
      {modal === "start-over" && (
        <Modal
          icon={<RefreshCw size={24} color="#ef4444" />}
          title="Start over?"
          body="Your current progress will be <strong>permanently erased</strong> and a new set of questions loaded."
          confirmLabel="Yes, start over"
          onConfirm={onStartOver}
          onCancel={() => setModal(null)}
        />
      )}
      {modal === "mode-change" && pendingMode && (
        <Modal
          icon={<FaBolt size={22} color="#f59e0b" />}
          title="Switch difficulty?"
          body={`Switching to <strong>${MODES[pendingMode]?.label}</strong> mid-quiz will preserve your answers. XP will be recalculated at the new rate. Hint and skip counts reset.`}
          confirmLabel="Switch mode"
          confirmClass="blue"
          onConfirm={confirmModeChange}
          onCancel={() => { setModal(null); setPendingMode(null); }}
        />
      )}
      {modal === "continue" && (
        <ContinueModal
          currentMode={currentModeName}
          answeredCount={answeredCount}
          onFinish={() => { setModal(null); onFinish(answers, pendingFinishXP); }}
          onContinue={(opts) => { setModal(null); onContinue(pendingFinishXP, opts); }}
        />
      )}

      <TopBar
        title={`Quiz: ${lesson.topic}`}
        onBack={() => setModal("back-warn")}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        isDark={isDark}
        onToggleDark={onToggleDark}
        shareText={`I'm quizzing on ${lesson.topic} — ${currentModeName} mode! #CodeBreeder`}
        mode={currentModeName}
        onModeClick={handleModeClick}
      />

      <ProgRow total={questions.length} current={idx} answers={answers} skippedIdxs={skippedIdxs} />

      {/* ── Strip ── */}
      <div className="quiz-strip">
        <span
          className={`streak-pill${streak === 0 ? " dim" : ""}${streakPop ? " pop" : ""}`}
          aria-live="polite" aria-label={`Streak: ${streak}`}
        >
          <Flame size={12} /> {streak}
        </span>
        {streak >= 3 && (
          <span style={{ fontSize: 11, color: "#fb923c", fontWeight: 700 }}>+{XP_STREAK_BONUS} bonus!</span>
        )}
        <span className="xp-session" aria-live="polite" aria-label={`XP: ${sessionXP}`}>
          <Zap size={12} /> {sessionXP} XP
        </span>
        {totalAnswered > 0 && (
          <span style={{ fontSize:10, color: totalAnswered >= sessionBreakLimit ? "#f87171" : "#6b7280",
            display:"flex", alignItems:"center", gap:3 }}>
            <LuCoffee size={12} style={{marginRight:3}}/>{totalAnswered}/{sessionBreakLimit}
          </span>
        )}
        <button
          className="sound-btn"
          onClick={() => setSoundOn((s) => !s)}
          title={soundOn ? "Mute sounds" : "Enable sounds"}
          aria-label={soundOn ? "Mute sounds" : "Enable sounds"}
        >
          {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
        </button>
        <TimerArc secondsLeft={timeLeft} totalSeconds={timerSecs} />
      </div>

      {/* ── Question ── */}
      <div className="q-area" role="region" aria-label="Question area">
        <div className="q-num-row">
          <div className="q-num">{idx + 1}.</div>
          <button
            className={`bookmark-btn${isBookmarkedQ ? " active" : ""}`}
            onClick={handleBookmark}
            title={isBookmarkedQ ? "Remove bookmark" : "Bookmark question"}
            aria-label={isBookmarkedQ ? "Remove bookmark" : "Bookmark question"}
          >
            {isBookmarkedQ ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          </button>
        </div>

        <div className="q-text">{q.question}</div>

        {timedOut && (
          <div className="timeout-notice">
            ⏱ Time's up! The correct answer is highlighted below.
          </div>
        )}


        {q.multiCorrect && !selected && (
          <div style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", letterSpacing: ".05em", textTransform: "uppercase", marginBottom: 8 }}>
            Select all that apply
          </div>
        )}

        <div className="options" role="group" aria-label="Answer options">
          {opts.map((opt, i) => {
            let cls = "opt";
            if (q.multiCorrect) {
              if (selected) {
                if (opt.isCorrect)                             cls += " correct";
                else if (multiSelected.includes(i) && !opt.isCorrect) cls += " wrong";
                else                                           cls += " dim";
              } else if (multiSelected.includes(i)) {
                cls += " kb-focus";
              }
            } else {
              if (selected) {
                if (opt.isCorrect)                     cls += " correct";
                else if (!timedOut && opt === selected) cls += " wrong";
                else                                   cls += " dim";
              } else if (kbFocus === i) {
                cls += " kb-focus";
              }
            }
            return (
              <button
                key={i} className={cls}
                onClick={() => {
                  if (q.multiCorrect && !selected) {
                    setMultiSelected(prev =>
                      prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]
                    );
                  } else if (!q.multiCorrect) {
                    handleAnswer(opt);
                  }
                }}
                disabled={!!selected}
                aria-pressed={q.multiCorrect ? multiSelected.includes(i) : (selected ? opt === selected : undefined)}
              >
                <div className="opt-letter">{q.multiCorrect ? (multiSelected.includes(i) && !selected ? "✓" : LABELS[i]) : LABELS[i]}</div>
                <div className="opt-body">
                  {opt.isCorrect && selected && (
                    <div className="correct-tag">
                      <Check size={10} /> Right answer
                      {q.multiCorrect && !multiSelected.includes(i) && !timedOut && <span className="note"> (you missed this)</span>}
                      {!q.multiCorrect && opt !== selected && !timedOut && <span className="note"> (you missed this)</span>}
                      {timedOut && <span className="note"> (time expired)</span>}
                    </div>
                  )}
                  <div className="opt-text">{opt.text}</div>
                  {selected && (opt.isCorrect || (q.multiCorrect ? multiSelected.includes(i) : opt === selected)) && (
                    <div className="opt-rationale">{opt.rationale}</div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Multi-correct submit button */}
        {q.multiCorrect && !selected && (
          <button
            onClick={handleSubmitMulti}
            disabled={multiSelected.length === 0}
            style={{
              marginTop: 10, width: "100%", padding: "11px 0",
              borderRadius: 10, border: "none",
              background: multiSelected.length > 0 ? "#4a7cf7" : "rgba(255,255,255,.06)",
              color: multiSelected.length > 0 ? "#fff" : "#4b5563",
              fontFamily: "inherit", fontSize: 13.5, fontWeight: 700,
              cursor: multiSelected.length > 0 ? "pointer" : "not-allowed",
              transition: "background .15s",
            }}>
            Submit Answers ({multiSelected.length} selected)
          </button>
        )}

        {/* ── Inline hint card ── */}
        {showHint && q.hint && (
          <div style={{
            marginTop: 14, padding: "13px 15px", borderRadius: 12,
            background: isDark ? "rgba(251,191,36,.08)" : "rgba(251,191,36,.06)",
            border: "1px solid rgba(251,191,36,.3)",
            animation: "stSheetUp .2s ease",
          }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".07em",
              textTransform: "uppercase", color: "#fbbf24", marginBottom: 6 }}>Hint</div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6,
              color: isDark ? "#d1d5db" : "#374151" }}>{q.hint}</p>
          </div>
        )}

      </div>

      {/* ── Control row + Next button ── */}
      <ControlRow
        mode={currentModeName}
        onStartOver={() => setModal("start-over")}
        onSkip={handleSkip}
        skipsLeft={skipsLeft}
        canSkip={canSkipNow && !selected && unanswered.length > 1}
        onHint={mode.hintsFor(questions.length) > 0 ? toggleHint : undefined}
        hintsLeft={totalHints === Infinity ? Infinity : Math.max(0, totalHints - hintsUsed)}
        hintOpen={showHint}
        isDark={isDark}
        actionLabel={unanswered.filter((i) => i !== idx).length === 0 ? "Finish ✓" : "Next →"}
        onAction={handleNext}
        actionDisabled={!selected}
      />

      {showKb && <KbShortcutsPanel onClose={() => setShowKb(false)} isDark={isDark} />}
      <button
        className="kb-fab"
        onClick={() => setShowKb((s) => !s)}
        title="Keyboard shortcuts"
        aria-label="Keyboard shortcuts"
      >
        <Keyboard size={13} />
      </button>
    </div>
  );
}
