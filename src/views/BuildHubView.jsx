import { Trophy, Swords, FolderOpen } from "lucide-react";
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
        <div className="skel-line" style={{ width:"40%", height:14, borderRadius:6 }} />
        <div className="skel-line" style={{ width:"85%", height:10, borderRadius:5 }} />
        <div className="skel-line" style={{ width:"65%", height:10, borderRadius:5 }} />
      </div>
    </div>
  );
}

export default function BuildHubView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings, onGoProjectIdeas, onGoChallenges, onGoRobotBattle }) {
  const ready = useMountDelay();
  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
      <TopBar title="Build" onBack={onBack} isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings} shareText="Building with CodeBreeder! #CodeBreeder" />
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
              Apply your skills — tackle real coding challenges and compete against the robot.
            </p>
            <HubCard isDark={isDark} icon={<Trophy     size={22} color="#f59e0b" />} title="Challenges"    description="Star-rated coding tasks. Read the brief, fill in the blanks, build something real." color="#f59e0b" onClick={onGoChallenges}  />
            <HubCard isDark={isDark} icon={<Swords     size={22} color="#ef4444" />} title="Robot Battle"  description="Quiz or puzzle against an AI opponent on a timer. Beat the robot, earn coins."  color="#ef4444" onClick={onGoRobotBattle} />
            <HubCard isDark={isDark} icon={<FolderOpen size={22} color="#22c55e" />} title="Project Ideas" description="50+ hand-picked project ideas matched to your current level and stack."         color="#22c55e" onClick={onGoProjectIdeas} />
          </>
        )}
      </div>
    </div>
  );
}
