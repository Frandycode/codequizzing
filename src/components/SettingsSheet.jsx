/**
 * SettingsSheet.jsx
 * Slides up from bottom, 2/3 screen height, blurred backdrop.
 * Drag handle + tap-outside to dismiss.
 */
import { useState, useRef } from "react";
import { X } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import {
  loadSettings, saveSetting,
  clearAllData,
} from "../utils/storage";
import { clearWrongIds } from "../utils/flashcards";
import Modal from "./Modal";
import Toast from "./Toast";

const DIFFICULTIES = [
  { key:"beginner", label:"Beginner", Icon:<FaSeedling size={12}/>, color:"#4ade80" },
  { key:"advanced", label:"Advanced", Icon:<FaBolt size={12}/>,    color:"#fbbf24" },
  { key:"pro",      label:"Pro",      Icon:<FaFire size={12}/>,    color:"#f87171" },
];
const Q_COUNTS  = [5, 10, 15, 20];
const TIMERS    = [
  { val:0,  label:"Off" },
  { val:15, label:"15s" },
  { val:30, label:"30s" },
  { val:45, label:"45s" },
  { val:60, label:"60s" },
];

function SectionLabel({ children }) {
  return <div className="st-section-label">{children}</div>;
}
function Row({ label, children }) {
  return (
    <div className="st-row">
      <span className="st-row-label">{label}</span>
      <div className="st-row-right">{children}</div>
    </div>
  );
}
function PillGroup({ options, value, onChange, colorKey }) {
  return (
    <div className="st-pills">
      {options.map(o => (
        <button key={o.key ?? o.val ?? o}
          className={`st-pill${value === (o.key ?? o.val ?? o) ? " active" : ""}`}
          style={value === (o.key ?? o.val ?? o) && colorKey ? { borderColor: o[colorKey], color: o[colorKey] } : {}}
          onClick={() => onChange(o.key ?? o.val ?? o)}
        >
          {o.Icon && <span style={{ marginRight:4, display:"flex", alignItems:"center" }}>{o.Icon}</span>}
          {o.label ?? o}
        </button>
      ))}
    </div>
  );
}

