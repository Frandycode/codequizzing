/**
 * ResetProgressSheet.jsx
 * Two-tab reset sheet: Quiz Progress | Tutorial Progress
 */
import { useState, useMemo, useRef } from "react";
import { ChevronLeft, RotateCcw, AlertTriangle } from "lucide-react";
import { FaSeedling, FaBolt, FaFire, FaFlask, FaPuzzlePiece } from "react-icons/fa";
import { StackIcon, STACK_ORDER, STACK_META } from "./StackIcons";
import { loadProgress, clearSelectedProgress } from "../utils/storage";
import { loadTutorialProgress, clearTutorialLesson } from "../utils/tutorialStorage";
import quizLibrary from "../data/quizLibrary";
import tutorialLibrary from "../data/tutorialLibrary";

const LEVELS = [
  { id:"beginner", label:"Beginner", Icon:FaSeedling, color:"#22c55e" },
  { id:"advanced", label:"Advanced", Icon:FaBolt,     color:"#f59e0b" },
  { id:"pro",      label:"Pro",      Icon:FaFire,     color:"#ef4444" },
];

function detectLevel(topicName) {
  if (!topicName) return null;
  const n = topicName.toLowerCase();
  if (n.includes("beginner")) return "beginner";
  if (n.includes("advanced")) return "advanced";
  if (n.includes("pro"))      return "pro";
  return null;
}

const AVAILABLE_STACKS = STACK_ORDER.filter(s => quizLibrary.some(t => t.stack === s));
const TUT_STACKS       = STACK_ORDER.filter(s => tutorialLibrary.some(l => l.stack === s));

function StackPill({ stack, active, isDark, onClick }) {
  const col = STACK_META[stack]?.color || "#4a7cf7";
  return (
    <button onClick={onClick} title={stack} style={{ display:"flex", alignItems:"center", justifyContent:"center", width:34, height:34, borderRadius:9, flexShrink:0, border:`1.5px solid ${active ? col : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)")}`, background: active ? `${col}22` : "transparent", boxShadow: active ? `0 0 0 1px ${col}33` : "none", cursor:"pointer", transition:"all .15s" }}>
      <StackIcon stack={stack} size={17} />
    </button>
  );
}

function AllPill({ active, isDark, onClick }) {
  return (
    <button onClick={onClick} style={{ padding:"5px 13px", borderRadius:999, cursor:"pointer", fontSize:12, fontWeight: active ? 700 : 500, border:`1.5px solid ${active ? "#c9a84c" : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)")}`, background: active ? "rgba(201,168,76,.12)" : "transparent", color: active ? "#c9a84c" : (isDark ? "#6b7280" : "#9ba3af"), transition:"all .15s" }}>
      All
    </button>
  );
}

