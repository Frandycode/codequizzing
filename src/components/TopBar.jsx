/**
 * TopBar.jsx
 * Right side: Avatar button → dropdown (Share, Manage Profile, Settings, Theme).
 * Theme toggle, share icon, and options button removed from the bar.
 */
import { useState, useRef, useEffect } from "react";
import { Upload, Share2, Settings, Sun, Moon, UserCircle } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { MODES } from "../data/shared/constants";
import { AppLogoIcon } from "./StackIcons";
import AvatarIcon, { getAvatar } from "./AvatarIcon";
import { loadAvatar } from "../utils/storage";
import ChessRankBadge from "./ChessRankBadge";
import ShareSheet from "./ShareSheet";
import ModePicker from "./ModePicker";
import Modal from "./Modal";
import ManageProfileSheet from "./ManageProfileSheet";

const MODE_ICONS = {
  beginner: <FaSeedling size={10} />,
  advanced: <FaBolt    size={10} />,
  pro:      <FaFire    size={10} />,
};

const LEVEL_LABELS = { beginner: "Beginner", advanced: "Advanced", pro: "Pro" };
const LEVEL_COLORS = { beginner: "#22c55e", advanced: "#f59e0b", pro: "#ef4444" };
const LEVEL_BGS    = { beginner: "rgba(34,197,94,.15)", advanced: "rgba(245,158,11,.15)", pro: "rgba(239,68,68,.15)" };

