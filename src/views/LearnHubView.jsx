import { BookOpen, CreditCard, BookMarked } from "lucide-react";
import TopBar from "../components/TopBar";
import { useMountDelay } from "../hooks/useMountDelay";

function HubCard({ icon, title, description, color, onClick, badge, isDark }) {
  return (
    <button onClick={onClick} style={{
      display:"flex", alignItems:"center", gap:16, width:"100%", padding:"18px 18px",
      marginBottom:10, borderRadius:16, textAlign:"left",
      border:`1.5px solid ${color}28`, background:`${color}0a`,
      cursor:"pointer", transition:"all .18s",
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
        <div className="skel-line" style={{ width:"45%", height:14, borderRadius:6 }} />
        <div className="skel-line" style={{ width:"75%", height:10, borderRadius:5 }} />
        <div className="skel-line" style={{ width:"55%", height:10, borderRadius:5 }} />
      </div>
    </div>
  );
}

export default function LearnHubView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings, onGoTutorials, onGoFlashcards, onGoStudyGuide }) {
  const ready = useMountDelay();
  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
      <TopBar title="Learn" onBack={onBack} isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings} shareText="Learning with CodeBreeder! #CodeBreeder" />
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
              Build understanding from the ground up — structured lessons, cards, and AI guides.
            </p>
            <HubCard isDark={isDark} icon={<BookOpen   size={22} color="#4a7cf7" />} title="Tutorials"   description="Structured lessons with examples, tables, and code. Learn topics step by step." color="#4a7cf7" onClick={onGoTutorials}  />
            <HubCard isDark={isDark} icon={<CreditCard size={22} color="#a78bfa" />} title="Flashcards"  description="Drill key concepts with spaced-repetition style card sessions."                color="#a78bfa" onClick={onGoFlashcards} />
            <HubCard isDark={isDark} icon={<BookMarked size={22} color="#22c55e" />} title="Study Guide" description="AI-generated topic breakdowns — concepts, pitfalls, and practice tips."       color="#22c55e" onClick={onGoStudyGuide} />
          </>
        )}
      </div>
    </div>
  );
}
