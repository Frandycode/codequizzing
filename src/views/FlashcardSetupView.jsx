/**
 * FlashcardSetupView.jsx
 * Deck source picker + mode selector for flashcard sessions.
 * Custom Deck uses Stack icon row + Level tabs (same pattern as Tutorials),
 * with smart default from last quiz session or current tutorial stack/level.
 */
import { useState, useMemo } from "react";
import { SlidersHorizontal, Play, Layers, Check } from "lucide-react";
import { IoBookmarks } from "react-icons/io5";
import { GiProgression } from "react-icons/gi";
import { FaSeedling, FaBolt, FaFire } from "react-icons/fa";
import TopBar from "../components/TopBar";
import { useMountDelay } from "../hooks/useMountDelay";
import { SkeletonList } from "../components/Skeleton";
import { FreeStudyIcon, TimedBlitzIcon, DrillModeIcon } from "../components/CustomIcons";
import { StackIcon, STACK_META } from "../components/StackIcons";
import quizLibrary from "../data/quizLibrary";
import { loadBookmarks, loadLastSession } from "../utils/storage";
import {
  buildBookmarkDeck, buildGrowthDeck, buildCustomDeck,
  buildCards, loadWrongIds,
} from "../utils/flashcards";
import { shuffle } from "../utils/shuffle";

// Derive level from a quizLibrary entry id  ("python-beginner-01" → "beginner")
function levelFromId(id = "") {
  if (id.includes("pro"))      return "pro";
  if (id.includes("advanced")) return "advanced";
  return "beginner";
}

// Unique stacks present in quizLibrary
const QUIZ_STACKS = [...new Set(quizLibrary.map((t) => t.stack))];

const LEVELS = [
  { id: "beginner", label: "Beginner", icon: <FaSeedling size={11}/>, color: "#22c55e", bg: "rgba(34,197,94,.12)"  },
  { id: "advanced", label: "Advanced", icon: <FaBolt     size={11}/>, color: "#f59e0b", bg: "rgba(245,158,11,.12)" },
  { id: "pro",      label: "Pro",      icon: <FaFire     size={11}/>, color: "#ef4444", bg: "rgba(239,68,68,.12)"  },
];

const MODES = [
  { id: "free",  label: "Free Study",  Icon: () => <FreeStudyIcon  size={38} />, color: "#4d7cfe", bg: "rgba(77,124,254,.12)",  desc: "Flip at your own pace. No scoring." },
  { id: "drill", label: "Drill Mode",  Icon: () => <DrillModeIcon  size={38} />, color: "#22c55e", bg: "rgba(34,197,94,.12)",   desc: "Sort into Got it / Still learning." },
  { id: "blitz", label: "Timed Blitz", Icon: () => <TimedBlitzIcon size={38} />, color: "#f59e0b", bg: "rgba(245,158,11,.12)", desc: "Flip as many cards as you can in 60 s." },
];

// Derive smart default stack + level from last quiz session
function getSmartDefault() {
  const last = loadLastSession();
  const stack = (last?.stack && QUIZ_STACKS.includes(last.stack))
    ? last.stack
    : QUIZ_STACKS[0];
  const level = last?.topicId ? levelFromId(last.topicId) : "beginner";
  return { stack, level };
}

