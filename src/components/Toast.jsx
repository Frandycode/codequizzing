/**
 * Toast.jsx — Auto-dismissing notification banner.
 * Renders at z-index 600 so it floats above every sheet/modal.
 * Usage: <Toast message="Done!" type="success" onDone={() => setToast(null)} />
 */
import { useEffect } from "react";
import { CheckCircle, AlertTriangle } from "lucide-react";

const TYPE_CFG = {
  success: { bg: "#14532d", border: "#22c55e55", icon: <CheckCircle size={15} />, text: "#4ade80" },
  error:   { bg: "#450a0a", border: "#ef444455", icon: <AlertTriangle size={15} />, text: "#f87171" },
  warning: { bg: "#451a03", border: "#f59e0b55", icon: <AlertTriangle size={15} />, text: "#fbbf24" },
};

export default function Toast({ message, type = "success", duration = 3000, onDone }) {
  const cfg = TYPE_CFG[type] || TYPE_CFG.success;

  useEffect(() => {
    const t = setTimeout(onDone, duration);
    return () => clearTimeout(t);
  }, [duration, onDone]);

  return (
    <div
      style={{
        position:   "fixed",
        top:        18,
        left:       "50%",
        transform:  "translateX(-50%)",
        zIndex:     600,
        background: cfg.bg,
        border:     `1px solid ${cfg.border}`,
        borderRadius: 10,
        padding:    "9px 16px",
        display:    "flex",
        alignItems: "center",
        gap:        8,
        color:      cfg.text,
        fontSize:   13,
        fontWeight: 600,
        boxShadow:  "0 4px 20px rgba(0,0,0,.45)",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        animation:  "toastIn .18s ease",
      }}
    >
      {cfg.icon}
      {message}
      <style>{`@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`}</style>
    </div>
  );
}
