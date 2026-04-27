/**
 * RobotBattleView.jsx
 *
 * Flow: Setup (stack → level → count → timer) → Battle → Result
 *
 * Changes:
 *  - Timer option (shares TIMER_OPTIONS + useQuizTimer + TimerArc from quiz)
 *  - Bot guesses randomly with level accuracy: 30% beginner, 60% advanced, 95% pro
 *  - Question counts: 5 / 10 / 15 / 20  (default 5)
 */
import { useState, useMemo, useCallback } from "react";
import { Swords, RotateCcw, Trophy, Handshake, Lightbulb } from "lucide-react";
import { GiMonoWheelRobot } from "react-icons/gi";
import { GiExitDoor }       from "react-icons/gi";
import AvatarIcon from "../components/AvatarIcon";
import { loadAvatar, loadUsername } from "../utils/storage";
import { useMountDelay } from "../hooks/useMountDelay";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import TopBar        from "../components/TopBar";
import Modal         from "../components/Modal";
import PuzzleEngine  from "../components/PuzzleEngine";
import TimerArc      from "../components/TimerArc";
import { StackIcon, STACK_META, STACK_ORDER } from "../components/StackIcons";
import { TIMER_OPTIONS } from "../data/shared/constants";
import { useQuizTimer }  from "../hooks/useQuizTimer";
import { buildBattleDeck, getPoolSize } from "../utils/battleDeck";

// ─── Constants ────────────────────────────────────────────────────────────────
const LEVELS = [
  { id:"beginner", label:"Beginner", icon:<FaSeedling size={11}/>, color:"#22c55e", bg:"rgba(34,197,94,.12)",  botAcc:0.30 },
  { id:"advanced", label:"Advanced", icon:<FaBolt     size={11}/>, color:"#f59e0b", bg:"rgba(245,158,11,.12)", botAcc:0.60 },
  { id:"pro",      label:"Pro",      icon:<FaFire     size={11}/>, color:"#ef4444", bg:"rgba(239,68,68,.12)",  botAcc:0.95 },
];

const COUNT_OPTIONS  = [5, 10, 15, 20];
const BOT_COLOR      = "#c9a84c";   // gold
const PLAYER_HP_MAX = 100;
const ROBOT_HP_MAX  = 100;

// ─── HpBar ────────────────────────────────────────────────────────────────────
function HpBar({ icon, hp, max, flip }) {
  const pct    = Math.max(0, (hp / max) * 100);
  const barClr = pct > 60 ? "#22c55e" : pct > 30 ? "#f59e0b" : "#ef4444";
  return (
    <div style={{ flex:1, display:"flex", flexDirection:flip?"row-reverse":"row", alignItems:"center", gap:7 }}>
      <div style={{ flexShrink:0, width:28, display:"flex", alignItems:"center", justifyContent:"center" }}>
        {icon}
      </div>
      <div style={{ flex:1, height:7, borderRadius:99, background:"rgba(255,255,255,.08)", overflow:"hidden" }}>
        <div style={{ height:"100%", borderRadius:99, width:`${pct}%`, background:barClr,
          transition:"width .4s ease", float:flip?"right":"left" }}/>
      </div>
      <span style={{ fontSize:11, fontWeight:700, color:barClr, minWidth:28, textAlign:flip?"left":"right" }}>{hp}</span>
    </div>
  );
}

