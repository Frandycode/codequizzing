/**
 * HomeView.jsx — Entry screen.
 * Header: greeting + XP snapshot (always visible)
 * Tabs: Where to? (default) · Continue · Recommended
 */
import { useState, useEffect } from "react";
import { FaLaptopCode, FaFire } from "react-icons/fa";
import { FaExclamation } from "react-icons/fa6";
import { GiChessPawn, GiChessKnight, GiChessBishop, GiChessRook, GiChessQueen, GiChessKing } from "react-icons/gi";
import { PiHandWaving } from "react-icons/pi";
import { ChevronRight, BookOpen, Zap, Trophy, BarChart2 } from "lucide-react";
import { loadUsername, saveUsername, loadAvatar, saveAvatar, loadStreak, touchStreak, loadLastSession, loadProgress, loadBookmarks } from "../utils/storage";
import AvatarIcon, { AVATARS, DEFAULT_AVATAR } from "../components/AvatarIcon";
import { useMountDelay } from "../hooks/useMountDelay";
import { SkeletonHero } from "../components/Skeleton";
import { loadWrongIds } from "../utils/flashcards";
import quizLibrary from "../data/quizLibrary";
import { MODES } from "../data/shared/constants";
import { computeRankData } from "../utils/rank";
import TopBar from "../components/TopBar";
import SettingsSheet from "../components/SettingsSheet";

const RANK_ICONS = { pawn: GiChessPawn, knight: GiChessKnight, bishop: GiChessBishop, rook: GiChessRook, queen: GiChessQueen, king: GiChessKing };

function getGreeting() { const h = new Date().getHours(); if (h < 12) return "Good morning"; if (h < 18) return "Good afternoon"; return "Good evening"; }
function formatDate() { return new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); }

function buildRecommendation() {
  const wrong = Object.keys(loadWrongIds()).length;
  const bm = loadBookmarks().size;
  const streak = loadStreak();
  const allProg = loadProgress();
  const untouched = [...new Set(quizLibrary.filter(t => !allProg[t.id]?.attempts).map(t => t.stack))];
  if (wrong >= 5)        return { type:"wrong",     text:`You have ${wrong} growth-area cards to drill — a quick session could lock them in.`,     cta:"Drill now"    };
  if (bm >= 3)           return { type:"bookmarks",  text:`${bm} bookmarked questions are waiting. Review them before they fade.`,                 cta:"Review cards" };
  if (!streak.count)     return { type:"streak",     text:"Start a session today to kick off your streak — consistency is everything.",            cta:"Begin"        };
  if (untouched.length)  return { type:"explore",    text:`You haven't touched ${untouched[0]} yet — now's a good time to explore.`,               cta:"Explore"      };
  return                        { type:"xp",         text:"Keep the momentum going — every session adds XP and sharpens your edge.",                cta:"Start quiz"   };
}

function NamePrompt({ onSave, onSkip, isDark = true }) {
  const [val,      setVal]      = useState("");
  // Pick 5 random avatars once per mount — reshuffles every time popup opens
  const [pool]                  = useState(() => {
    const shuffled = [...AVATARS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 5);
  });
  const [avatarId, setAvatarId] = useState(() => pool[0]?.id || DEFAULT_AVATAR);
  const av = pool.find(a => a.id === avatarId) || pool[0];
  return (
    <div className="np-overlay">
      <div className="np-card">
        <div className="np-icon"><FaLaptopCode size={28} color="#c9a84c" /></div>
        <h2 className="np-title">What should we call you?</h2>
        <p className="np-sub">Pick a name and avatar to personalise your experience.</p>
        <input className="np-input" placeholder="Your name…" value={val} maxLength={32}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && val.trim()) onSave(val.trim(), avatarId); }} autoFocus />
        {/* Avatar grid */}
        <div style={{ display:"flex", gap:10, justifyContent:"center", margin:"14px 0 4px" }}>
          {pool.map(a => {
            const active = a.id === avatarId;
            const color  = (!isDark && a.colorLight) ? a.colorLight : a.color;
            return (
              <button key={a.id} onClick={() => setAvatarId(a.id)} title={a.label} style={{
                width:44, height:44, borderRadius:12, border:`2px solid ${active ? color : "rgba(255,255,255,.12)"}`,
                background: active ? `${color}22` : "transparent",
                display:"flex", alignItems:"center", justifyContent:"center",
                cursor:"pointer", transition:"all .15s",
                boxShadow: active ? `0 0 0 2px ${color}44` : "none",
              }}>
                <a.Icon size={22} color={color} />
              </button>
            );
          })}
        </div>
        <div style={{ fontSize:11, color: av.color, fontWeight:700, textAlign:"center", marginBottom:12, letterSpacing:".04em", textTransform:"uppercase" }}>
          {av.label}
        </div>
        <button className="np-save-btn" disabled={!val.trim()} onClick={() => onSave(val.trim(), avatarId)}>
          Let's go
        </button>
        <button className="np-skip" onClick={onSkip}>Skip — add later in Settings</button>
      </div>
    </div>
  );
}

