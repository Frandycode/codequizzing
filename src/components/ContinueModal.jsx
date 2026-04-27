/**
 * ContinueModal.jsx — "Add more questions" popup shown at quiz completion.
 * Matches the design: Focus toggles, question count pills, difficulty selector.
 */
import { useEffect, useRef, useState } from "react";
import { X, Pencil } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import { MODES, MAX_QUESTIONS } from "../data/shared/constants";

const DIFF_ICONS = { beginner: FaSeedling, advanced: FaBolt, pro: FaFire };

export default function ContinueModal({
  currentMode,
  answeredCount,   // how many Qs already answered this session
  onFinish,        // go to results
  onContinue,      // ({ focus, count, difficulty }) => void
}) {
  const remaining = MAX_QUESTIONS - answeredCount;
  const maxAdd    = Math.max(1, remaining);

  // Presets that fit within maxAdd
  const PRESETS = [5, 10, 15].filter((n) => n <= maxAdd);

  const [focus,      setFocus]      = useState("all");       // "all" | "growth"
  const [difficulty, setDifficulty] = useState(currentMode);
  const [count,      setCount]      = useState(PRESETS[0] || maxAdd);
  const [custom,     setCustom]     = useState(false);
  const [customVal,  setCustomVal]  = useState(String(PRESETS[0] || maxAdd));
  const modalRef = useRef(null);

  useEffect(() => {
    modalRef.current?.querySelector("button")?.focus();
    const esc = (e) => { if (e.key === "Escape") onFinish(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onFinish]);

  const handleCustomChange = (e) => {
    const val = e.target.value.replace(/\D/g, "");
    setCustomVal(val);
    const n = Math.min(parseInt(val) || 1, maxAdd);
    setCount(n);
  };

  const handleConfirm = () => {
    onContinue({ focus, count, difficulty });
  };

  return (
    <>
      <div className="modal-overlay" onClick={onFinish} />
      <div className="modal-overlay" style={{ background: "transparent" }}>
        <div
          ref={modalRef}
          className="continue-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cm-title"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="cm-header">
            <div className="cm-title" id="cm-title">Add more questions</div>
            <button className="cm-close" onClick={onFinish} aria-label="Finish quiz">
              <X size={15} />
            </button>
          </div>

          {/* ── Focus ── */}
          <div className="cm-section">
            <div className="cm-label">Focus</div>
            <div className="cm-toggle-row">
              <button
                className={`cm-toggle${focus === "all" ? " active" : ""}`}
                onClick={() => setFocus("all")}
              >
                {focus === "all" && <span className="cm-check">✓</span>}
                All topics
              </button>
              <button
                className={`cm-toggle${focus === "growth" ? " active" : ""}`}
                onClick={() => setFocus("growth")}
              >
                {focus === "growth" && <span className="cm-check">✓</span>}
                Growth areas
              </button>
            </div>
          </div>

          {/* ── Number of questions ── */}
          <div className="cm-section">
            <div className="cm-label">Number of questions</div>
            {remaining <= 0 ? (
              <div className="cm-no-more">
                You've answered all 15 questions this session. Start a new quiz to continue.
              </div>
            ) : (
              <div className="cm-count-row">
                {PRESETS.map((n) => (
                  <button
                    key={n}
                    className={`cm-count-pill${!custom && count === n ? " active" : ""}`}
                    onClick={() => { setCount(n); setCustom(false); }}
                  >
                    {n}
                  </button>
                ))}
                <button
                  className={`cm-count-pill custom-pill${custom ? " active" : ""}`}
                  onClick={() => setCustom(true)}
                >
                  {custom
                    ? <input
                        className="cm-custom-input"
                        value={customVal}
                        onChange={handleCustomChange}
                        maxLength={2}
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                      />
                    : <><Pencil size={11} /> Custom</>
                  }
                </button>
              </div>
            )}
            {remaining > 0 && (
              <div className="cm-count-hint">Max {maxAdd} question{maxAdd !== 1 ? "s" : ""} remaining in session</div>
            )}
          </div>

          {/* ── Difficulty ── */}
          <div className="cm-section">
            <div className="cm-label">Difficulty</div>
            <div className="cm-diff-row">
              {Object.values(MODES).map((m) => {
                const Icon = DIFF_ICONS[m.id] || FaSeedling;
                return (
                  <button
                    key={m.id}
                    className={`cm-diff-pill${difficulty === m.id ? ` active-${m.id}` : ""}`}
                    onClick={() => setDifficulty(m.id)}
                  >
                    {difficulty === m.id && <span className="cm-check">✓</span>}
                    <Icon size={11} style={{ marginRight: 4 }} />
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Actions ── */}
          <div className="cm-actions">
            <button className="cm-finish-btn" onClick={onFinish}>Finish</button>
            <button
              className="cm-confirm-btn"
              onClick={handleConfirm}
              disabled={remaining <= 0}
            >
              Add questions →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
