/**
 * FlashcardResultsView.jsx — Session summary screen.
 */
import { useEffect, useState } from "react";
import { Trophy, RefreshCw, BookOpen, RotateCcw, Zap, Clock, Sparkles } from "lucide-react";
import TopBar    from "../components/TopBar";
import Confetti  from "../components/Confetti";

const MODE_LABELS = { free: "Free Study", drill: "Drill Mode", blitz: "Timed Blitz" };
const MODE_COLORS = { free: "#4d7cfe",   drill: "#22c55e",   blitz: "#f59e0b" };

export default function FlashcardResultsView({
  result,       // { mastered, remaining, total, mode, timeLeft? }
  isDark,
  onToggleDark,
  onBack,
  onGoHome, onOpenSettings,
  onRestart,     // restart same deck
  onRetryMissed, // drill only — retry non-mastered
}) {
  const { mastered = 0, total = 0, mode, timeLeft } = result;
  const pct     = total > 0 ? Math.round((mastered / total) * 100) : 0;
  const perfect = pct === 100 && mode === "drill";

  const [showConfetti, setShowConfetti] = useState(perfect);
  useEffect(() => {
    if (perfect) { const t = setTimeout(() => setShowConfetti(false), 4000); return () => clearTimeout(t); }
  }, [perfect]);

  const modeColor = MODE_COLORS[mode] || "#4d7cfe";

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      {showConfetti && <Confetti />}

      <TopBar
        title="Flashcards"
        onBack={onBack}
        isDark={isDark}
        onToggleDark={onToggleDark}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        shareText={`I mastered ${mastered}/${total} flashcards on CodeBreeder!`}
      />

      <div className="fc-results-body">
        {/* Hero */}
        <div className="fc-results-hero">
          <div className="fc-results-trophy" style={{ color: modeColor }}>
            {mode === "blitz" ? <Clock size={38} /> : <Trophy size={38} />}
          </div>
          <div className="fc-results-hl">
            {perfect ? <><Sparkles size={16} style={{marginRight:5,verticalAlign:"middle",color:"#c9a84c"}}/>All mastered!</> : mode === "blitz" ? "Time's up!" : "Session complete!"}
          </div>
          <div className="fc-results-sub" style={{ color: modeColor }}>
            {MODE_LABELS[mode]}
          </div>
        </div>

        {/* Stats grid */}
        <div className="fc-stats-grid">
          {mode === "drill" && (
            <>
              <div className="fc-stat">
                <div className="fc-stat-val" style={{ color: "#4ade80" }}>{mastered}</div>
                <div className="fc-stat-lbl">Mastered</div>
              </div>
              <div className="fc-stat">
                <div className="fc-stat-val" style={{ color: "#f87171" }}>{total - mastered}</div>
                <div className="fc-stat-lbl">Still learning</div>
              </div>
              <div className="fc-stat">
                <div className="fc-stat-val">{pct}%</div>
                <div className="fc-stat-lbl">Accuracy</div>
              </div>
            </>
          )}
          {mode === "free" && (
            <>
              <div className="fc-stat">
                <div className="fc-stat-val">{total}</div>
                <div className="fc-stat-lbl">Cards reviewed</div>
              </div>
            </>
          )}
          {mode === "blitz" && (
            <>
              <div className="fc-stat">
                <div className="fc-stat-val" style={{ color: "#fbbf24" }}>{mastered}</div>
                <div className="fc-stat-lbl">Got it</div>
              </div>
              <div className="fc-stat">
                <div className="fc-stat-val">{total}</div>
                <div className="fc-stat-lbl">Total cards</div>
              </div>
            </>
          )}
        </div>

        {/* Mastery bar (drill only) */}
        {mode === "drill" && (
          <div className="fc-mastery-wrap">
            <div className="fc-mastery-label">
              <span>Mastery progress</span>
              <span style={{ color: "#4ade80", fontWeight: 700 }}>{pct}%</span>
            </div>
            <div className="fc-mastery-track">
              <div
                className="fc-mastery-fill"
                style={{ width: `${pct}%`, background: pct >= 80 ? "#22c55e" : pct >= 50 ? "#f59e0b" : "#ef4444" }}
              />
            </div>
          </div>
        )}

        {/* XP callout */}
        {mode === "drill" && mastered > 0 && (
          <div className="fc-xp-callout">
            <Zap size={16} style={{ color: "#a78bfa" }} />
            <span>You mastered <strong>{mastered} card{mastered !== 1 ? "s" : ""}</strong>. Keep going to earn quiz XP!</span>
          </div>
        )}

        {/* Actions */}
        <div className="fc-results-actions">
          {mode === "drill" && total - mastered > 0 && (
            <button className="fc-results-btn primary" onClick={onRetryMissed}>
              <RotateCcw size={15} />
              Retry missed ({total - mastered})
            </button>
          )}
          <button className="fc-results-btn secondary" onClick={onRestart}>
            <RefreshCw size={14} />
            New session
          </button>
          <button className="fc-results-btn ghost" onClick={onBack}>
            <BookOpen size={14} />
            Back to topics
          </button>
        </div>
      </div>
    </div>
  );
}