// ─── McqCard ─────────────────────────────────────────────────────────────────
function McqCard({ question, isDark, onAnswer, timerPaused }) {
  const [chosen,   setChosen]   = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [hintOn,   setHintOn]   = useState(false);

  const pick = useCallback((opt) => {
    if (revealed) return;
    setChosen(opt);
    setRevealed(true);
    setTimeout(() => onAnswer(opt.isCorrect), 850);
  }, [revealed, onAnswer]);

  const borderFor = (opt) => {
    if (!revealed || chosen !== opt) return isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)";
    return opt.isCorrect ? "#22c55e" : "#ef4444";
  };
  const bgFor = (opt) => {
    if (!revealed || chosen !== opt) return isDark ? "rgba(255,255,255,.03)" : "rgba(0,0,0,.02)";
    return opt.isCorrect ? "rgba(34,197,94,.1)" : "rgba(239,68,68,.1)";
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
      <div style={{ fontSize:14, fontWeight:600, lineHeight:1.55, marginBottom:2 }}>
        {question.question}
      </div>
      {hintOn && (
        <div style={{ fontSize:12, padding:"8px 12px", borderRadius:8,
          background:"rgba(251,191,36,.1)", color:"#fbbf24",
          display:"flex", alignItems:"flex-start", gap:6 }}>
          <Lightbulb size={13} style={{ flexShrink:0, marginTop:1 }} /> {question.hint}
        </div>
      )}
      {question.answerOptions.map((opt, i) => (
        <button key={i} onClick={() => pick(opt)} style={{
          width:"100%", padding:"10px 13px", borderRadius:10, textAlign:"left",
          border:`1.5px solid ${borderFor(opt)}`, background:bgFor(opt),
          color: revealed && chosen === opt
            ? (opt.isCorrect ? "#22c55e" : "#f87171")
            : (isDark ? "#e2e4e9" : "#181a22"),
          fontSize:13, fontWeight:chosen===opt?700:500,
          cursor:revealed?"default":"pointer", transition:"all .15s", fontFamily:"inherit",
        }}>
          {opt.text}
        </button>
      ))}
      {!revealed && (
        <button onClick={() => setHintOn(h=>!h)} style={{
          alignSelf:"flex-end", fontSize:11, fontWeight:600, color:"#fbbf24",
          background:"none", border:"none", cursor:"pointer", fontFamily:"inherit", opacity:.8,
        }}>
          {hintOn ? "Hide hint" : "Hint"}
        </button>
      )}
      {revealed && (
        <div style={{ fontSize:12, color:chosen?.isCorrect?"#22c55e":"#f87171",
          fontWeight:600, textAlign:"center", marginTop:2 }}>
          {chosen?.isCorrect ? "✓ Correct!" : `✗ ${chosen?.rationale||"Incorrect"}`}
        </div>
      )}
    </div>
  );
}

