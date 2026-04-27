/**
 * TimerArc.jsx
 * Circular countdown timer displayed in the quiz strip.
 * Returns null when totalSeconds === 0 (no timer mode).
 *
 * Props:
 *   secondsLeft   number
 *   totalSeconds  number
 */
export default function TimerArc({ secondsLeft, totalSeconds }) {
  if (!totalSeconds) return null;
  const R      = 10;
  const CIRC   = 2 * Math.PI * R;
  const pct    = secondsLeft / totalSeconds;
  const offset = CIRC * (1 - pct);
  const danger = secondsLeft <= 5;
  const color  = danger ? "#ef4444" : "#4d7cfe";

  return (
    <div className="timer-wrap">
      <svg className="timer-svg" viewBox="0 0 24 24">
        <circle className="timer-track" cx="12" cy="12" r={R} strokeWidth="2.5" />
        <circle
          className="timer-arc"
          cx="12" cy="12" r={R}
          strokeWidth="2.5"
          stroke={color}
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="timer-num" style={{ color: danger ? "#ef4444" : undefined }}>
        {secondsLeft}
      </div>
    </div>
  );
}
