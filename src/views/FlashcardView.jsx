/**
 * FlashcardView.jsx — Core flashcard experience.
 * Modes: free (flip only) | drill (Got it / Still learning) | blitz (60s timer)
 * Features: 3D flip, swipe gestures, keyboard nav, stack depth visual, fly-off animation
 */
import { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft, ChevronRight, ThumbsUp, RefreshCw,
  Eye, EyeOff, Lightbulb, X, Clock,
} from "lucide-react";
import TopBar from "../components/TopBar";
import { markCard } from "../utils/flashcards";
import { shuffle } from "../utils/shuffle";

const BLITZ_SECONDS = 60;

export default function FlashcardView({
  cards: initialCards,
  mode,          // "free" | "drill" | "blitz"
  isDark,
  onToggleDark,
  onBack, onGoHome, onOpenSettings,
  onFinish,      // ({ mastered, remaining, total, timeLeft? }) => void
}) {
  // ── Session state ─────────────────────────────────────────────────
  const [deck,       setDeck]       = useState(initialCards);
  const [idx,        setIdx]        = useState(0);
  const [flipped,    setFlipped]    = useState(false);
  const [showHint,   setShowHint]   = useState(false);
  const [masteredIds,setMasteredIds]= useState(new Set());
  const [doneIds,    setDoneIds]    = useState(new Set()); // all seen in blitz
  const [flyDir,     setFlyDir]     = useState(null);  // "right" | "left" | null
  const [blitzLeft,  setBlitzLeft]  = useState(BLITZ_SECONDS);
  const [blitzDone,  setBlitzDone]  = useState(false);
  const timerRef = useRef(null);
  const touchRef = useRef({ x: 0, y: 0 });

  const card = deck[idx];
  const total = initialCards.length;
  const masteredCount = masteredIds.size;
  const remaining = deck.length - idx;
  const isLast = idx >= deck.length - 1;

  // ── Blitz timer ───────────────────────────────────────────────────
  useEffect(() => {
    if (mode !== "blitz") return;
    timerRef.current = setInterval(() => {
      setBlitzLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setBlitzDone(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [mode]);

  useEffect(() => {
    if (blitzDone) {
      setTimeout(() => onFinish({
        mastered: masteredCount, remaining: deck.length - idx - 1,
        total, timeLeft: 0, mode,
      }), 300);
    }
  }, [blitzDone]);

  // ── Actions ───────────────────────────────────────────────────────
  const advance = useCallback((dir, gotIt = null) => {
    setFlyDir(dir);

    // Persist mastery
    if (gotIt !== null && card) {
      const rec = markCard(card.id, gotIt);
      if (gotIt) setMasteredIds((prev) => new Set([...prev, card.id]));
    }

    // In blitz, track seen
    if (mode === "blitz" && card) {
      setDoneIds((prev) => new Set([...prev, card.id]));
    }

    setTimeout(() => {
      setFlyDir(null);
      setFlipped(false);
      setShowHint(false);

      if (isLast) {
        // In drill mode — cycle missed cards back
        if (mode === "drill") {
          const missed = deck.filter((c, i) => i > idx || (i <= idx && !masteredIds.has(c.id)));
          // Bring back un-mastered cards
          const unmastered = deck.filter((c) => !masteredIds.has(c.id) && c.id !== card?.id);
          if (unmastered.length === 0 || (gotIt && deck.filter((c) => !masteredIds.has(c.id)).length <= 1)) {
            onFinish({ mastered: masteredIds.size + (gotIt ? 1 : 0), remaining: 0, total, mode });
            return;
          }
          setDeck(shuffle(unmastered));
          setIdx(0);
        } else {
          onFinish({
            mastered: masteredIds.size + (gotIt ? 1 : 0),
            remaining: 0, total, mode,
            timeLeft: blitzLeft,
          });
        }
      } else {
        setIdx((i) => i + 1);
      }
    }, 320);
  }, [card, idx, isLast, deck, masteredIds, mode, blitzLeft, onFinish, total]);

  const handleGotIt       = () => advance("right", true);
  const handleStillLearning = () => advance("left", false);
  const handleNext        = () => advance("right");
  const handlePrev        = () => {
    if (idx === 0) return;
    setIdx((i) => i - 1);
    setFlipped(false);
    setShowHint(false);
  };

  const handleFlip = () => {
    setFlipped((f) => !f);
    setShowHint(false);
  };

  // ── Keyboard ──────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); handleFlip(); }
      if (e.key === "ArrowRight") { flipped ? (mode === "drill" ? handleGotIt() : handleNext()) : handleFlip(); }
      if (e.key === "ArrowLeft")  { flipped && mode === "drill" ? handleStillLearning() : handlePrev(); }
      if (e.key === "h" || e.key === "H") setShowHint((s) => !s);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  // ── Swipe ─────────────────────────────────────────────────────────
  const onTouchStart = (e) => {
    touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchRef.current.x;
    const dy = Math.abs(e.changedTouches[0].clientY - touchRef.current.y);
    if (Math.abs(dx) < 60 || dy > 80) return;
    if (!flipped) { handleFlip(); return; }
    if (dx > 60 && mode === "drill") handleGotIt();
    else if (dx < -60 && mode === "drill") handleStillLearning();
    else if (dx > 60) handleNext();
  };

  if (!card) return null;

  const blitzPct = (blitzLeft / BLITZ_SECONDS) * 100;
  const progressPct = total > 0 ? ((idx) / total) * 100 : 0;

  // Ghost cards (stack depth)
  const ghost1 = deck[idx + 1];
  const ghost2 = deck[idx + 2];

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      <TopBar
        title="Flashcards"
        onBack={onBack}
        isDark={isDark}
        onToggleDark={onToggleDark}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        shareText="Studying flashcards on CodeBreeder!"
      />

      {/* ── Progress bar ── */}
      <div className="fc-progress-wrap">
        <div className="fc-progress-bar">
          <div
            className={`fc-progress-fill${mode === "blitz" ? " blitz" : ""}`}
            style={{ width: mode === "blitz" ? `${blitzPct}%` : `${progressPct}%` }}
          />
        </div>
        <div className="fc-progress-meta">
          <span className="fc-meta-badge" style={{ color: "#a78bfa" }}>
            {mode === "blitz" ? (
              <><Clock size={11} /> {blitzLeft}s</>
            ) : (
              <>{idx + 1} / {total}</>
            )}
          </span>
          {mode === "drill" && (
            <span className="fc-meta-badge" style={{ color: "#4ade80" }}>
              <ThumbsUp size={11} /> {masteredCount} mastered
            </span>
          )}
          <span className="fc-meta-badge fc-topic-tag">{card.topicLabel}</span>
        </div>
      </div>

      {/* ── Card stack area ── */}
      <div
        className="fc-stage"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={handleFlip}
      >
        {/* Ghost cards for stack depth */}
        {ghost2 && <div className="fc-card-ghost fc-ghost-2" aria-hidden="true" />}
        {ghost1 && <div className="fc-card-ghost fc-ghost-1" aria-hidden="true" />}

        {/* Main card */}
        <div
          className={`fc-card-scene${flyDir ? ` fly-${flyDir}` : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={`fc-card${flipped ? " flipped" : ""}`}
            onClick={handleFlip}
            role="button"
            tabIndex={0}
            aria-label={flipped ? "Card back — click to flip" : "Card front — click to flip"}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleFlip(); }}
          >
            {/* Front */}
            <div className="fc-card-face fc-card-front">
              <div className="fc-face-label">Question</div>
              <div className="fc-face-content">{card.front}</div>
              {card.hint && (
                <button
                  className="fc-hint-btn"
                  onClick={(e) => { e.stopPropagation(); setShowHint((s) => !s); }}
                >
                  <Lightbulb size={12} />
                  {showHint ? "Hide hint" : "Hint"}
                </button>
              )}
              {showHint && (
                <div className="fc-hint-text" onClick={(e) => e.stopPropagation()}>
                  {card.hint}
                </div>
              )}
              <div className="fc-flip-cue">Tap to reveal answer</div>
            </div>

            {/* Back */}
            <div className="fc-card-face fc-card-back">
              <div className="fc-face-label answer-label">Answer</div>
              <div className="fc-face-content answer-content">{card.back}</div>
              {card.rationale && (
                <div className="fc-rationale">{card.rationale}</div>
              )}
              <div className="fc-flip-cue">Tap to flip back</div>
            </div>
          </div>
        </div>

        {/* Swipe hint overlay (shows only if not flipped, mode=drill, first card) */}
        {mode === "drill" && !flipped && idx === 0 && (
          <div className="fc-swipe-hint" aria-hidden="true">
            ← Still learning &nbsp;·&nbsp; Got it →
          </div>
        )}
      </div>

      {/* ── Action footer ── */}
      <div className="fc-footer">
        {mode === "drill" && flipped ? (
          <>
            <button className="fc-action-btn fc-still" onClick={handleStillLearning}>
              <RefreshCw size={16} />
              Still learning
            </button>
            <button className="fc-action-btn fc-got" onClick={handleGotIt}>
              <ThumbsUp size={16} />
              Got it!
            </button>
          </>
        ) : mode === "free" || (mode === "drill" && !flipped) ? (
          <>
            <button className="fc-nav-btn" onClick={handlePrev} disabled={idx === 0} aria-label="Previous">
              <ChevronLeft size={20} />
            </button>
            <button className="fc-flip-btn" onClick={handleFlip}>
              {flipped ? <><EyeOff size={14} /> Hide</> : <><Eye size={14} /> Reveal</>}
            </button>
            <button className="fc-nav-btn" onClick={handleNext} aria-label="Next">
              <ChevronRight size={20} />
            </button>
          </>
        ) : mode === "blitz" ? (
          <>
            <button className="fc-action-btn fc-blitz-skip" onClick={handleNext}>
              Skip →
            </button>
            <button className="fc-action-btn fc-blitz-got" onClick={handleGotIt}>
              <ThumbsUp size={15} /> Got it!
            </button>
          </>
        ) : null}
      </div>

      {/* Keyboard shortcut hint */}
      <div className="fc-kb-hint" aria-hidden="true">
        <span>Space/Enter flip</span>
        {mode === "drill" && <><span>→ Got it</span><span>← Missed</span></>}
        <span>H hint</span>
      </div>
    </div>
  );
}
