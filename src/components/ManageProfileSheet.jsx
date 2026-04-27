/**
 * ManageProfileSheet.jsx
 * Slides up from bottom — same pattern as SettingsSheet.
 * Handles all user-facing identity: avatar, name, rank, streak, reset progress.
 */
import { useState, useRef, useEffect } from "react";
import { X, ChevronRight, RotateCcw } from "lucide-react";
import {
  GiChessPawn, GiChessKnight, GiChessBishop,
  GiChessRook, GiChessQueen, GiChessKing,
} from "react-icons/gi";
import {
  loadUsername, saveUsername, clearUsername,
  loadAvatar,   saveAvatar,
} from "../utils/storage";
import { computeRankData } from "../utils/rank";
import AvatarIcon, { AVATARS, DEFAULT_AVATAR } from "./AvatarIcon";
import ResetProgressSheet from "./ResetProgressSheet";
import Toast from "./Toast";

const RANK_ICONS = {
  pawn:   GiChessPawn,
  knight: GiChessKnight,
  bishop: GiChessBishop,
  rook:   GiChessRook,
  queen:  GiChessQueen,
  king:   GiChessKing,
};

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
      textTransform: "uppercase", color: "#6b7280",
      padding: "0 2px", marginBottom: 8, marginTop: 4,
    }}>
      {children}
    </div>
  );
}

function NameEditor({ initialName, onSave, onCancel }) {
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
    const len = inputRef.current?.value?.length ?? 0;
    inputRef.current?.setSelectionRange(len, len);
  }, []);
  const commit = () => onSave(inputRef.current?.value?.trim() ?? "");
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <input
        ref={inputRef}
        className="st-input"
        defaultValue={initialName}
        onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") onCancel(); }}
        placeholder="Your name"
        maxLength={32}
      />
      <button className="st-save-btn" onClick={commit}>Save</button>
    </div>
  );
}