function SectionCard({ icon, label, description, color, onClick }) {
  return (
    <button className="home-section-card" onClick={onClick}>
      <div className="home-section-card-icon" style={{ background:`${color}18`, border:`1.5px solid ${color}30` }}>{icon}</div>
      <div className="home-section-card-body">
        <div className="home-section-card-label">{label}</div>
        <div className="home-section-card-desc">{description}</div>
      </div>
      <ChevronRight size={16} color={color} style={{ flexShrink:0, opacity:.6 }} />
    </button>
  );
}

export default function HomeView({ isDark, onToggleDark, onGoLearn, onGoPractice, onGoBuild, onGoStatus, onGoFlashcards }) {
  const [username,     setUsername]   = useState(() => loadUsername());
  const [showPrompt,   setShowPrompt] = useState(() => !loadUsername());
  const ready = useMountDelay();
  const [showSettings, setShowSettings] = useState(false);
  const [streak,       setStreak]    = useState(() => loadStreak());
  const [activeTab,    setActiveTab] = useState("where");
  const [, forceUpdate] = useState(0);

  useEffect(() => { setStreak(touchStreak()); }, []);

  const allProg    = loadProgress();
  const totalXP    = Object.values(allProg).reduce((s,r) => s + (r.totalXP||0), 0);
  const rankData   = computeRankData();
  const xpLevel    = Math.floor(totalXP / 100);
  const xpInLevel  = totalXP % 100;
  const lastSess   = loadLastSession();
  const wrongCount = Object.keys(loadWrongIds()).length;
  const rec        = buildRecommendation();
  const attempted  = Object.keys(allProg).filter(k => allProg[k]?.attempts > 0).length;
  const RIcon      = RANK_ICONS[rankData.rank.id] || GiChessPawn;

  const TABS = [{ id:"where", label:"Where to?" }, { id:"continue", label:"Continue" }, { id:"rec", label:"Recommended" }];

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display:"flex", flexDirection:"column", position:"relative" }}>
      <TopBar title="CodeBreeder" onBack={() => {}} backDisabled isDark={isDark} onToggleDark={onToggleDark}
        isHome={true} shareText="Check out CodeBreeder! #CodeBreeder" onOpenSettings={() => setShowSettings(true)} />

      <div className="home-body" style={{ filter: showPrompt ? "blur(4px)" : "none", transition:"filter .3s", pointerEvents: showPrompt ? "none" : "auto" }}>
        {!ready && (
          <>
            <SkeletonHero />
            <div style={{ padding:"8px 18px 4px" }}>
              <div className="skel-line" style={{ height:3, borderRadius:2 }} />
            </div>
            <div style={{ display:"flex", gap:1, padding:"0 0 1px" }}>
              {[1,2,3].map(i => <div key={i} className="skel-line" style={{ flex:1, height:36, borderRadius:0, animationDelay:`${i*60}ms` }} />)}
            </div>
            <div style={{ padding:"12px 16px", display:"flex", flexDirection:"column", gap:10 }}>
              {[0,50,100,150].map(d => (
                <div key={d} className="skel-card" style={{ borderRadius:16, animationDelay:`${d}ms` }}>
                  <div className="skel-badge" style={{ width:46, height:46, borderRadius:13, flexShrink:0 }} />
                  <div style={{ flex:1, display:"flex", flexDirection:"column", gap:7 }}>
                    <div className="skel-line" style={{ width:"28%", height:13, borderRadius:5 }} />
                    <div className="skel-line" style={{ width:"72%", height:9, borderRadius:4 }} />
                  </div>
                  <div className="skel-chevron" />
                </div>
              ))}
            </div>
          </>
        )}
        {/* Hero */}
        <div className="home-hero" style={{ display: ready ? undefined : "none" }}>
          <div className="home-greeting">
            {username
              ? <>{getGreeting()}, {username} <FaExclamation size={16} color="#c9a84c" style={{display:"inline",verticalAlign:"middle"}} /></>
              : <>{getGreeting()} <PiHandWaving size={20} color="#c9a84c" style={{display:"inline",verticalAlign:"middle"}} /></>
            }
          </div>
          <div className="home-date">{formatDate()}</div>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:6, fontSize:12, color:"#6b7280" }}>
            <span>You are currently a</span>
            <span style={{ display:"inline-flex", alignItems:"center", gap:4, color:rankData.color, fontWeight:700, fontSize:12.5 }}>
              <RIcon size={15} /> {rankData.rank.label}
            </span>
            {rankData.nextRank && <span style={{ color:"#4b5563", fontSize:11 }}>· {rankData.xpToNext} XP to {rankData.nextRank.label}</span>}
          </div>
        </div>

        {/* XP snapshot */}
        <div className="home-snapshot" style={{ display: ready ? undefined : "none" }}>
          <div className="home-snap-item"><div className="home-snap-val" style={{color:"#c9a84c"}}>{totalXP.toLocaleString()}</div><div className="home-snap-label">Total XP</div></div>
          <div className="home-snap-divider" />
          <div className="home-snap-item"><div className="home-snap-val" style={{color:"#c9a84c"}}>Lv {xpLevel+1}</div><div className="home-snap-label">Level</div></div>
          <div className="home-snap-divider" />
          <div className="home-snap-item">
            <div className="home-snap-val" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:3 }}>
              <FaFire size={14} color={streak.count > 0 ? "#fb923c" : "#4b5563"} style={{marginRight:3}} />
              {streak.count > 0 ? streak.count : "–"}
            </div>
            <div className="home-snap-label">Day streak</div>
          </div>
          <div className="home-snap-divider" />
          <div className="home-snap-item"><div className="home-snap-val">{attempted}/{quizLibrary.length}</div><div className="home-snap-label">Topics done</div></div>
        </div>

        {/* XP bar */}
        <div style={{ padding:"0 18px 2px", display: ready ? undefined : "none" }}>
          <div className="xp-bar-bg" style={{ height:3, borderRadius:2 }}>
            <div className="xp-bar-fill" style={{ width:`${xpInLevel}%` }} />
          </div>
        </div>

        {/* Tab bar */}
        <div className="home-tabs" style={{ display: ready ? undefined : "none" }}>
          {TABS.map(({ id, label }) => (
            <button key={id} className={`home-tab${activeTab===id?" active":""}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {/* WHERE TO */}
        {ready && activeTab === "where" && (
          <div style={{ padding:"12px 16px 24px", display:"flex", flexDirection:"column", gap:10 }}>
            <SectionCard icon={<BookOpen  size={22} color="#4a7cf7" />} label="Learn"    description="Tutorials · Flashcards · Study Guide"      color="#4a7cf7" onClick={onGoLearn}    />
            <SectionCard icon={<Zap      size={22} color="#c9a84c" />} label="Practice" description="Quiz · Test · Puzzle"                       color="#c9a84c" onClick={onGoPractice} />
            <SectionCard icon={<Trophy   size={22} color="#ef4444" />} label="Build"    description="Challenges · Robot Battle · Project Ideas"  color="#ef4444" onClick={onGoBuild}    />
            <SectionCard icon={<BarChart2 size={22} color="#a78bfa" />} label="Status"   description="Your stats, rank & strengths analysis"     color="#a78bfa" onClick={onGoStatus}   />
          </div>
        )}

        {/* CONTINUE */}
        {ready && activeTab === "continue" && (
          <div style={{ padding:"12px 16px 24px" }}>
            {lastSess ? (
              <button onClick={onGoPractice} style={{
                display:"flex", alignItems:"center", width:"100%", padding:"16px 18px",
                borderRadius:16, border:"1.5px solid rgba(201,168,76,.25)",
                background: isDark ? "rgba(201,168,76,.06)" : "rgba(201,168,76,.05)",
                cursor:"pointer", textAlign:"left", gap:14,
              }}>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:14, fontWeight:700, color: isDark?"#e2e4e9":"#181a22", marginBottom:6 }}>{lastSess.topicLabel}</div>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span className={`mode-badge ${lastSess.mode}`} style={{ fontSize:10, padding:"2px 7px" }}>{MODES[lastSess.mode]?.label}</span>
                    {lastSess.score != null && <span style={{ fontSize:12, color:"#6b7280" }}>Last score: {lastSess.score}/{lastSess.total}</span>}
                  </div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:4, fontSize:12.5, fontWeight:700, color:"#c9a84c", flexShrink:0 }}>
                  Continue <ChevronRight size={14} />
                </div>
              </button>
            ) : (
              <div style={{ textAlign:"center", padding:"40px 0" }}>
                <div style={{ display:"flex", justifyContent:"center", marginBottom:12 }}><Trophy size={34} color="#c9a84c" /></div>
                <div style={{ fontSize:16, fontWeight:700, color: isDark?"#e2e4e9":"#181a22", marginBottom:6 }}>No sessions yet</div>
                <div style={{ fontSize:13, color:"#6b7280", marginBottom:20, lineHeight:1.5 }}>Complete your first quiz to pick up where you left off.</div>
                <button onClick={onGoPractice} style={{ padding:"10px 24px", borderRadius:24, border:"none", background:"#c9a84c", color:"#111318", fontFamily:"inherit", fontSize:13, fontWeight:700, cursor:"pointer" }}>
                  Start your first quiz →
                </button>
              </div>
            )}
          </div>
        )}

        {/* RECOMMENDED */}
        {ready && activeTab === "rec" && (
          <div style={{ padding:"12px 16px 24px" }}>
            <div style={{
              borderRadius:16, padding:"18px 18px",
              border:`1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
              background: isDark ? "rgba(255,255,255,.03)" : "#fff",
              display:"flex", gap:14,
            }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:"#c9a84c", flexShrink:0, marginTop:5 }} />
              <div style={{ flex:1 }}>
                <p style={{ margin:"0 0 12px", fontSize:13.5, color: isDark?"#9ba3af":"#4b5563", lineHeight:1.6 }}>{rec.text}</p>
                <button onClick={() => { if (rec.type==="wrong"||rec.type==="bookmarks") onGoFlashcards(); else onGoPractice(); }}
                  style={{ background:"none", border:"none", padding:0, cursor:"pointer", fontSize:12.5, fontWeight:700, color:"#c9a84c", fontFamily:"inherit" }}>
                  {rec.cta} →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showPrompt && <NamePrompt isDark={isDark} onSave={(n, av) => { saveUsername(n); saveAvatar(av || DEFAULT_AVATAR); setUsername(n); setShowPrompt(false); }} onSkip={() => setShowPrompt(false)} />}
      {showSettings && <SettingsSheet isDark={isDark} onToggleDark={onToggleDark} onClose={() => setShowSettings(false)} onClearData={() => { setUsername(null); forceUpdate(n=>n+1); }} />}
    </div>
  );
}
