/**
 * PastAttemptsDrawer.jsx
 * Slide-in drawer showing session history for a topic.
 */
import { useEffect, useRef } from "react";
import { X, Clock, Target, Zap } from "lucide-react";
import { MODES } from "../data/shared/constants";

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    + " · " + d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

export default function PastAttemptsDrawer({ topic, history = [], onClose }) {
  const drawerRef = useRef(null);

  // Focus trap
  useEffect(() => {
    const el = drawerRef.current;
    if (!el) return;
    const focusables = el.querySelectorAll("button,[href],input,select,textarea,[tabindex]:not([tabindex='-1'])");
    const first = focusables[0];
    const last  = focusables[focusables.length - 1];
    const trap  = (e) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) { if (document.activeElement === first) { e.preventDefault(); last?.focus(); } }
      else            { if (document.activeElement === last)  { e.preventDefault(); first?.focus(); } }
    };
    el.addEventListener("keydown", trap);
    first?.focus();
    return () => el.removeEventListener("keydown", trap);
  }, []);

  useEffect(() => {
    const esc = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} aria-hidden="true" />
      <div
        ref={drawerRef}
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={`Past attempts for ${topic}`}
      >
        <div className="drawer-header">
          <div>
            <div className="drawer-title">Past Attempts</div>
            <div className="drawer-sub">{topic}</div>
          </div>
          <button className="drawer-close" onClick={onClose} aria-label="Close drawer">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {history.length === 0 ? (
            <div className="drawer-empty">No attempts yet. Start a quiz to track your history!</div>
          ) : (
            [...history].reverse().map((h, i) => {
              const modeInfo = MODES[h.mode];
              return (
                <div key={i} className="attempt-card">
                  <div className="attempt-top">
                    <span className={`attempt-badge ${h.mode}`}>
                      {modeInfo?.label || h.mode}
                    </span>
                    <span className={`attempt-pct ${h.pct >= 80 ? "good" : h.pct >= 50 ? "fair" : "low"}`}>
                      {h.pct}%
                    </span>
                  </div>
                  <div className="attempt-meta">
                    <span className="attempt-stat"><Target size={11} /> {h.score}/{h.total} correct</span>
                    <span className="attempt-stat"><Clock size={11} /> {formatDate(h.date)}</span>
                  </div>
                  <div className="attempt-bar-bg">
                    <div
                      className={`attempt-bar-fill ${h.pct >= 80 ? "good" : h.pct >= 50 ? "fair" : "low"}`}
                      style={{ width: `${h.pct}%` }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