export default function ManageProfileSheet({ onClose, isDark = true }) {
  const data = computeRankData();
  const RankIcon = RANK_ICONS[data.rank.id] || GiChessPawn;

  const [displayName, setDisplayName] = useState(() => loadUsername() || "");
  const [avatarId,    setAvatarId]    = useState(() => loadAvatar() || DEFAULT_AVATAR);
  const [nameEdit,    setNameEdit]    = useState(false);
  const [showReset,   setShowReset]   = useState(false);
  const [toast,       setToast]       = useState(null);

  const backdropRef = useRef(null);
  const dragStart   = useRef(null);

  const handleNameSave = (val) => {
    if (val) { saveUsername(val); setDisplayName(val); }
    else     { clearUsername();   setDisplayName(""); }
    setNameEdit(false);
  };

  const handleAvatar = (id) => { setAvatarId(id); saveAvatar(id); };

  return (
    <>
      {toast && <Toast message={toast.msg} type={toast.type} onDone={() => setToast(null)} />}

      {/* Backdrop */}
      <div
        className="st-backdrop"
        ref={backdropRef}
        onClick={(e) => { if (e.target === backdropRef.current) onClose(); }}
      />

      {/* Sheet */}
      <div
        className="st-sheet"
        onPointerDown={(e) => { dragStart.current = e.clientY; }}
        onPointerUp={(e) => { if (e.clientY - dragStart.current > 60) onClose(); dragStart.current = null; }}
      >
        {/* Drag handle */}
        <div className="st-handle-wrap"><div className="st-handle" /></div>

        {/* Header */}
        <div className="st-header">
          <span className="st-title">Manage Profile</span>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>

        {/* Body */}
        <div className="st-body">

          {/* ── Rank hero ── */}
          <div style={{
            borderRadius: 16, padding: "18px 20px", marginBottom: 20,
            background: `${data.color}10`,
            border: `1.5px solid ${data.color}33`,
            display: "flex", alignItems: "center", gap: 16,
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14, flexShrink: 0,
              background: `${data.color}18`, border: `2px solid ${data.color}55`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <RankIcon size={28} color={data.color} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: data.color, marginBottom: 2 }}>
                {data.rank.label}
              </div>
              <div style={{ fontSize: 11.5, color: "#6b7280", marginBottom: 8 }}>
                {data.totalXP} XP total
                {data.nextRank ? ` · ${data.xpToNext} XP to ${data.nextRank.label}` : " · Max rank"}
              </div>
              {/* XP progress bar */}
              <div style={{ height: 5, borderRadius: 3, background: "rgba(255,255,255,.08)", overflow: "hidden" }}>
                <div style={{
                  width: `${data.pctToNext}%`, height: "100%",
                  background: data.color, borderRadius: 3, transition: "width .4s",
                }} />
              </div>
            </div>
          </div>

          {/* ── Identity ── */}
          <SectionLabel>Identity</SectionLabel>
          <div className="st-card" style={{ marginBottom: 16 }}>
            {/* Display name */}
            <div className="st-row">
              <span className="st-row-label">Display name</span>
              <div className="st-row-right">
                {nameEdit ? (
                  <NameEditor
                    initialName={displayName}
                    onSave={handleNameSave}
                    onCancel={() => setNameEdit(false)}
                  />
                ) : (
                  <button className="st-edit-btn" onClick={() => setNameEdit(true)}>
                    {displayName || <span style={{ color: "#4b5563" }}>Not set</span>}
                    <ChevronRight size={13} />
                  </button>
                )}
              </div>
            </div>

            <div className="st-divider" />

            {/* Avatar */}
            <div className="st-row">
              <span className="st-row-label">Avatar</span>
              <div className="st-row-right">
                <div style={{ display: "flex", gap: 7 }}>
                  {AVATARS.map((a) => {
                    const active = a.id === avatarId;
                    const color  = (!isDark && a.colorLight) ? a.colorLight : a.color;
                    return (
                      <button
                        key={a.id} onClick={() => handleAvatar(a.id)} title={a.label}
                        style={{
                          width: 36, height: 36, borderRadius: 10,
                          border: `2px solid ${active ? color : "rgba(255,255,255,.1)"}`,
                          background: active ? `${color}22` : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          cursor: "pointer", transition: "all .15s",
                          boxShadow: active ? `0 0 0 1.5px ${color}44` : "none",
                        }}
                      >
                        <a.Icon size={18} color={color} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* ── Stats ── */}
          <SectionLabel>Stats</SectionLabel>
          <div className="st-card" style={{ marginBottom: 16 }}>
            <div className="st-row">
              <span className="st-row-label">Current streak</span>
              <span className="st-meta" style={{ color: data.streak.count >= 3 ? "#f59e0b" : undefined }}>
                {data.streak.count} {data.streak.count === 1 ? "day" : "days"}
              </span>
            </div>
            <div className="st-divider" />
            <div className="st-row">
              <span className="st-row-label">Topics attempted</span>
              <span className="st-meta">{data.topicsTried}</span>
            </div>
            <div className="st-divider" />
            <div className="st-row">
              <span className="st-row-label">Avg score</span>
              <span className="st-meta">{data.avgScore}%</span>
            </div>
            <div className="st-divider" />
            <div className="st-row">
              <span className="st-row-label">Best score</span>
              <span className="st-meta">{data.bestPct}%</span>
            </div>
          </div>

          {/* ── Progress ── */}
          <SectionLabel>Progress</SectionLabel>
          <div className="st-card" style={{ marginBottom: 24 }}>
            <button
              className="st-danger-row"
              onClick={() => setShowReset(true)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <RotateCcw size={13} />
                Reset progress
              </span>
              <span style={{ fontSize: 11, color: "#6b7280", display: "flex", alignItems: "center", gap: 4 }}>
                Quizzes &amp; Tutorials
                <ChevronRight size={13} style={{ opacity: .4 }} />
              </span>
            </button>
          </div>

        </div>
      </div>

      {showReset && (
        <ResetProgressSheet
          isDark={isDark}
          onClose={() => setShowReset(false)}
          onSuccess={(msg) => { setShowReset(false); setToast({ msg, type: "success" }); }}
        />
      )}
    </>
  );
}