// ─── BattleScreen ─────────────────────────────────────────────────────────────
function BattleScreen({ deck, level, timerSecs, isDark, onFinish, avatarId }) {
  const total   = deck.length;
  const dmgPerQ = Math.floor(PLAYER_HP_MAX / total);
  const botAcc  = LEVELS.find(l => l.id === level)?.botAcc ?? 0.30;

  const [qIdx,     setQIdx]     = useState(0);
  const [playerHp, setPlayerHp] = useState(PLAYER_HP_MAX);
  const [robotHp,  setRobotHp]  = useState(ROBOT_HP_MAX);
  const [results,  setResults]  = useState([]);   // { player: bool, bot: bool }[]
  const [answered, setAnswered] = useState(false);

  const current  = deck[qIdx];
  const progress = (qIdx / total) * 100;

  // Timer — paused once player has answered
  const handleTimeUp = useCallback(() => {
    if (!answered) advance(false); // time up = wrong for player
  }, [answered, qIdx]);

  const { timeLeft } = useQuizTimer(timerSecs, qIdx, answered, handleTimeUp);

  const advance = (playerCorrect) => {
    setAnswered(true);

    // Bot guesses
    const botCorrect = Math.random() < botAcc;

    const newPlayerHp = playerCorrect ? playerHp : Math.max(0, playerHp - dmgPerQ);
    const newRobotHp  = botCorrect    ? robotHp  : Math.max(0, robotHp  - dmgPerQ);
    const newResults  = [...results, { player: playerCorrect, bot: botCorrect }];

    setPlayerHp(newPlayerHp);
    setRobotHp(newRobotHp);
    setResults(newResults);

    const nextIdx = qIdx + 1;
    if (nextIdx >= total) {
      setTimeout(() => onFinish({ playerHp: newPlayerHp, robotHp: newRobotHp, results: newResults }), 500);
    } else {
      setTimeout(() => { setQIdx(nextIdx); setAnswered(false); }, 950);
    }
  };

  const handlePuzzleNext = (score) => advance(score >= 60);

  const TYPE_LABEL = { mcq:"Multiple Choice", puzzle:"Code Puzzle" };
  const typeColor  = { mcq:"#4d7cfe", puzzle:"#a78bfa" };

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>

      {/* HP row */}
      <div style={{ padding:"10px 16px 6px", display:"flex", gap:10, alignItems:"center", flexShrink:0 }}>
        <HpBar icon={<AvatarIcon avatarId={avatarId} size={20} />} hp={playerHp} max={PLAYER_HP_MAX} />
        <Swords size={13} style={{ flexShrink:0, color:"#6b7280" }}/>
        <HpBar icon={<GiMonoWheelRobot size={22} color={BOT_COLOR} />} hp={robotHp} max={ROBOT_HP_MAX} flip />
      </div>

      {/* Progress + timer row */}
      <div style={{ padding:"0 16px 8px", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ flex:1, height:3, borderRadius:99, background:"rgba(255,255,255,.07)", overflow:"hidden" }}>
            <div style={{ height:"100%", borderRadius:99, width:`${progress}%`,
              background:"#4d7cfe", transition:"width .3s" }}/>
          </div>
          {timerSecs > 0 && <TimerArc secondsLeft={timeLeft} totalSeconds={timerSecs} />}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:4, fontSize:11, color:"#6b7280" }}>
          <span style={{ fontWeight:700, color:typeColor[current?.type]||"#4d7cfe",
            textTransform:"uppercase", letterSpacing:".04em" }}>
            {TYPE_LABEL[current?.type]||"Question"}
          </span>
          <span>Q{qIdx+1} / {total}</span>
        </div>
      </div>

      {/* Question */}
      <div style={{ flex:1, overflowY:"auto", padding:"4px 16px 24px" }}>
        {current?.type === "mcq" && (
          <McqCard key={current.id} question={current} isDark={isDark}
            onAnswer={advance} timerPaused={answered} />
        )}
        {current?.type === "puzzle" && (
          <PuzzleEngine key={current.id} question={current} isDark={isDark}
            showClose={false} onNext={handlePuzzleNext} />
        )}
      </div>
    </div>
  );
}

