/**
 * ModePicker.jsx — Compact dropdown for switching difficulty mid-session.
 * Renders as a small popover anchored below the mode badge.
 */
import { useEffect, useRef } from "react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import { Check } from "lucide-react";
import { MODES } from "../data/shared/constants";

const ICONS = { beginner: FaSeedling, advanced: FaBolt, pro: FaFire };
const COLORS = { beginner: "#22c55e", advanced: "#f59e0b", pro: "#ef4444" };

export default function ModePicker({ currentMode, onSelect, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    const esc = (e) => { if (e.key === "Escape") onClose(); };
    // small delay so the click that opened us doesn't immediately close
    setTimeout(() => document.addEventListener("mousedown", handler), 50);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  return (
    <div ref={ref} className="mode-picker" role="menu" aria-label="Select difficulty">
      <div className="mode-picker-label">Change difficulty</div>
      {Object.values(MODES).map((m) => {
        const Icon    = ICONS[m.id];
        const color   = COLORS[m.id];
        const active  = m.id === currentMode;
        return (
          <button
            key={m.id}
            className={`mode-picker-item${active ? " active" : ""}`}
            style={active ? { borderColor: color, background: `${color}18` } : {}}
            onClick={() => { onSelect(m.id); onClose(); }}
            role="menuitem"
          >
            <Icon size={13} style={{ color, flexShrink: 0 }} />
            <div className="mode-picker-item-body">
              <div className="mode-picker-item-label" style={{ color: active ? color : undefined }}>
                {m.label}
              </div>
              <div className="mode-picker-item-desc">{m.desc}</div>
            </div>
            {active && <Check size={13} style={{ color, flexShrink: 0 }} />}
          </button>
        );
      })}
    </div>
  );
}