// ── Quiz tab ──────────────────────────────────────────────────────────────────
function QuizTab({ isDark, onSuccess, onClose }) {
  const [selStack,   setSelStack]   = useState(null);
  const [selLevel,   setSelLevel]   = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [tick,       setTick]       = useState(0);

  const progress = useMemo(() => loadProgress(), [tick]);

  const matching = useMemo(() => quizLibrary.filter(t => {
    const rec = progress[t.id];
    if (!rec || !rec.attempts) return false;
    if (selStack && t.stack !== selStack) return false;
    if (selLevel && detectLevel(t.topic) !== selLevel) return false;
    return true;
  }), [progress, selStack, selLevel]);

  const topicCount  = matching.length;
  const recordCount = matching.reduce((s, t) => s + (progress[t.id]?.attempts || 0), 0);
  const xpCount     = matching.reduce((s, t) => s + (progress[t.id]?.totalXP   || 0), 0);

  const doConfirm = () => {
    clearSelectedProgress(matching.map(t => t.id));
    setTick(x => x + 1);
    setConfirming(false);
    const lbl = selStack && selLevel ? `${selStack} — ${selLevel}` : selStack ? `All ${selStack}` : selLevel ? `All ${selLevel}` : "All quiz progress";
    onSuccess(`Cleared: ${lbl}`);
    onClose();
  };

  return (
    <div style={{ padding:"14px 16px 32px" }}>
      <SectionLabel isDark={isDark}>Subject</SectionLabel>
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:14 }}>
        <AllPill active={!selStack} isDark={isDark} onClick={() => setSelStack(null)} />
        {AVAILABLE_STACKS.map(s => <StackPill key={s} stack={s} active={selStack===s} isDark={isDark} onClick={() => setSelStack(selStack===s ? null : s)} />)}
      </div>

      <SectionLabel isDark={isDark}>Level</SectionLabel>
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:18 }}>
        <AllPill active={!selLevel} isDark={isDark} onClick={() => setSelLevel(null)} />
        {LEVELS.map(({ id, label, Icon, color }) => {
          const active = selLevel === id;
          return <button key={id} onClick={() => setSelLevel(active ? null : id)} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 13px", borderRadius:999, cursor:"pointer", fontSize:12, fontWeight: active ? 700 : 500, border:`1.5px solid ${active ? color : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)")}`, background: active ? `${color}18` : "transparent", color: active ? color : (isDark ? "#6b7280" : "#9ba3af"), transition:"all .15s" }}><Icon size={11} /> {label}</button>;
        })}
      </div>

      <div style={{ fontSize:10, fontWeight:700, letterSpacing:".07em", color:"#6b7280", textTransform:"uppercase", marginBottom:8, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span>Will be cleared</span>
        {topicCount > 0 && <span style={{ color:"#ef4444", fontSize:11, fontWeight:600, textTransform:"none", letterSpacing:0 }}>{topicCount} topic{topicCount!==1?"s":""} · {recordCount} session{recordCount!==1?"s":""} · {xpCount} XP</span>}
      </div>
      <div style={{ background: isDark ? "rgba(255,255,255,.03)" : "#fff", border:`1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`, borderRadius:12, overflow:"hidden", marginBottom:18, minHeight:52 }}>
        {matching.length === 0
          ? <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"20px 16px", color: isDark ? "#374151" : "#9ba3af", fontSize:12 }}>No recorded progress matches.</div>
          : matching.map((t, i) => {
              const rec = progress[t.id];
              const col = STACK_META[t.stack]?.color || "#4a7cf7";
              const lvl = detectLevel(t.topic);
              const lvlColor = lvl==="beginner" ? "#22c55e" : lvl==="advanced" ? "#f59e0b" : lvl==="pro" ? "#ef4444" : "#6b7280";
              return (
                <div key={t.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 14px", borderBottom: i < matching.length-1 ? `1px solid ${isDark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.06)"}` : "none" }}>
                  <div style={{ width:3, height:28, borderRadius:2, background:col, flexShrink:0 }} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:12, fontWeight:600, color: isDark ? "#d1d5db" : "#374151", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                      <span style={{ color:col, fontWeight:700, fontSize:10, textTransform:"uppercase", letterSpacing:".05em", marginRight:5 }}>{t.stack}</span>
                      {t.topic.replace(new RegExp(`^${t.stack}\\s*[—-]\\s*`),"") }
                    </div>
                    <div style={{ display:"flex", gap:8, marginTop:2 }}>
                      {lvl && <span style={{ fontSize:10, color:lvlColor, fontWeight:600, textTransform:"capitalize" }}>{lvl}</span>}
                      <span style={{ fontSize:10, color: isDark ? "#4b5563" : "#9ba3af" }}>{rec.attempts} session{rec.attempts!==1?"s":""} · Best {rec.bestPct}% · {rec.totalXP} XP</span>
                    </div>
                  </div>
                </div>
              );
            })
        }
      </div>

      <ConfirmDelete
        isDark={isDark}
        confirming={confirming}
        disabled={topicCount === 0}
        label={topicCount === 0 ? "No progress to clear" : `Clear ${topicCount} topic${topicCount!==1?"s":""}`}
        body={`Removing ${recordCount} session${recordCount!==1?"s":""} and ${xpCount} XP across ${topicCount} topic${topicCount!==1?"s":""}.`}
        onRequest={() => setConfirming(true)}
        onCancel={() => setConfirming(false)}
        onConfirm={doConfirm}
        confirmLabel={`Yes, clear ${topicCount} topic${topicCount!==1?"s":""}`}
      />
    </div>
  );
}