// ─── ResultScreen ─────────────────────────────────────────────────────────────
function ResultScreen({ result, stack, level, isDark, onRematch, onBack, avatarId, username }) {
  const playerCorrect = result.results.filter(r => r.player).length;
  const botCorrect    = result.results.filter(r => r.bot).length;
  const total         = result.results.length;
  const playerPct     = Math.round((playerCorrect / total) * 100);
  const botPct        = Math.round((botCorrect    / total) * 100);
  const won           = playerCorrect > botCorrect;
  const tied          = playerCorrect === botCorrect;
  const stackColor    = STACK_META[stack]?.color || "#4d7cfe";
  const lvlLabel      = LEVELS.find(l=>l.id===level)?.label || level;
  const botAcc        = LEVELS.find(l=>l.id===level)?.botAcc ?? 0.30;

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center",
      justifyContent:"center", padding:"24px 20px", gap:16, overflowY:"auto" }}>

      <div style={{ marginBottom:4 }}>
        {tied
          ? <Handshake size={52} color="#f59e0b" />
          : won
            ? <Trophy size={52} color="#22c55e" />
            : <GiMonoWheelRobot size={52} color={BOT_COLOR} />
        }
      </div>
      <div style={{ fontSize:22, fontWeight:800, color: tied?"#f59e0b":won?"#22c55e":"#ef4444" }}>
        {tied ? "It's a Tie!" : won ? "Victory!" : "Defeated!"}
      </div>
      <div style={{ fontSize:13, color:isDark?"#9ca3af":"#6b7280", textAlign:"center" }}>
        {stack} · {lvlLabel} · {total} questions
      </div>

      {/* Score card */}
      <div style={{ width:"100%", borderRadius:16, padding:"18px 20px",
        border:`1.5px solid ${won?"rgba(34,197,94,.3)":tied?"rgba(245,158,11,.3)":"rgba(239,68,68,.3)"}`,
        background:isDark?"rgba(255,255,255,.03)":"rgba(0,0,0,.02)",
        display:"flex", flexDirection:"column", gap:14 }}>

        {/* Player row */}
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6, fontSize:12.5 }}>
            <span style={{ fontWeight:700, color:"#4d7cfe", display:"flex", alignItems:"center", gap:5 }}>
              <AvatarIcon avatarId={avatarId} size={14} /> {username || "You"}
            </span>
            <span style={{ fontWeight:800, color:"#4d7cfe" }}>{playerCorrect}/{total} · {playerPct}%</span>
          </div>
          <div style={{ height:6, borderRadius:99, background:"rgba(255,255,255,.07)", overflow:"hidden" }}>
            <div style={{ height:"100%", borderRadius:99, width:`${playerPct}%`,
              background:"#4d7cfe", transition:"width .6s" }}/>
          </div>
        </div>

        {/* Bot row */}
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6, fontSize:12.5 }}>
            <span style={{ fontWeight:700, color:BOT_COLOR, display:"flex", alignItems:"center", gap:5 }}>
              <GiMonoWheelRobot size={14} color={BOT_COLOR} /> Bot
              <span style={{ fontSize:10.5, fontWeight:500, color:"#6b7280" }}>({Math.round(botAcc*100)}% accuracy)</span>
            </span>
            <span style={{ fontWeight:800, color:"#ef4444" }}>{botCorrect}/{total} · {botPct}%</span>
          </div>
          <div style={{ height:6, borderRadius:99, background:"rgba(255,255,255,.07)", overflow:"hidden" }}>
            <div style={{ height:"100%", borderRadius:99, width:`${botPct}%`,
              background:"#ef4444", transition:"width .6s .2s" }}/>
          </div>
        </div>

        {/* Per-question dot track */}
        <div style={{ display:"flex", gap:4, flexWrap:"wrap", justifyContent:"center", marginTop:2 }}>
          {result.results.map((r, i) => {
            const pWon = r.player && !r.bot;
            const bWon = r.bot && !r.player;
            const draw = r.player === r.bot;
            const clr  = pWon?"#22c55e":bWon?"#ef4444":"#f59e0b";
            const icon = pWon?"✓":bWon?"✗":"=";
            return (
              <div key={i} title={pWon?"You won this one":bWon?"Bot won this one":"Both same"} style={{
                width:20, height:20, borderRadius:99,
                background:`${clr}22`, border:`1.5px solid ${clr}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:9, fontWeight:700, color:clr,
              }}>{icon}</div>
            );
          })}
        </div>
      </div>

      <div style={{ display:"flex", gap:10, width:"100%", marginTop:4 }}>
        <button onClick={onRematch} style={{
          flex:1, padding:"12px 0", borderRadius:12, fontFamily:"inherit",
          fontWeight:700, fontSize:13.5, background:"#4d7cfe", color:"#fff",
          border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6,
        }}>
          <RotateCcw size={13}/> Rematch
        </button>
        <button onClick={onBack} style={{
          flex:1, padding:"12px 0", borderRadius:12, fontFamily:"inherit",
          fontWeight:700, fontSize:13.5, background:"transparent",
          color:isDark?"#e2e4e9":"#181a22",
          border:`1.5px solid ${isDark?"rgba(255,255,255,.12)":"rgba(0,0,0,.12)"}`,
          cursor:"pointer",
        }}>
          Setup
        </button>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function RobotBattleView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings }) {
  const [screen,       setScreen]       = useState("setup");
  const [activeStack,  setActiveStack]  = useState("Python");
  const [activeLevel,  setActiveLevel]  = useState("beginner");
  const [qCount,       setQCount]       = useState(5);
  const [timerSecs,    setTimerSecs]    = useState(0);
  const [battleDeck,   setBattleDeck]   = useState([]);
  const [battleResult, setBattleResult] = useState(null);
  const [showExitModal, setShowExitModal] = useState(false);

  const stackColor = STACK_META[activeStack]?.color || "#4d7cfe";
  const ready      = useMountDelay();
  const poolSize   = useMemo(() => getPoolSize(activeStack, activeLevel), [activeStack, activeLevel]);
  const maxCount   = Math.min(20, poolSize);
  const safeCount  = Math.min(qCount, maxCount);

  const startBattle = () => {
    setBattleDeck(buildBattleDeck(activeStack, activeLevel, safeCount));
    setBattleResult(null);
    setScreen("battle");
  };

  const handleFinish = (result) => { setBattleResult(result); setScreen("result"); };

  const handleRematch = () => {
    setBattleDeck(buildBattleDeck(activeStack, activeLevel, safeCount));
    setBattleResult(null);
    setScreen("battle");
  };

  // ── Setup ───────────────────────────────────────────────────────────────────
  if (screen === "setup") {
    const lvlMeta = LEVELS.find(l => l.id === activeLevel);
    return (
      <div className={`app${isDark?"" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title="Robot Battle" onBack={onBack} isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="Battling the robot on CodeBreeder! #CodeBreeder"
          level={activeLevel} onLevelChange={setActiveLevel} />

        <div style={{ flex:1, overflowY:"auto", padding:"16px 16px 32px", display:"flex", flexDirection:"column", gap:20 }}>
          {!ready && (
            <div style={{ display:"flex", flexDirection:"column", gap:20, paddingTop:8 }}>

              {/* Robot mascot */}
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8, padding:"12px 0 0" }}>
                <div className="skel-badge" style={{ width:52, height:52, borderRadius:"50%" }} />
                <div className="skel-line" style={{ width:"55%", height:11, borderRadius:5 }} />
                <div className="skel-line" style={{ width:"35%", height:9,  borderRadius:4 }} />
              </div>

              {/* Stack row */}
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <div className="skel-line" style={{ width:44, height:9, borderRadius:4 }} />
                <div style={{ display:"flex", gap:8 }}>
                  {[0,60,120,180,240].map(d => (
                    <div key={d} className="skel-badge" style={{ width:44, height:44, borderRadius:12, flexShrink:0, animationDelay:`${d}ms` }} />
                  ))}
                </div>
              </div>

              {/* Level selector */}
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <div className="skel-line" style={{ width:44, height:9, borderRadius:4 }} />
                <div className="skel-card" style={{ height:44, borderRadius:12 }} />
              </div>

              {/* Question count pills */}
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <div className="skel-line" style={{ width:80, height:9, borderRadius:4 }} />
                <div style={{ display:"flex", gap:8 }}>
                  {[0,50,100,150].map(d => (
                    <div key={d} className="skel-card" style={{ flex:1, height:38, borderRadius:99, animationDelay:`${d}ms` }} />
                  ))}
                </div>
              </div>

              {/* Timer pills */}
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <div className="skel-line" style={{ width:110, height:9, borderRadius:4 }} />
                <div style={{ display:"flex", gap:6 }}>
                  {[0,50,100,150,200].map(d => (
                    <div key={d} className="skel-card" style={{ flex:1, height:34, borderRadius:20, animationDelay:`${d}ms` }} />
                  ))}
                </div>
              </div>

              {/* Pool info + Start button */}
              <div className="skel-card" style={{ height:52, borderRadius:12 }} />
              <div className="skel-card" style={{ height:52, borderRadius:14 }} />
            </div>
          )}
          {!ready ? null : <>

          {/* Robot mascot */}
          <div style={{ textAlign:"center", padding:"12px 0 0" }}>
            <GiMonoWheelRobot size={52} color={BOT_COLOR} />
            <div style={{ fontSize:13, fontWeight:600, color:isDark?"#9ca3af":"#6b7280", marginTop:6 }}>
              Questions from Quiz, Tutorial &amp; Puzzle banks
            </div>
            {lvlMeta && (
              <div style={{ fontSize:11.5, marginTop:4, color:lvlMeta.color, fontWeight:600 }}>
                Bot accuracy at {lvlMeta.label}: {Math.round(lvlMeta.botAcc*100)}%
              </div>
            )}
          </div>

          {/* Stack */}
          <div>
            <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:".06em", textTransform:"uppercase",
              color:isDark?"#6b7280":"#9ba3af", marginBottom:10 }}>Stack</div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {STACK_ORDER.map((s) => {
                const active = s === activeStack;
                const col    = STACK_META[s]?.color || "#4d7cfe";
                return (
                  <button key={s} onClick={() => setActiveStack(s)} title={s} aria-label={s} style={{
                    display:"flex", alignItems:"center", justifyContent:"center",
                    width:44, height:44, borderRadius:12, flexShrink:0,
                    border:`1.5px solid ${active?col:(isDark?"rgba(255,255,255,.1)":"rgba(0,0,0,.12)")}`,
                    background:active?`${col}22`:"transparent", cursor:"pointer",
                    boxShadow:active?`0 0 0 1.5px ${col}55`:"none", transition:"all .18s",
                  }}>
                    <StackIcon stack={s} size={22}/>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Level */}
          <div>
            <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:".06em", textTransform:"uppercase",
              color:isDark?"#6b7280":"#9ba3af", marginBottom:10 }}>Level</div>
            <div style={{ display:"flex", border:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}`,
              borderRadius:12, overflow:"hidden" }}>
              {LEVELS.map(({ id, label, icon, color, bg }) => {
                const active = id === activeLevel;
                return (
                  <button key={id} onClick={() => setActiveLevel(id)} style={{
                    flex:1, padding:"10px 0", border:"none", fontFamily:"inherit",
                    background:active?bg:"transparent",
                    borderBottom:`2.5px solid ${active?color:"transparent"}`,
                    color:active?color:(isDark?"#6b7280":"#9ba3af"),
                    fontSize:12.5, fontWeight:active?700:500, cursor:"pointer",
                    transition:"all .15s", display:"flex", alignItems:"center", justifyContent:"center", gap:5,
                  }}>
                    <span style={{ color:active?color:(isDark?"#4b5563":"#c9cdd6") }}>{icon}</span>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Questions */}
          <div>
            <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:".06em", textTransform:"uppercase",
              color:isDark?"#6b7280":"#9ba3af", marginBottom:10 }}>
              Questions
              <span style={{ fontSize:11, fontWeight:500, textTransform:"none",
                color:isDark?"#4b5563":"#c9cdd6", marginLeft:8 }}>
                {poolSize} available
              </span>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              {COUNT_OPTIONS.map((n) => {
                const avail  = n <= poolSize;
                const active = safeCount === Math.min(n, maxCount) && qCount === n;
                return (
                  <button key={n} onClick={() => avail && setQCount(n)} style={{
                    flex:1, padding:"9px 0", borderRadius:99, fontFamily:"inherit",
                    fontSize:13.5, fontWeight:active?700:500,
                    cursor:avail?"pointer":"not-allowed",
                    border:`1.5px solid ${active?stackColor:(isDark?"rgba(255,255,255,.1)":"rgba(0,0,0,.1)")}`,
                    background:active?`${stackColor}22`:"transparent",
                    color:active?stackColor:(isDark?"#6b7280":"#9ba3af"),
                    opacity:avail?1:0.35, transition:"all .15s",
                  }}>
                    {n}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timer */}
          <div>
            <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:".06em", textTransform:"uppercase",
              color:isDark?"#6b7280":"#9ba3af", marginBottom:10 }}>Timer per question</div>
            <div className="timer-pills">
              {TIMER_OPTIONS.map((t) => (
                <button key={t} className={`timer-pill${timerSecs===t?" active":""}`}
                  onClick={() => setTimerSecs(t)}>
                  {t === 0 ? "No timer" : `${t}s`}
                </button>
              ))}
            </div>
          </div>

          {/* Pool info */}
          <div style={{ borderRadius:12, padding:"12px 16px",
            background:isDark?"rgba(255,255,255,.03)":"rgba(0,0,0,.02)",
            border:`1px solid ${isDark?"rgba(255,255,255,.06)":"rgba(0,0,0,.06)"}` }}>
            <div style={{ fontSize:12, color:isDark?"#9ca3af":"#6b7280", lineHeight:1.7 }}>
              <span style={{ color:stackColor, fontWeight:700 }}>{activeStack} {LEVELS.find(l=>l.id===activeLevel)?.label}</span>
              {" · "}Pool of <strong style={{ color:isDark?"#e2e4e9":"#181a22" }}>{poolSize}</strong> questions
              {" · "}Battle uses <strong style={{ color:stackColor }}>{safeCount}</strong> random questions
              {timerSecs > 0 && <span> · <strong style={{ color:"#fbbf24" }}>{timerSecs}s</strong> per question</span>}
            </div>
          </div>

          {/* Start */}
          {poolSize === 0 ? (
            <div style={{ textAlign:"center", padding:"14px 0", fontSize:13, color:"#6b7280" }}>
              No questions available for this stack &amp; level yet.
            </div>
          ) : (
            <button onClick={startBattle} style={{
              width:"100%", padding:"14px 0", borderRadius:14,
              background:stackColor, color:"#fff", border:"none",
              fontFamily:"inherit", fontSize:15, fontWeight:800, cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center", gap:8,
              boxShadow:`0 4px 20px ${stackColor}44`,
            }}>
              <Swords size={17}/> Start Battle · {safeCount} Questions
            </button>
          )}
          </>}
        </div>
      </div>
    );
  }

  // ── Battle ──────────────────────────────────────────────────────────────────
  if (screen === "battle") {
    return (
      <div className={`app${isDark?"" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
        <TopBar title={`${activeStack} · ${LEVELS.find(l=>l.id===activeLevel)?.label}`}
          onBack={() => setShowExitModal(true)} isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="Battling the robot on CodeBreeder! #CodeBreeder" />
        <BattleScreen deck={battleDeck} level={activeLevel} timerSecs={timerSecs}
          isDark={isDark} onFinish={handleFinish} avatarId={loadAvatar()} />
        {showExitModal && (
          <Modal
            icon={<GiExitDoor size={28} color="#e05454" />}
            title="Abandon Battle?"
            body="Your progress in this battle will be lost. Are you sure you want to leave?"
            cancelLabel="Keep Fighting"
            confirmLabel="Abandon"
            confirmClass="modal-abort"
            onCancel={() => setShowExitModal(false)}
            onConfirm={() => { setShowExitModal(false); setScreen("setup"); }}
          />
        )}
      </div>
    );
  }

  // ── Result ──────────────────────────────────────────────────────────────────
  return (
    <div className={`app${isDark?"" : " light"}`} style={{ display:"flex", flexDirection:"column" }}>
      <TopBar title="Battle Result"
        onBack={() => setScreen("setup")} isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText="I battled the robot on CodeBreeder! #CodeBreeder" />
      <ResultScreen result={battleResult} stack={activeStack} level={activeLevel}
        isDark={isDark} onRematch={handleRematch} onBack={() => setScreen("setup")}
        avatarId={loadAvatar()} username={loadUsername()} />
    </div>
  );
}
