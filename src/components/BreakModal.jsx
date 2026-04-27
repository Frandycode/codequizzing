/**
 * BreakModal.jsx
 * Forces a short break when the user hits 30 questions in a session.
 * Auto-dismisses after 60s or the user can set a custom duration.
 */
import { useState, useEffect, useRef } from "react";
import { Coffee, Timer, Play } from "lucide-react";

const PRESETS = [30, 60, 120, 300]; // seconds
const PRESET_LABELS = { 30: "30s", 60: "1 min", 120: "2 min", 300: "5 min" };

export default function BreakModal({ onDone }) {
  const [duration,  setDuration]  = useState(60);
  const [timeLeft,  setTimeLeft]  = useState(60);
  const [running,   setRunning]   = useState(true);
  const [started,   setStarted]   = useState(false);
  const intervalRef = useRef(null);

  // Start the timer once component mounts
  useEffect(() => {
    setTimeLeft(duration);
    setStarted(true);
  }, []);

  // Countdown
  useEffect(() => {
    if (!running || !started) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(intervalRef.current); onDone(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running, started, onDone]);

  const handlePreset = (secs) => {
    clearInterval(intervalRef.current);
    setDuration(secs);
    setTimeLeft(secs);
    setRunning(true);
    setStarted(true);
  };

  const pct = Math.round((timeLeft / duration) * 100);
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="modal-overlay" style={{ zIndex: 9999 }}>
      <div className="modal-box" style={{ maxWidth: 340, textAlign: "center", padding: "28px 24px" }}>
        <div style={{ marginBottom: 12, color:"#c9a84c" }}><Coffee size={42}/></div>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#e2e4e9", marginBottom: 6 }}>
          Take a Short Break!
        </div>
        <div style={{ fontSize: 12.5, color: "#6b7280", marginBottom: 20, lineHeight: 1.5 }}>
          You've answered <strong style={{ color: "#f59e0b" }}>30 questions</strong>. Your brain needs a rest to consolidate what you've learned.
        </div>

        {/* Circular countdown */}
        <div style={{ position: "relative", width: 90, height: 90, margin: "0 auto 20px" }}>
          <svg width="90" height="90" viewBox="0 0 90 90" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="6" />
            <circle cx="45" cy="45" r="38" fill="none" stroke="#4d7cfe" strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 38}`}
              strokeDashoffset={`${2 * Math.PI * 38 * (1 - pct / 100)}`}
              strokeLinecap="round" style={{ transition: "stroke-dashoffset .9s linear" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center",
            justifyContent: "center", flexDirection: "column" }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: "#e2e4e9", lineHeight: 1 }}>
              {mins > 0 ? `${mins}:${String(secs).padStart(2, "0")}` : secs}
            </span>
            <span style={{ fontSize: 9, color: "#6b7280" }}>left</span>
          </div>
        </div>

        {/* Presets */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10.5, color: "#6b7280", marginBottom: 8, letterSpacing: ".06em", textTransform: "uppercase" }}>
            Change break length
          </div>
          <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
            {PRESETS.map((s) => (
              <button key={s}
                style={{ padding: "5px 12px", borderRadius: 999, border: `1.5px solid ${duration === s ? "#4d7cfe" : "rgba(255,255,255,.1)"}`,
                  background: duration === s ? "rgba(77,124,254,.18)" : "transparent",
                  color: duration === s ? "#7c9bfe" : "#9ba3af", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}
                onClick={() => handlePreset(s)}>
                {PRESET_LABELS[s]}
              </button>
            ))}
          </div>
        </div>

        {/* Pause / skip */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <button
            style={{ padding: "8px 16px", borderRadius: 8, border: "1.5px solid rgba(255,255,255,.1)",
              background: "transparent", color: "#9ba3af", fontSize: 12, cursor: "pointer", fontFamily: "inherit",
              display: "flex", alignItems: "center", gap: 5 }}
            onClick={() => setRunning((r) => !r)}>
            {running ? <><Timer size={13}/> Pause</> : <><Play size={13}/> Resume</>}
          </button>
          <button
            style={{ padding: "8px 16px", borderRadius: 8, border: "1.5px solid rgba(77,124,254,.4)",
              background: "rgba(77,124,254,.15)", color: "#7c9bfe", fontSize: 12, cursor: "pointer", fontFamily: "inherit",
              display: "flex", alignItems: "center", gap: 5 }}
            onClick={onDone}>
            <Coffee size={13}/> I'm ready!
          </button>
        </div>
      </div>
    </div>
  );
}
