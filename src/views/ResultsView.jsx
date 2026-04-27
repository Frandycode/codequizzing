/**
 * ResultsView.jsx — Post-quiz results with live AI feature cards.
 */
import { useEffect, useState } from "react";
import { Star, Target, Layers, Sparkles } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import TopBar    from "../components/TopBar";
import ComingSoonCards from "../components/ComingSoonCards";
import Confetti  from "../components/Confetti";
import Modal     from "../components/Modal";
import { MODES } from "../data/shared/constants";

const ModeIcon = { beginner: FaSeedling, advanced: FaBolt, pro: FaFire };

export default function ResultsView({
  lesson, questions, answers, mode: modeName, xpEarned,
  isDark, onToggleDark, onClose, onReview, onStartOver, onPracticeWrong,
  onFlashcards, onStrengths, onStudyGuide, onGoHome, onOpenSettings,
}) {
  const total   = questions.length;
  const right   = answers.filter((a) => a === "correct").length;
  const wrong   = answers.filter((a) => a === "incorrect").length;
  const skipped = answers.filter((a) => a === undefined).length;
  const pct     = total > 0 ? Math.round((right / total) * 100) : 0;
  const mode    = MODES[modeName];
  const wrongQs = questions.filter((_, i) => answers[i] === "incorrect");
  const MIcon   = ModeIcon[modeName] || FaSeedling;

  const [showConfetti, setShowConfetti] = useState(pct === 100);
  const [pendingMode,  setPendingMode]  = useState(null);
  const [showModeModal,setShowModeModal]= useState(false);

  useEffect(() => {
    if (pct === 100) { const t = setTimeout(() => setShowConfetti(false), 4000); return () => clearTimeout(t); }
  }, [pct]);

  const handleModeClick = (m) => { if (m !== modeName) { setPendingMode(m); setShowModeModal(true); } };
  const shareText = `I scored ${right}/${total} (${pct}%) on ${lesson.topic}! ${mode?.label} mode — #CodeBreeder`;

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      {showConfetti && <Confetti />}
      {showModeModal && pendingMode && (
        <Modal
          icon={<FaBolt size={22} color="#f59e0b" />}
          title="Restart with new mode?"
          body={`Start over in <strong>${MODES[pendingMode]?.label}</strong> mode? Results still saved.`}
          confirmLabel="Restart" confirmClass="blue"
          onConfirm={() => { setShowModeModal(false); onStartOver(pendingMode); }}
          onCancel={() => { setShowModeModal(false); setPendingMode(null); }}
        />
      )}

      <TopBar
        title={lesson.topic} onBack={onClose}
        isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        shareText={shareText} mode={modeName} onModeClick={handleModeClick}
      />

      <div className="results-body">
        <div className="results-hl">{pct === 100 ? <><Sparkles size={18} style={{marginRight:6,verticalAlign:"middle",color:"#c9a84c"}}/>Perfect Score!</> : "Quiz Complete!"}</div>
        <div className="results-sub">
          <MIcon size={12} style={{ marginRight: 4, verticalAlign: "middle" }} />
          {mode?.label} mode
          <span style={{ marginLeft: 8, fontSize: 11, color: "#6b7280" }}>· tap badge to change</span>
        </div>

        <div className="score-cards">
          <div className="sc"><div className="sc-label">Score</div><div className="sc-value">{right}/{total}</div></div>
          <div className="sc"><div className="sc-label">Accuracy</div><div className="sc-value">{pct}%</div></div>
          <div className="sc">
            <div className="sc-label" style={{ marginBottom: 8 }}>Breakdown</div>
            <div className="sc-rows">
              <div className="sc-row"><span className="sc-row-lbl">Right</span><span className="sc-row-val">{right}</span></div>
              <div className="sc-row"><span className="sc-row-lbl">Wrong</span><span className="sc-row-val">{wrong}</span></div>
              <div className="sc-row"><span className="sc-row-lbl">Skipped</span><span className="sc-row-val">{skipped}</span></div>
            </div>
          </div>
        </div>

        {xpEarned > 0 && (
          <div className="xp-banner">
            <Star size={26} style={{ color: "#fbbf24", flexShrink: 0 }} />
            <div className="xp-banner-body">
              <div className="xp-banner-title">XP Earned this session</div>
              <div className="xp-banner-sub">Streaks of 3+ give bonus XP!</div>
            </div>
            <div className="xp-banner-amount">+{xpEarned}</div>
          </div>
        )}

        {wrongQs.length > 0 && (
          <button className="btn-practice" onClick={onPracticeWrong}>
            <div className="btn-practice-left">
              <Target size={20} style={{ color: "#fb923c", flexShrink: 0 }} />
              <div>
                <div className="btn-practice-label">Practice your mistakes</div>
                <div className="btn-practice-desc">Drill the questions you got wrong.</div>
              </div>
            </div>
            <div className="btn-practice-count">{wrongQs.length}</div>
          </button>
        )}

        {wrongQs.length > 0 && (
          <button className="btn-flashcard-shortcut" onClick={onFlashcards}>
            <div className="bfs-left">
              <div className="bfs-icon"><Layers size={16} /></div>
              <div>
                <div className="bfs-label">Review with Flashcards</div>
                <div className="bfs-desc">Flip through your growth areas as cards.</div>
              </div>
            </div>
            <div className="bfs-arrow">→</div>
          </button>
        )}

        {/* Live feature cards */}
        <ComingSoonCards
          onStrengths={onStrengths}
          onFlashcards={onFlashcards}
          onStudyGuide={onStudyGuide}
          hasLesson={true}
        />
      </div>

      <div className="results-footer">
        <button className="btn-text" onClick={onReview}>Review quiz</button>
        <button className="btn-next" onClick={() => onStartOver()}>Start Over</button>
      </div>
    </div>
  );
}
