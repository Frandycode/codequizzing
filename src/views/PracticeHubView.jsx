import { Zap, FileText, Puzzle } from "lucide-react";
import TopBar from "../components/TopBar";
import { useMountDelay } from "../hooks/useMountDelay";

function HubCard({ icon, title, description, color, onClick, badge, comingSoon, isDark }) {
  return (
    <button onClick={comingSoon ? undefined : onClick} disabled={comingSoon} style={{
      display:"flex", alignItems:"center", gap:16, width:"100%", padding:"18px 18px",
      marginBottom:10, borderRadius:16, textAlign:"left",
      border:`1.5px solid ${color}${comingSoon?"18":"28"}`,
      background: comingSoon ? "transparent" : `${color}0a`,
      cursor: comingSoon ? "not-allowed" : "pointer",
      opacity: comingSoon ? 0.55 : 1, transition:"all .18s",
    }}>
      <div style={{ width:48, height:48, borderRadius:14, flexShrink:0, background:`${color}18`, border:`1.5px solid ${color}33`, display:"flex", alignItems:"center", justifyContent:"center" }}>
        {icon}
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3 }}>
          <span style={{ fontSize:15, fontWeight:700, color: isDark ? "#e2e4e9" : "#181a22" }}>{title}</span>
          {badge && <span style={{ fontSize:10, fontWeight:700, padding:"1px 7px", borderRadius:999, background:`${color}22`, color, letterSpacing:".05em" }}>{badge}</span>}
        </div>
        <div style={{ fontSize:12.5, color:"#6b7280", lineHeight:1.45 }}>{description}</div>
      </div>
    </button>
  );
}

function SkeletonHubCard({ delay = 0 }) {
  return (
    <div className="skel-card" style={{ height:84, marginBottom:10, animationDelay:`${delay}ms` }}>
      <div className="skel-badge" style={{ width:48, height:48, borderRadius:14, flexShrink:0 }} />
      <div style={{ flex:1, display:"flex", flexDirection:"column", gap:8 }}>
        <div className="skel-line" style={{ width:"35%", height:14, borderRadius:6 }} />
        <div className="skel-line" style={{ width:"80%", height:10, borderRadius:5 }} />
        <div className="skel-line" style={{ width:"60%", height:10, borderRadius:5 }} />
      </div>
    </div>
  );
}

export default function PracticeHubView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings, onGoQuiz, onGoTest, onGoPuzzle }) {
  const ready = useMountDelay();
  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
      <TopBar title="Practice" onBack={onBack} isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings} shareText="Practicing on CodeBreeder! #CodeBreeder" />
      <div style={{ flex:1, overflowY:"auto", padding:"18px 16px 24px" }}>
        {!ready ? (
          <>
            <div className="skel-line" style={{ width:"80%", height:11, borderRadius:5, marginBottom:20 }} />
            <SkeletonHubCard delay={0} />
            <SkeletonHubCard delay={60} />
            <SkeletonHubCard delay={120} />
          </>
        ) : (
          <>
            <p style={{ fontSize:13, color:"#6b7280", marginBottom:20, lineHeight:1.5 }}>
              Test what you know — multiple choice, fill-in-the-blank, and code puzzles.
            </p>
            <HubCard isDark={isDark} icon={<Zap      size={22} color="#c9a84c" />} title="Quiz"   description="Multiple choice questions across all stacks and difficulty levels." color="#c9a84c" onClick={onGoQuiz} />
            <HubCard isDark={isDark} icon={<FileText size={22} color="#4a7cf7" />} title="Test"   description="Fill-in-the-blank questions grouped by topic. Prove recall, not just recognition." color="#4a7cf7" onClick={onGoTest} />
            <HubCard isDark={isDark} icon={<Puzzle   size={22} color="#a78bfa" />} title="Puzzle" description="Assemble code snippets in the right order. Available inside Tutorial lessons." color="#a78bfa" badge="In tutorials" onClick={onGoPuzzle} />
          </>
        )}
      </div>
    </div>
  );
}
