/**
 * ChessRankBadge.jsx
 * Compact chess-piece badge that lives in the TopBar center.
 * Clicking dispatches the global 'cq:openStats' event so App.jsx
 * can navigate without any prop threading.
 */
import { useState } from "react";
import {
  GiChessPawn, GiChessKnight, GiChessBishop,
  GiChessRook, GiChessQueen, GiChessKing,
} from "react-icons/gi";
import { computeRankData } from "../utils/rank";

const ICONS = {
  pawn:   GiChessPawn,
  knight: GiChessKnight,
  bishop: GiChessBishop,
  rook:   GiChessRook,
  queen:  GiChessQueen,
  king:   GiChessKing,
};

export default function ChessRankBadge({ isDark }) {
  const [hover, setHover] = useState(false);
  const data = computeRankData();
  const Icon = ICONS[data.rank.id] || GiChessPawn;

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("cq:openStats"));
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={`${data.rank.label} rank — tap for profile`}
      style={{
        position: "relative",
        background:   hover ? `${data.color}22` : `${data.color}0f`,
        border:       `1.5px solid ${data.color}${hover ? "99" : "55"}`,
        borderRadius: 8,
        width:  32,
        height: 32,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        cursor:     "pointer",
        color:      data.color,
        boxShadow:  hover ? `0 0 0 2px ${data.color}33, 0 0 10px ${data.color}22` : "none",
        transition: "all .15s",
        transform:  hover ? "scale(1.1)" : "scale(1)",
        flexShrink: 0,
      }}
    >
      <Icon size={18} />

      {/* Tooltip */}
      {hover && (
        <div style={{
          position:    "absolute",
          top:         "calc(100% + 9px)",
          left:        "50%",
          transform:   "translateX(-50%)",
          background:  isDark ? "#1a1d27" : "#fff",
          border:      `1px solid ${isDark ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.1)"}`,
          borderRadius: 8,
          padding:     "5px 11px",
          fontSize:    11,
          fontWeight:  600,
          color:       isDark ? "#d1d5db" : "#374151",
          whiteSpace:  "nowrap",
          zIndex:      200,
          boxShadow:   "0 4px 16px rgba(0,0,0,.35)",
          pointerEvents: "none",
          // arrow
          lineHeight:  "1.5",
        }}>
          <span style={{ color: data.color }}>{data.rank.label}</span>
          <span style={{ color: "#6b7280", marginLeft: 5, fontWeight: 400 }}>
            · {data.totalXP} XP
          </span>
          <div style={{
            position:  "absolute",
            top:       -5,
            left:      "50%",
            transform: "translateX(-50%) rotate(45deg)",
            width:     8, height: 8,
            background: isDark ? "#1a1d27" : "#fff",
            border:     `1px solid ${isDark ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.1)"}`,
            borderBottom: "none",
            borderRight:  "none",
          }} />
        </div>
      )}
    </button>
  );
}
