/**
 * ProjectIdeasView.jsx
 * Fixes:
 *  - Wraps in <div className="app"> so frame/border/sizing stays intact
 *  - Uses isDark/onToggleDark (correct TopBar props)
 *  - onBack wired to TopBar's onBack (not a custom left prop)
 *  - Stack tabs use STACK_ORDER + StackIcon — same order/icons as LandingView
 *  - onGoHome wired for logo home button
 */
import { useState } from "react";
import { ChevronDown, ChevronUp, Clock, Layers, Wrench } from "lucide-react";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import TopBar from "../components/TopBar";
import { StackIcon, STACK_ORDER, STACK_META } from "../components/StackIcons";
import projectIdeas from "../data/shared/projectIdeas";
import { useMountDelay } from "../hooks/useMountDelay";
import { SkeletonList } from "../components/Skeleton";

const LEVEL_ORDER = ["Beginner", "Advanced", "Pro"];
const LEVEL_META  = {
  Beginner: { badge: <FaSeedling size={11}/>, color: "#22c55e", bg: "rgba(34,197,94,.12)"  },
  Advanced: { badge: <FaBolt size={11}/>,    color: "#f59e0b", bg: "rgba(245,158,11,.12)" },
  Pro:      { badge: <FaFire size={11}/>,    color: "#ef4444", bg: "rgba(239,68,68,.12)"  },
};
const DIFF_LABELS = ["","Very Easy","Easy","Medium","Hard","Expert"];

function DiffDots({ value }) {
  const colors = ["#22c55e","#22c55e","#f59e0b","#f59e0b","#ef4444"];
  return (
    <div style={{ display:"flex", gap:3, alignItems:"center" }}>
      {[1,2,3,4,5].map(i => (
        <div key={i} style={{ width:7, height:7, borderRadius:"50%",
          background: i <= value ? colors[i-1] : "rgba(255,255,255,.1)" }} />
      ))}
      <span style={{ fontSize:10, color:"#6b7280", marginLeft:2 }}>{DIFF_LABELS[value]}</span>
    </div>
  );
}

function SkillPill({ label }) {
  return (
    <span style={{ display:"inline-block", padding:"2px 8px", borderRadius:999,
      background:"rgba(255,255,255,.07)", border:"1px solid rgba(255,255,255,.1)",
      fontSize:10, color:"#9ba3af", whiteSpace:"nowrap" }}>{label}</span>
  );
}

function ProjectCard({ project, accentColor }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="pi-card" style={{ cursor:"pointer", padding:"16px 16px 14px", position:"relative", overflow:"hidden" }}
      onClick={() => setOpen(v => !v)}>
      <div style={{ position:"absolute", left:0, top:0, bottom:0, width:3,
        background: accentColor, borderRadius:"12px 0 0 12px", opacity:.7 }} />
      <div style={{ paddingLeft:10 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8, marginBottom:6 }}>
          <div className="pi-card-title" style={{ lineHeight:"1.3" }}>{project.title}</div>
          <div style={{ color:"#4b5563", flexShrink:0, marginTop:2 }}>
            {open ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
          </div>
        </div>
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:8, flexWrap:"wrap" }}>
          <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:11, color:"#6b7280" }}>
            <Clock size={11}/>{project.timeEst}
          </span>
          <DiffDots value={project.difficulty} />
        </div>
        <p className="pi-card-desc" style={{ marginBottom:10, lineHeight:"1.6" }}>{project.description}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
          {project.skills.map(s => <SkillPill key={s} label={s} />)}
        </div>
        {open && project.stretch && (
          <div style={{ marginTop:12, padding:"10px 12px", borderRadius:8,
            background:`${accentColor}18`, border:`1px solid ${accentColor}30` }}>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:".08em", color:accentColor, marginBottom:4 }}>
              ✦ STRETCH GOAL
            </div>
            <div style={{ fontSize:12, color:"#9ba3af", lineHeight:"1.55" }}>{project.stretch}</div>
          </div>
        )}
        {!open && project.stretch && (
          <div style={{ marginTop:6, fontSize:10, color:"#374151" }}>Expand for stretch goal →</div>
        )}
      </div>
    </div>
  );
}