// ── Tutorial tab ──────────────────────────────────────────────────────────────
function TutorialTab({ isDark, onSuccess, onClose }) {
  const [selStack,   setSelStack]   = useState(null);
  const [selLevel,   setSelLevel]   = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [tick,       setTick]       = useState(0);

  const progress = useMemo(() => loadTutorialProgress(), [tick]);

  const matching = useMemo(() => tutorialLibrary.filter(l => {
    const rec = progress[l.id];
    if (!rec || (!rec.testPassed && !rec.puzzlePassed)) return false;
    if (selStack && l.stack !== selStack) return false;
    if (selLevel && l.level !== selLevel) return false;
    return true;
  }), [progress, selStack, selLevel]);

  const lessonCount = matching.length;
  const quizCount   = matching.filter(l => progress[l.id]?.testPassed).length;
  const puzzCount   = matching.filter(l => progress[l.id]?.puzzlePassed).length;

  const doConfirm = () => {
    matching.forEach(l => clearTutorialLesson(l.id));
    setTick(x => x + 1);
    setConfirming(false);
    const lbl = selStack && selLevel ? `${selStack} ${selLevel} tutorials` : selStack ? `All ${selStack} tutorials` : selLevel ? `All ${selLevel} tutorials` : "All tutorial progress";
    onSuccess(`Cleared: ${lbl}`);
    onClose();
  };

  return (
    <div style={{ padding:"14px 16px 32px" }}>
      <SectionLabel isDark={isDark}>Subject</SectionLabel>
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:14 }}>
        <AllPill active={!selStack} isDark={isDark} onClick={() => setSelStack(null)} />
        {TUT_STACKS.map(s => <StackPill key={s} stack={s} active={selStack===s} isDark={isDark} onClick={() => setSelStack(selStack===s ? null : s)} />)}
      </div>

      <SectionLabel isDark={isDark}>Level</SectionLabel>
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:18 }}>
        <AllPill active={!selLevel} isDark={isDark} onClick={() => setSelLevel(null)} />
        {LEVELS.map(({ id, label, Icon, color }) => {
          const active = selLevel === id;
          return <button key={id} onClick={() => setSelLevel(active ? null : id)} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 13px", borderRadius:999, cursor:"pointer", fontSize:12, fontWeight: active ? 700 : 500, border:`1.5px solid ${active ? color : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)")}`, background: active ? `${color}18` : "transparent", color: active ? color : (isDark ? "#6b7280" : "#9ba3af"), transition:"all .15s" }}><Icon size={11} /> {label}</button>;
        })}
      </div>

      <div style={{ fontSize:10, fontWeight:700, letterSpacing:".07em", color:"#6b7280", textTransform:"uppercase", marginBottom:8, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span>Will be cleared</span>
        {lessonCount > 0 && <span style={{ color:"#ef4444", fontSize:11, fontWeight:600, textTransform:"none", letterSpacing:0 }}>{lessonCount} lesson{lessonCount!==1?"s":""}</span>}
      </div>
      <div style={{ background: isDark ? "rgba(255,255,255,.03)" : "#fff", border:`1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`, borderRadius:12, overflow:"hidden", marginBottom:18, minHeight:52 }}>
        {matching.length === 0
          ? <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"20px 16px", color: isDark ? "#374151" : "#9ba3af", fontSize:12 }}>No tutorial progress matches.</div>
          : matching.map((l, i) => {
              const rec = progress[l.id];
              const col = STACK_META[l.stack]?.color || "#4a7cf7";
              const lvlColor = l.level==="beginner" ? "#22c55e" : l.level==="advanced" ? "#f59e0b" : "#ef4444";
              return (
                <div key={l.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 14px", borderBottom: i < matching.length-1 ? `1px solid ${isDark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.06)"}` : "none" }}>
                  <div style={{ width:3, height:28, borderRadius:2, background:col, flexShrink:0 }} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:12, fontWeight:600, color: isDark ? "#d1d5db" : "#374151", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                      <span style={{ color:col, fontWeight:700, fontSize:10, textTransform:"uppercase", letterSpacing:".05em", marginRight:5 }}>{l.stack}</span>
                      {l.title}
                    </div>
                    <div style={{ display:"flex", gap:8, marginTop:2, alignItems:"center" }}>
                      <span style={{ fontSize:10, color:lvlColor, fontWeight:600, textTransform:"capitalize" }}>{l.level}</span>
                      {rec.testPassed   && <span style={{ fontSize:10, color:"#4a7cf7", display:"flex", alignItems:"center", gap:3 }}><FaFlask size={9}/> Quiz ✓</span>}
                      {rec.puzzlePassed && <span style={{ fontSize:10, color:"#a78bfa", display:"flex", alignItems:"center", gap:3 }}><FaPuzzlePiece size={9}/> Puzzle ✓</span>}
                    </div>
                  </div>
                </div>
              );
            })
        }
      </div>

      <ConfirmDelete
        isDark={isDark}
        confirming={confirming}
        disabled={lessonCount === 0}
        label={lessonCount === 0 ? "No progress to clear" : `Clear ${lessonCount} lesson${lessonCount!==1?"s":""}`}
        body={`Clearing ${quizCount} quiz and ${puzzCount} puzzle completion${puzzCount!==1?"s":""} across ${lessonCount} lesson${lessonCount!==1?"s":""}.`}
        onRequest={() => setConfirming(true)}
        onCancel={() => setConfirming(false)}
        onConfirm={doConfirm}
        confirmLabel={`Yes, clear ${lessonCount} lesson${lessonCount!==1?"s":""}`}
      />
    </div>
  );
}