export default function SettingsSheet({ isDark, onToggleDark, onClose, onClearData }) {
  const settings = loadSettings();
  const [diff,       setDiff]       = useState(settings.defaultDifficulty);
  const [qCount,     setQCount]     = useState(settings.defaultQuestionCount);
  const [timer,      setTimer]      = useState(settings.defaultTimer);
  const [sound,      setSound]      = useState(settings.soundEnabled);
  const [breakMode,  setBreakMode]  = useState(settings.breakReminder);
  const [confirm,    setConfirm]    = useState(null);
  const [toast,      setToast]      = useState(null);
  const backdropRef = useRef(null);

  // drag-to-close
  const dragStart = useRef(null);
  const sheetRef  = useRef(null);

  const handleDiff  = (v) => { setDiff(v);      saveSetting("defaultDifficulty",    v); };
  const handleQ     = (v) => { setQCount(v);    saveSetting("defaultQuestionCount", v); };
  const handleTimer = (v) => { setTimer(v);     saveSetting("defaultTimer",         v); };
  const handleSound = (v) => { setSound(v);     saveSetting("soundEnabled",         v); };
  const handleBreak = (v) => { setBreakMode(v); saveSetting("breakReminder",        v); };

  const showToast = (msg, type = "success") => setToast({ msg, type });

  const doConfirm = (type) => {
    if (type === "bookmarks") {
      try { localStorage.removeItem("learninghub_bookmarks"); } catch {}
      showToast("Bookmarks cleared");
    }
    if (type === "wrong") {
      clearWrongIds();
      showToast("Growth areas cleared");
    }
    if (type === "all") {
      clearAllData();
      onClearData?.();
      showToast("All data reset");
    }
    setConfirm(null);
  };

  const CONFIRM_CFG = {
    bookmarks: { title:"Clear bookmarks?",  body:"All saved bookmarks will be permanently removed." },
    wrong:     { title:"Clear growth areas?", body:"All wrong-answer cards will be cleared." },
    all:       { title:"Reset everything?", body:"<strong>All progress, XP, streaks and settings will be wiped.</strong> This cannot be undone." },
  };

  return (
    <>
      {/* Toast — floats above everything */}
      {toast && (
        <Toast
          message={toast.msg}
          type={toast.type}
          onDone={() => setToast(null)}
        />
      )}

      {/* Blurred backdrop */}
      <div
        className="st-backdrop"
        ref={backdropRef}
        onClick={(e) => { if (e.target === backdropRef.current) onClose(); }}
      />

      {/* Sheet */}
      <div
        className="st-sheet"
        ref={sheetRef}
        onPointerDown={(e) => { dragStart.current = e.clientY; }}
        onPointerUp={(e) => { if (e.clientY - dragStart.current > 60) onClose(); dragStart.current = null; }}
      >
        {/* Drag handle */}
        <div className="st-handle-wrap">
          <div className="st-handle" />
        </div>

        {/* Header */}
        <div className="st-header">
          <span className="st-title">Settings</span>
          <button className="icon-btn" onClick={onClose} aria-label="Close settings"><X size={16} /></button>
        </div>

        {/* Scrollable body */}
        <div className="st-body">

          {/* ── Study preferences ── */}
          <SectionLabel>Study Preferences</SectionLabel>
          <div className="st-card">
            <Row label="Default difficulty">
              <PillGroup options={DIFFICULTIES} value={diff} onChange={handleDiff} colorKey="color" />
            </Row>
            <div className="st-divider" />
            <Row label="Default questions">
              <PillGroup options={Q_COUNTS.map(v => ({ key:v, val:v, label:`${v}` }))} value={qCount} onChange={handleQ} />
            </Row>
            <div className="st-divider" />
            <Row label="Default timer">
              <PillGroup options={TIMERS.map(t => ({ key:t.val, val:t.val, label:t.label }))} value={timer} onChange={handleTimer} />
            </Row>
          </div>

          {/* ── Session ── */}
          <SectionLabel>Session</SectionLabel>
          <div className="st-card">
            <Row label="Sound effects">
              <div className="st-pills">
                <button className={`st-pill${sound ? " active" : ""}`} onClick={() => handleSound(true)}>On</button>
                <button className={`st-pill${!sound ? " active" : ""}`} onClick={() => handleSound(false)}>Off</button>
              </div>
            </Row>
            <div className="st-divider" />
            <Row label="Break reminder">
              <div className="st-pills">
                <button className={`st-pill${breakMode==="auto" ? " active" : ""}`} onClick={() => handleBreak("auto")}>Auto</button>
                <button className={`st-pill${breakMode==="manual" ? " active" : ""}`} onClick={() => handleBreak("manual")}>Manual</button>
              </div>
            </Row>
          </div>

          {/* ── Data & Progress ── */}
          <SectionLabel>Data & Progress</SectionLabel>
          <div className="st-card">
            <button className="st-danger-row" onClick={() => setConfirm("bookmarks")}>
              Clear bookmarks
            </button>
            <div className="st-divider" />
            <button className="st-danger-row" onClick={() => setConfirm("wrong")}>
              Clear growth areas
            </button>
            <div className="st-divider" />
            <button className="st-danger-row red" onClick={() => setConfirm("all")}>
              Reset all data
            </button>
          </div>

          {/* ── About ── */}
          <SectionLabel>About</SectionLabel>
          <div className="st-card">
            <Row label="Version"><span className="st-meta">v16.0.0</span></Row>
            <div className="st-divider" />
            <Row label="App"><span className="st-meta">CodeBreeder</span></Row>
          </div>

          <div style={{ height:24 }} />
        </div>
      </div>

      {/* Confirm modals (bookmarks / wrong / all) */}
      {confirm && (
        <Modal
          title={CONFIRM_CFG[confirm].title}
          body={CONFIRM_CFG[confirm].body}
          confirmLabel={confirm === "all" ? "Reset everything" : "Clear"}
          confirmClass={confirm === "all" ? "" : "blue"}
          onConfirm={() => doConfirm(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </>
  );
}