export default function ProjectIdeasView({ isDark, onToggleDark, onBack, onGoHome, currentMode, onModeChange, onOpenSettings }) {
  // Map quiz difficulty → project level
  const DIFF_TO_LEVEL = { beginner: "Beginner", advanced: "Advanced", pro: "Pro" };
  // Only show stacks that exist in projectIdeas, in fixed order
  const availableStacks = STACK_ORDER.filter(s => projectIdeas.some(p => p.stack === s));
  const [activeStack, setActiveStack] = useState(availableStacks[0]);
  const [activeLevel, setActiveLevel] = useState(
    { beginner: "Beginner", advanced: "Advanced", pro: "Pro" }[currentMode] || "Beginner"
  );

  const ready = useMountDelay();
  const stackData = projectIdeas.find(s => s.stack === activeStack);
  const levelData = stackData?.levels.find(l => l.level === activeLevel);
  const accent    = STACK_META[activeStack]?.color || "#4d7cfe";
  const levelMeta = LEVEL_META[activeLevel];
  const count     = levelData?.projects?.length ?? 0;

  const availableLevels = LEVEL_ORDER.filter(l =>
    stackData?.levels.some(ld => ld.level === l)
  );

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
      <TopBar
        title="Project Ideas"
        isDark={isDark} onToggleDark={onToggleDark}
        onBack={onBack}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        mode={currentMode} onModeClick={(m) => {
          if (onModeChange) onModeChange(m);
          const lvl = { beginner: "Beginner", advanced: "Advanced", pro: "Pro" }[m];
          if (lvl) setActiveLevel(lvl);
        }}
        shareText="Check out these coding project ideas! #CodeBreeder"
      />

      {/* Full-page skeleton while !ready */}
      {!ready && (
        <div style={{ display:"flex", flexDirection:"column", gap:14, padding:"16px 18px" }}>
          <div className="skel-line" style={{ width:"60%", height:16, borderRadius:6 }} />
          <div className="skel-line" style={{ width:"80%", height:10, borderRadius:5 }} />
          {/* Stack icon row */}
          <div style={{ display:"flex", gap:6, paddingBottom:4 }}>
            {[0,60,120].map(d => (
              <div key={d} className="skel-badge" style={{ width:38, height:38, borderRadius:10, flexShrink:0, animationDelay:`${d}ms` }} />
            ))}
          </div>
          {/* Level tabs */}
          <div style={{ display:"flex", gap:6 }}>
            {[0,70,140].map(d => (
              <div key={d} className="skel-card" style={{ width:90, height:34, borderRadius:999, animationDelay:`${d}ms` }} />
            ))}
          </div>
          {/* Project cards */}
          {[0,60,120,180].map(d => (
            <div key={d} className="skel-card" style={{ height:90, flexDirection:"column", gap:10, alignItems:"flex-start", animationDelay:`${d}ms` }}>
              <div className="skel-line" style={{ width:"55%", height:13, borderRadius:5 }} />
              <div className="skel-line" style={{ width:"95%", height:9,  borderRadius:4 }} />
              <div className="skel-line" style={{ width:"70%", height:9,  borderRadius:4 }} />
            </div>
          ))}
        </div>
      )}

      <div className="pi-header" style={{ display: ready ? undefined : "none" }}>
        <div className="pi-title">What will you build next?</div>
        <div className="pi-subtitle">Real projects matched to your skill level — tap any card for the stretch goal.</div>

        {/* Stack tabs — icons in fixed order */}
        <div style={{ display:"flex", gap:6, flexWrap:"wrap", paddingBottom:14 }}>
          {availableStacks.map(s => {
            const active = s === activeStack;
            const col    = STACK_META[s]?.color || "#4d7cfe";
            return (
              <button
                key={s}
                onClick={() => {
                  setActiveStack(s);
                  const first = LEVEL_ORDER.find(l => projectIdeas.find(p => p.stack === s)?.levels.some(ld => ld.level === l));
                  setActiveLevel(first || "Beginner");
                }}
                title={s}
                aria-label={s}
                style={{
                  display:"flex", alignItems:"center", justifyContent:"center",
                  width:38, height:38, borderRadius:10,
                  border:`1.5px solid ${active ? col : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)")}`,
                  background: active ? `${col}22` : "transparent",
                  cursor:"pointer", transition:"all .18s",
                  boxShadow: active ? `0 0 0 1px ${col}44` : "none",
                }}
              >
                <StackIcon stack={s} size={20} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Level tabs */}
      <div style={{ display: ready ? "flex" : "none", gap:6, padding:"0 14px 10px", borderBottom:`1px solid ${isDark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.07)"}` }}>
        {availableLevels.map(lvl => {
          const m = LEVEL_META[lvl];
          const active = activeLevel === lvl;
          return (
            <button key={lvl} onClick={() => {
                setActiveLevel(lvl);
                const modeMap = { Beginner:"beginner", Advanced:"advanced", Pro:"pro" };
                if (onModeChange) onModeChange(modeMap[lvl]);
              }}
              style={{ display:"flex", alignItems:"center", gap:5, padding:"6px 14px", borderRadius:999,
                border:`1.5px solid ${active ? m.color : (isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.1)")}`,
                background: active ? m.bg : "transparent",
                color: active ? m.color : (isDark ? "#6b7280" : "#9ba3af"),
                fontSize:12, fontWeight: active ? 700 : 500, cursor:"pointer", transition:"all .18s" }}>
              {m.badge} {lvl}
            </button>
          );
        })}
      </div>

      {/* Tagline row */}
      {ready && levelData && (
        <div style={{ padding:"10px 14px 4px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ fontSize:11.5, color:"#4b5563", fontStyle:"italic", flex:1 }}>
            &ldquo;{levelData.tagline}&rdquo;
          </div>
          <div style={{ fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:999,
            background:levelMeta.bg, color:levelMeta.color, flexShrink:0, marginLeft:10 }}>
            {count} project{count !== 1 ? "s" : ""}
          </div>
        </div>
      )}

      {/* Cards */}
      {ready && (
        <div className="pi-scroll" style={{ paddingTop:8 }}>
          {count > 0 ? (
            levelData.projects.map(p => <ProjectCard key={p.title} project={p} accentColor={accent}/>)
          ) : (
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center",
              justifyContent:"center", height:180, gap:8, color:"#4b5563" }}>
              <div style={{ color:"#4b5563" }}><Wrench size={32}/></div>
              <div style={{ fontSize:13 }}>More projects coming soon for this level!</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