export default function FlashcardSetupView({
  lesson,
  isDark, onToggleDark,
  onBack, onGoHome, onOpenSettings,
  onStart,
}) {
  const smartDefault = useMemo(() => getSmartDefault(), []);
  const ready = useMountDelay();

  const [source,      setSource]      = useState(lesson ? "topic" : "bookmarks");
  const [studyMode,   setStudyMode]   = useState("drill");
  const [selectedIds, setSelectedIds] = useState(new Set());

  // Custom Deck stack / level selectors
  const [customStack, setCustomStack] = useState(smartDefault.stack);
  const [customLevel, setCustomLevel] = useState(smartDefault.level);

  const bookmarks  = loadBookmarks();
  const wrongIds   = loadWrongIds();
  const bookmarkCount = bookmarks.size;
  const wrongCount    = Object.keys(wrongIds).length;

  // Topics for the current custom stack + level
  const customTopics = useMemo(
    () => quizLibrary.filter((t) => t.stack === customStack && levelFromId(t.id) === customLevel),
    [customStack, customLevel],
  );

  const toggleId = (id) =>
    setSelectedIds((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const selectAll  = () => setSelectedIds(new Set(customTopics.flatMap((t) => t.questions.map((q) => q.id))));
  const clearAll   = () => setSelectedIds(new Set());

  // When stack or level changes, auto-select all cards in that combo
  const handleStackChange = (s) => { setCustomStack(s); setSelectedIds(new Set()); };
  const handleLevelChange = (l) => { setCustomLevel(l); setSelectedIds(new Set()); };

  const deckForSource = useMemo(() => {
    switch (source) {
      case "topic":     return buildCards(lesson?.questions || [], lesson?.id, lesson?.topic);
      case "bookmarks": return buildBookmarkDeck(quizLibrary, bookmarks);
      case "growth":    return buildGrowthDeck(quizLibrary);
      case "custom":    return buildCustomDeck(quizLibrary, [...selectedIds]);
      default:          return [];
    }
  }, [source, lesson, bookmarks, selectedIds]);

  const canStart = deckForSource.length > 0;

  const handleStart = () => {
    if (!canStart) return;
    onStart({ cards: shuffle(deckForSource), mode: studyMode });
  };

  const SOURCES = [
    ...(lesson ? [{ id: "topic", label: lesson.topic, sub: `${lesson.questions.length} cards`, icon: Layers, color: "#4d7cfe" }] : []),
    { id: "bookmarks", label: "Bookmarked Cards", sub: `${bookmarkCount} saved`,       icon: IoBookmarks,      color: "#fbbf24", disabled: bookmarkCount === 0, disabledHint: "Bookmark questions during a quiz first" },
    { id: "growth",    label: "Growth Areas",     sub: `${wrongCount} wrong answers`,  icon: GiProgression,    color: "#f87171", disabled: wrongCount === 0,    disabledHint: "Complete a quiz to populate growth areas" },
    { id: "custom",    label: "Custom Deck",       sub: `${selectedIds.size} selected`, icon: SlidersHorizontal,color: "#a78bfa" },
  ];

  const activeLevel = LEVELS.find((l) => l.id === customLevel);
  const stackColor  = STACK_META[customStack]?.color || "#a78bfa";

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      <TopBar
        title="Flashcards"
        onBack={onBack} isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome} onOpenSettings={onOpenSettings}
        shareText="Studying flashcards on CodeBreeder!"
      />

      <div className="fc-setup-body">
        {!ready && (
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>

            {/* Deck source section */}
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              <div className="skel-line" style={{ width:90, height:9, borderRadius:4 }} />
              {[0,60,120].map(d => (
                <div key={d} className="skel-card" style={{ height:58, animationDelay:`${d}ms` }}>
                  <div className="skel-badge" style={{ width:34, height:34, borderRadius:9, flexShrink:0 }} />
                  <div style={{ flex:1, display:"flex", flexDirection:"column", gap:7 }}>
                    <div className="skel-line" style={{ width:"55%", height:12, borderRadius:5 }} />
                    <div className="skel-line" style={{ width:"35%", height:9,  borderRadius:4 }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Study mode section */}
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              <div className="skel-line" style={{ width:80, height:9, borderRadius:4 }} />
              <div style={{ display:"flex", gap:10 }}>
                {[0,80,160].map(d => (
                  <div key={d} className="skel-card" style={{
                    flex:1, height:110, flexDirection:"column", alignItems:"center",
                    justifyContent:"center", gap:8, animationDelay:`${d}ms`
                  }}>
                    <div className="skel-badge" style={{ width:44, height:44, borderRadius:10 }} />
                    <div className="skel-line" style={{ width:"70%", height:10, borderRadius:4 }} />
                    <div className="skel-line" style={{ width:"90%", height:8,  borderRadius:4 }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Start button */}
            <div className="skel-card" style={{ height:48, borderRadius:12 }} />
          </div>
        )}
        {ready && <>

        {/* ── Deck Source ── */}
        <div className="fc-setup-section">
          <div className="fc-setup-label">Deck source</div>
          <div className="fc-source-list">
            {SOURCES.map((s) => {
              const Icon   = s.icon;
              const active = source === s.id;
              return (
                <button
                  key={s.id}
                  className={`fc-source-row${active ? " active" : ""}${s.disabled ? " disabled" : ""}`}
                  onClick={() => { if (!s.disabled) setSource(s.id); }}
                  disabled={s.disabled}
                  title={s.disabled ? s.disabledHint : undefined}
                >
                  <div className="fc-source-icon" style={{ background: `${s.color}22`, color: s.color }}>
                    <Icon size={15} />
                  </div>
                  <div className="fc-source-info">
                    <div className="fc-source-name">{s.label}</div>
                    <div className="fc-source-sub">{s.disabled ? s.disabledHint : s.sub}</div>
                  </div>
                  {active && <Check size={15} className="fc-source-check" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Custom Deck: Stack + Level + Cards ── */}
        {source === "custom" && (
          <div className="fc-custom-picker">

            {/* Stack row */}
            <div className="fc-setup-label" style={{ marginBottom: 8 }}>Stack</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              {QUIZ_STACKS.map((s) => {
                const active = s === customStack;
                const col    = STACK_META[s]?.color || "#4a7cf7";
                return (
                  <button
                    key={s}
                    onClick={() => handleStackChange(s)}
                    title={s}
                    aria-label={s}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                      border: `1.5px solid ${active ? col : (isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)")}`,
                      background: active ? `${col}22` : "transparent",
                      cursor: "pointer",
                      boxShadow: active ? `0 0 0 1px ${col}44` : "none",
                      transition: "all .18s",
                    }}
                  >
                    <StackIcon stack={s} size={20} />
                  </button>
                );
              })}
            </div>

            {/* Level row */}
            <div className="fc-setup-label" style={{ marginBottom: 8 }}>Level</div>
            <div style={{
              display: "flex",
              border: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
              borderRadius: 10, overflow: "hidden", marginBottom: 14,
            }}>
              {LEVELS.map(({ id, label, icon, color, bg }) => {
                const active = id === customLevel;
                return (
                  <button key={id} onClick={() => handleLevelChange(id)} style={{
                    flex: 1, padding: "9px 0", border: "none", fontFamily: "inherit",
                    background: active ? bg : "transparent",
                    cursor: "pointer",
                    borderBottom: `2.5px solid ${active ? color : "transparent"}`,
                    color: active ? color : (isDark ? "#6b7280" : "#9ba3af"),
                    fontSize: 12, fontWeight: active ? 700 : 500,
                    transition: "all .15s",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                  }}>
                    <span style={{ color: active ? color : (isDark ? "#4b5563" : "#c9cdd6") }}>{icon}</span>
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Card list */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div className="fc-setup-label" style={{ margin: 0 }}>
                Cards
                <span style={{ fontSize: 11, fontWeight: 500, color: isDark ? "#6b7280" : "#9ba3af", marginLeft: 7 }}>
                  {customTopics.flatMap((t) => t.questions).length} total
                </span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button className="fc-custom-action-btn" onClick={selectAll}>Select all</button>
                <button className="fc-custom-action-btn" onClick={clearAll}>Clear</button>
              </div>
            </div>

            <div className="fc-custom-list">
              {customTopics.length === 0 ? (
                <div style={{ padding: "18px 0", textAlign: "center", fontSize: 12.5, color: isDark ? "#6b7280" : "#9ba3af" }}>
                  No cards available for this stack &amp; level yet.
                </div>
              ) : (
                customTopics.map((topic) => (
                  <div key={topic.id}>
                    {/* Topic group header */}
                    <div style={{
                      fontSize: 11, fontWeight: 700, letterSpacing: ".04em",
                      color: stackColor, textTransform: "uppercase",
                      padding: "8px 2px 5px", opacity: .85,
                    }}>
                      {topic.topic}
                    </div>
                    {topic.questions.map((q) => {
                      const checked = selectedIds.has(q.id);
                      return (
                        <button
                          key={q.id}
                          className={`fc-custom-item${checked ? " checked" : ""}`}
                          onClick={() => toggleId(q.id)}
                        >
                          <div className={`fc-custom-cb${checked ? " checked" : ""}`}>
                            {checked && <Check size={10} />}
                          </div>
                          <span className="fc-custom-q">{q.question}</span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* ── Study Mode ── */}
        <div className="fc-setup-section">
          <div className="fc-setup-label">Study mode</div>
          <div className="fc-mode-grid">
            {MODES.map((m) => {
              const { Icon } = m;
              const active = studyMode === m.id;
              return (
                <button
                  key={m.id}
                  className={`fc-mode-card${active ? " active" : ""}`}
                  style={active ? { borderColor: m.color, background: m.bg } : {}}
                  onClick={() => setStudyMode(m.id)}
                >
                  <div className="fc-mode-icon" style={{ color: active ? m.color : undefined }}>
                    <Icon size={18} />
                  </div>
                  <div className="fc-mode-label">{m.label}</div>
                  <div className="fc-mode-desc">{m.desc}</div>
                  {active && <div className="fc-mode-dot" style={{ background: m.color }} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="fc-setup-cta">
          {!canStart && (
            <div className="fc-cta-hint">
              {source === "custom" && selectedIds.size === 0
                ? "Select at least one card above"
                : "No cards available for this deck"}
            </div>
          )}
          <button
            className="btn-primary fc-start-btn"
            onClick={handleStart}
            disabled={!canStart}
          >
            <Play size={15} style={{ marginRight: 6 }} />
            Start Session · {deckForSource.length} card{deckForSource.length !== 1 ? "s" : ""}
          </button>
        </div>

        </>}
      </div>
    </div>
  );
}