// ── Shared helpers ────────────────────────────────────────────────────────────
function SectionLabel({ isDark, children }) {
  return <div style={{ fontSize:10, fontWeight:700, letterSpacing:".07em", color:"#6b7280", textTransform:"uppercase", marginBottom:8 }}>{children}</div>;
}

function ConfirmDelete({ isDark, confirming, disabled, label, body, onRequest, onCancel, onConfirm, confirmLabel }) {
  if (!confirming) {
    return (
      <button disabled={disabled} onClick={onRequest} style={{ width:"100%", padding:"12px 0", borderRadius:10, border:`1.5px solid ${!disabled ? "#ef4444" : (isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.1)")}`, background: !disabled ? "rgba(239,68,68,.1)" : "transparent", color: !disabled ? "#ef4444" : (isDark ? "#374151" : "#9ba3af"), fontSize:13, fontWeight:700, cursor: !disabled ? "pointer" : "not-allowed", display:"flex", alignItems:"center", justifyContent:"center", gap:7, transition:"all .15s" }}>
        <RotateCcw size={14} /> {label}
      </button>
    );
  }
  return (
    <div style={{ background: isDark ? "rgba(239,68,68,.08)" : "rgba(239,68,68,.06)", border:"1.5px solid rgba(239,68,68,.35)", borderRadius:12, padding:"16px" }}>
      <div style={{ display:"flex", gap:8, marginBottom:10 }}>
        <AlertTriangle size={16} color="#ef4444" style={{ flexShrink:0, marginTop:1 }} />
        <div>
          <div style={{ fontSize:13, fontWeight:700, color: isDark ? "#f87171" : "#dc2626", marginBottom:4 }}>This cannot be undone</div>
          <div style={{ fontSize:12, color: isDark ? "#9ba3af" : "#6b7280", lineHeight:"1.5" }}>{body}</div>
        </div>
      </div>
      <div style={{ display:"flex", gap:8 }}>
        <button onClick={onCancel} style={{ flex:1, padding:"9px 0", borderRadius:8, border:`1px solid ${isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)"}`, background:"transparent", color: isDark ? "#9ba3af" : "#6b7280", fontSize:13, fontWeight:600, cursor:"pointer" }}>Cancel</button>
        <button onClick={onConfirm} style={{ flex:2, padding:"9px 0", borderRadius:8, border:"none", background:"#ef4444", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", boxShadow:"0 2px 8px rgba(239,68,68,.4)" }}>{confirmLabel}</button>
      </div>
    </div>
  );
}

// ── Main sheet ────────────────────────────────────────────────────────────────
export default function ResetProgressSheet({ isDark, onClose, onSuccess }) {
  const [tab, setTab] = useState("quiz");
  const backdropRef   = useRef(null);
  const dragStart     = useRef(null);

  return (
    <>
      <div ref={backdropRef} onClick={e => { if (e.target === backdropRef.current) onClose(); }} style={{ position:"fixed", inset:0, zIndex:502, background:"rgba(0,0,0,.4)", backdropFilter:"blur(3px)" }} />
      <div onPointerDown={e => { dragStart.current = e.clientY; }} onPointerUp={e => { if (e.clientY - dragStart.current > 60) onClose(); dragStart.current = null; }} style={{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:680, height:"80vh", background: isDark ? "#161920" : "#f4f5f9", border:`1px solid ${isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)"}`, borderRadius:"18px 18px 0 0", boxShadow:"0 -12px 50px rgba(0,0,0,.6)", zIndex:503, display:"flex", flexDirection:"column", animation:"stSheetUp .22s cubic-bezier(.25,.46,.45,.94)" }}>

        {/* Drag handle */}
        <div style={{ display:"flex", justifyContent:"center", padding:"10px 0 4px" }}>
          <div style={{ width:36, height:4, borderRadius:2, background: isDark ? "rgba(255,255,255,.15)" : "rgba(0,0,0,.15)" }} />
        </div>

        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 14px 0", flexShrink:0 }}>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", padding:4, color: isDark ? "#9ba3af" : "#6b7280", borderRadius:6, display:"flex", alignItems:"center" }}>
            <ChevronLeft size={18} />
          </button>
          <span style={{ fontSize:14, fontWeight:700, color: isDark ? "#e5e7eb" : "#181a22" }}>Reset Progress</span>
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", padding:"8px 16px 0", flexShrink:0, borderBottom:`1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}` }}>
          {[["quiz","Quiz Progress"],["tutorials","Tutorial Progress"]].map(([id, lbl]) => (
            <button key={id} onClick={() => setTab(id)} style={{ flex:1, padding:"9px 0", fontSize:13, fontWeight: tab===id ? 700 : 500, color: tab===id ? "#c9a84c" : (isDark ? "#6b7280" : "#9ba3af"), background:"transparent", border:"none", borderBottom:`2px solid ${tab===id ? "#c9a84c" : "transparent"}`, cursor:"pointer", transition:"all .15s", marginBottom:-1 }}>
              {lbl}
            </button>
          ))}
        </div>

        {/* Scrollable body */}
        <div style={{ flex:1, overflowY:"auto" }}>
          {tab === "quiz"
            ? <QuizTab     isDark={isDark} onSuccess={onSuccess} onClose={onClose} />
            : <TutorialTab isDark={isDark} onSuccess={onSuccess} onClose={onClose} />
          }
        </div>
      </div>
    </>
  );
}