export default function TopBar({
  title, onBack, backDisabled, shareText,
  isDark, onToggleDark,
  mode, onModeClick,
  onGoHome,
  isHome = false,
  onOpenSettings,
  level, onLevelChange,
}) {
  const [showShare,    setShowShare]    = useState(false);
  const [showProfile,  setShowProfile]  = useState(false);
  const [showPicker,   setShowPicker]   = useState(false);
  const [showHomeConf, setShowHomeConf] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [logoHover,    setLogoHover]    = useState(false);
  const [avatarHover,  setAvatarHover]  = useState(false);
  const [avatarId,     setAvatarId]     = useState(() => loadAvatar());
  const dropRef = useRef(null);

  const canGoHome = !isHome && !!onGoHome;

  const handleProfileClose = () => {
    setAvatarId(loadAvatar());
    setShowProfile(false);
  };

  useEffect(() => {
    if (!showDropdown) return;
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setShowDropdown(false);
    };
    const esc = (e) => { if (e.key === "Escape") setShowDropdown(false); };
    setTimeout(() => document.addEventListener("mousedown", handler), 50);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", esc);
    };
  }, [showDropdown]);

  const av = getAvatar(avatarId, isDark);

  return (
    <>
      <div className="topbar" role="banner" style={{ position: "relative" }}>

        {/* Logo — far left */}
        <div
          className={`topbar-icon${canGoHome ? " topbar-icon-home" : ""}`}
          onClick={canGoHome ? () => setShowHomeConf(true) : undefined}
          onMouseEnter={() => canGoHome && setLogoHover(true)}
          onMouseLeave={() => setLogoHover(false)}
          style={{
            cursor: canGoHome ? "pointer" : "default",
            position: "relative",
            transition: "border-color .15s, box-shadow .15s",
            boxShadow: logoHover && canGoHome ? "0 0 0 2px rgba(201,168,76,.45)" : "none",
            borderColor: logoHover && canGoHome ? "rgba(201,168,76,.55)" : undefined,
          }}
          role={canGoHome ? "button" : undefined}
          tabIndex={canGoHome ? 0 : undefined}
          aria-label={canGoHome ? "Return to home" : undefined}
          onKeyDown={(e) => { if (canGoHome && (e.key === "Enter" || e.key === " ")) setShowHomeConf(true); }}
          title={canGoHome ? "Return to home" : undefined}
        >
          <AppLogoIcon size={24} color="#c9a84c" />
          {logoHover && canGoHome && (
            <div style={{
              position: "absolute", top: "calc(100% + 7px)", left: "50%",
              transform: "translateX(-50%)",
              background: "#191c25", border: "1px solid rgba(255,255,255,.1)",
              borderRadius: 7, padding: "4px 9px",
              fontSize: 10.5, fontWeight: 600, color: "#9ba3af",
              whiteSpace: "nowrap", pointerEvents: "none", zIndex: 50,
              boxShadow: "0 4px 16px rgba(0,0,0,.45)",
            }}>
              Return to home
              <div style={{
                position: "absolute", top: -5, left: "50%", transform: "translateX(-50%)",
                width: 8, height: 8, background: "#191c25",
                border: "1px solid rgba(255,255,255,.1)", borderBottom: "none",
                borderRight: "none", rotate: "45deg",
              }} />
            </div>
          )}
        </div>

        {/* Chess rank badge — absolutely centered */}
        <div style={{
          position: "absolute", left: "50%", top: "50%",
          transform: "translate(-50%, -50%)", zIndex: 10,
        }}>
          <ChessRankBadge isDark={isDark} />
        </div>

        <div className="topbar-right">

          {/* Level toggle */}
          {level && onLevelChange && (
            <button
              onClick={() => {
                const levels = ["beginner", "advanced", "pro"];
                onLevelChange(levels[(levels.indexOf(level) + 1) % levels.length]);
              }}
              style={{
                display: "flex", alignItems: "center", gap: 5,
                padding: "4px 10px", borderRadius: 8, border: "none",
                background: LEVEL_BGS[level], color: LEVEL_COLORS[level],
                fontSize: 11.5, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
              }}
              title="Tap to change level"
            >
              {MODE_ICONS[level]}
              {LEVEL_LABELS[level]}
            </button>
          )}

          {/* Mode badge */}
          {mode && (
            <div className="mode-badge-wrap">
              <button
                className={`mode-badge ${mode}${onModeClick ? " clickable" : ""}`}
                onClick={onModeClick ? () => setShowPicker(s => !s) : undefined}
                title={onModeClick ? "Click to change mode" : MODES[mode]?.label}
                aria-expanded={showPicker}
              >
                {MODE_ICONS[mode]}
                {MODES[mode]?.label}
              </button>
              {showPicker && onModeClick && (
                <ModePicker
                  currentMode={mode}
                  onSelect={(m) => { if (m !== mode) onModeClick(m); }}
                  onClose={() => setShowPicker(false)}
                />
              )}
            </div>
          )}

          {/* ── Avatar + dropdown ── */}
          <div style={{ position: "relative" }} ref={dropRef}>
            <button
              onClick={() => setShowDropdown(s => !s)}
              onMouseEnter={() => setAvatarHover(true)}
              onMouseLeave={() => setAvatarHover(false)}
              aria-label="User menu"
              aria-expanded={showDropdown}
              style={{
                width: 34, height: 34, borderRadius: 10, border: "none",
                background: showDropdown || avatarHover ? `${av.color}28` : `${av.color}14`,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", transition: "all .15s", position: "relative",
                outline: showDropdown ? `2px solid ${av.color}55` : "none",
                outlineOffset: 1,
              }}
            >
              <AvatarIcon avatarId={avatarId} size={18} isDark={isDark} />

              {/* Tooltip */}
              {avatarHover && !showDropdown && (
                <div style={{
                  position: "absolute", top: "calc(100% + 8px)", right: 0,
                  background: "#191c25", border: "1px solid rgba(255,255,255,.1)",
                  borderRadius: 7, padding: "4px 9px",
                  fontSize: 10.5, fontWeight: 600, color: "#9ba3af",
                  whiteSpace: "nowrap", pointerEvents: "none", zIndex: 60,
                  boxShadow: "0 4px 16px rgba(0,0,0,.45)",
                }}>
                  Manage user preferences
                  <div style={{
                    position: "absolute", top: -5, right: 10,
                    width: 8, height: 8, background: "#191c25",
                    border: "1px solid rgba(255,255,255,.1)", borderBottom: "none",
                    borderRight: "none", rotate: "45deg",
                  }} />
                </div>
              )}
            </button>

            {/* Dropdown menu */}
            {showDropdown && (
              <div className="options-dropdown" style={{ minWidth: 180 }}>

                <button className="opt-item" onClick={() => { setShowDropdown(false); setShowShare(true); }}>
                  <Share2 size={14} />
                  Share
                </button>

                <div className="opt-divider" />

                <button className="opt-item" onClick={() => { setShowDropdown(false); setShowProfile(true); }}>
                  <UserCircle size={14} />
                  Manage Profile
                </button>

                <div className="opt-divider" />

                {onOpenSettings && (
                  <>
                    <button className="opt-item" onClick={() => { setShowDropdown(false); onOpenSettings(); }}>
                      <Settings size={14} />
                      Settings
                    </button>
                    <div className="opt-divider" />
                  </>
                )}

                <button className="opt-item" onClick={() => { setShowDropdown(false); onToggleDark(); }}>
                  {isDark ? <Sun size={14} /> : <Moon size={14} />}
                  {isDark ? "Light mode" : "Dark mode"}
                </button>

              </div>
            )}
          </div>

        </div>
      </div>

      {showShare && (
        <ShareSheet shareText={shareText || "Check out CodeBreeder!"} onClose={() => setShowShare(false)} />
      )}

      {showProfile && (
        <ManageProfileSheet onClose={handleProfileClose} isDark={isDark} />
      )}

      {showHomeConf && (
        <Modal
          icon={<IoHome size={26} color="#c9a84c" />}
          title="Return to Home?"
          body="You'll be taken back to the home screen. Any unsaved progress will be lost."
          cancelLabel="Cancel"
          confirmLabel="Go Home"
          confirmClass="blue"
          onCancel={() => setShowHomeConf(false)}
          onConfirm={() => { setShowHomeConf(false); onGoHome(); }}
        />
      )}

      {/* Page title bar — back far left, title centered, only on non-home views */}
      {!isHome && title && (
        <div style={{
          display: "flex", alignItems: "center",
          padding: "0 12px",
          height: 42,
          borderBottom: "1px solid rgba(255,255,255,.05)",
          flexShrink: 0,
          position: "relative",
        }}>
          {/* Back button — far left */}
          <button
            onClick={onBack}
            disabled={backDisabled}
            title="Go back"
            aria-label="Go back"
            style={{
              display: "flex", alignItems: "center", gap: 4,
              background: "none", border: "none", cursor: backDisabled ? "default" : "pointer",
              color: backDisabled ? "rgba(255,255,255,.2)" : "#9ba3af",
              fontSize: 12.5, fontWeight: 600, fontFamily: "inherit",
              padding: "4px 6px", borderRadius: 7,
              opacity: backDisabled ? 0.35 : 1,
              transition: "color .15s",
              zIndex: 1,
            }}
          >
            <Upload size={17} style={{ transform: "rotate(-90deg)" }} />
          </button>

          {/* Title — absolutely centered */}
          <span style={{
            position: "absolute", left: "50%", transform: "translateX(-50%)",
            fontSize: 14, fontWeight: 800,
            color: "var(--page-title-color, #e2e4e9)",
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            maxWidth: "55%",
          }}>
            {title}
          </span>
        </div>
      )}
    </>
  );
}
