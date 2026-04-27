/**
 * StatusView.jsx
 * Unified status page with two tabs:
 *   Stats     — chess rank, XP, streaks, topic progress
 *   Strengths — AI-powered strengths & growth areas analysis
 *
 * Replaces separate PlayerStatsView and StrengthsView.
 */
import { useState, useEffect, useCallback } from "react";
import {
  GiChessPawn, GiChessKnight, GiChessBishop,
  GiChessRook, GiChessQueen, GiChessKing,
} from "react-icons/gi";
import { FaFire } from "react-icons/fa";
import { FaRegLightbulb } from "react-icons/fa6";
import { TrendingUp, TrendingDown, RefreshCw, Sparkles, Key, BarChart2, Trophy, Target, BookOpen, Zap } from "lucide-react";
import TopBar from "../components/TopBar";
import { useMountDelay } from "../hooks/useMountDelay";
import { SkeletonStatCard, SkeletonLine } from "../components/Skeleton";
import { useClaudeAPI } from "../hooks/useClaudeAPI";
import { CHESS_RANKS, computeRankData } from "../utils/rank";
import { MODES } from "../data/shared/constants";
import quizLibrary   from "../data/quizLibrary";
import { loadProgress, loadStreak, loadBookmarks } from "../utils/storage";
import { loadWrongIds } from "../utils/flashcards";

// ── Rank icons map ─────────────────────────────────────────────────────────
const RANK_ICONS = {
  pawn: GiChessPawn, knight: GiChessKnight, bishop: GiChessBishop,
  rook: GiChessRook, queen: GiChessQueen,   king:   GiChessKing,
};

// ══════════════════════════════════════════════════════════════════════════════
// STATS TAB
// ══════════════════════════════════════════════════════════════════════════════
function StatCard({ icon, label, value, color }) {
  return (
    <div style={{
      flex: "1 1 0", minWidth: 70,
      background: "rgba(255,255,255,.04)",
      border: "1px solid rgba(255,255,255,.07)",
      borderRadius: 12, padding: "12px 8px",
      display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
    }}>
      <div style={{ color: color || "#c9a84c", marginBottom: 2 }}>{icon}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: "#e5e7eb", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 10.5, color: "#6b7280", textAlign: "center", lineHeight: 1.3 }}>{label}</div>
    </div>
  );
}

function RankStep({ rank, isActive, isUnlocked, isDark }) {
  const Icon = RANK_ICONS[rank.id] || GiChessPawn;
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
      opacity: isUnlocked ? 1 : 0.3,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: "50%",
        border: `2px solid ${isActive ? rank.color : (isDark ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.12)")}`,
        background: isActive ? `${rank.color}22` : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: isActive ? `0 0 10px ${rank.color}55` : "none",
      }}>
        <Icon size={18} color={isActive ? rank.color : (isDark ? "#4b5563" : "#d1d5db")} />
      </div>
      <span style={{ fontSize: 9.5, fontWeight: isActive ? 700 : 500, color: isActive ? rank.color : (isDark ? "#6b7280" : "#9ba3af"), textAlign: "center", lineHeight: 1.2 }}>
        {rank.label}
      </span>
    </div>
  );
}

function StatsTab({ isDark, onOpenFlashcards }) {
  const data       = computeRankData();
  const RankIcon   = RANK_ICONS[data.rank.id] || GiChessPawn;
  const allProg    = loadProgress();
  const totalXP    = Object.values(allProg).reduce((s, r) => s + (r.totalXP || 0), 0);
  const attempted  = Object.keys(allProg).filter((k) => allProg[k]?.attempts > 0).length;
  const wrongCount = Object.keys(loadWrongIds()).length;
  const bookmarks  = loadBookmarks().size;
  const xpInLevel  = totalXP % 100;

  // Topic breakdown
  const topicRows = quizLibrary
    .map((t) => ({ ...t, rec: allProg[t.id] }))
    .filter((t) => t.rec?.attempts > 0)
    .sort((a, b) => (b.rec.bestPct || 0) - (a.rec.bestPct || 0));

  return (
    <div style={{ overflowY: "auto", flex: 1, padding: "16px 16px 24px" }}>
      {/* Rank hero */}
      <div style={{
        background: isDark ? "rgba(255,255,255,.04)" : "#fff",
        border: `1.5px solid ${data.color}33`,
        borderRadius: 16, padding: "20px 18px", marginBottom: 14,
        display: "flex", alignItems: "center", gap: 16,
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: "50%", flexShrink: 0,
          background: `${data.color}22`, border: `2px solid ${data.color}55`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: `0 0 18px ${data.color}44`,
        }}>
          <RankIcon size={28} color={data.color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", color: data.color, marginBottom: 3 }}>
            Current Rank
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: isDark ? "#e2e4e9" : "#181a22", marginBottom: 4 }}>
            {data.rank.label}
          </div>
          {data.nextRank ? (
            <>
              <div style={{ height: 4, borderRadius: 2, background: isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)", overflow: "hidden", marginBottom: 4 }}>
                <div style={{ width: `${xpInLevel}%`, height: "100%", background: data.color, borderRadius: 2, transition: "width .4s" }} />
              </div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>
                {data.xpToNext} XP to {data.nextRank.label}
              </div>
            </>
          ) : (
            <div style={{ fontSize: 12, fontWeight: 700, color: "#c9a84c" }}>Max rank reached!</div>
          )}
        </div>

        {/* XP + streak */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#c9a84c" }}>{totalXP.toLocaleString()}</div>
          <div style={{ fontSize: 10.5, color: "#6b7280" }}>Total XP</div>
          {data.streak.count > 0 && (
            <div style={{
              display: "flex", alignItems: "center", gap: 4, padding: "3px 8px",
              background: "rgba(251,146,60,.12)", borderRadius: 999, border: "1px solid rgba(251,146,60,.25)",
            }}>
              <FaFire size={12} color="#fb923c" />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#fb923c" }}>{data.streak.count}</span>
            </div>
          )}
        </div>
      </div>

      {/* Rank progression */}
      <div style={{ background: isDark ? "rgba(255,255,255,.04)" : "#fff", border: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`, borderRadius: 14, padding: "14px 12px", marginBottom: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", color: "#6b7280", marginBottom: 14 }}>
          Rank Progression
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          {CHESS_RANKS.map((r) => (
            <RankStep key={r.id} rank={r} isDark={isDark}
              isActive={r.id === data.rank.id}
              isUnlocked={CHESS_RANKS.indexOf(r) <= CHESS_RANKS.indexOf(data.rank)}
            />
          ))}
        </div>
      </div>

      {/* Quick stats */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <StatCard icon={<Trophy size={16} />} label="Topics Attempted" value={attempted} />
        <StatCard icon={<Target size={16} />} label="Growth Cards" value={wrongCount} color="#ef4444" />
        <StatCard icon={<BookOpen size={16} />} label="Bookmarks" value={bookmarks} color="#4a7cf7" />
      </div>

      {/* Topic breakdown */}
      {topicRows.length > 0 && (
        <div style={{ background: isDark ? "rgba(255,255,255,.04)" : "#fff", border: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`, borderRadius: 14, padding: "14px 16px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", color: "#6b7280", marginBottom: 12 }}>
            Topic Scores
          </div>
          {topicRows.slice(0, 10).map((t) => {
            const pct = t.rec.bestPct || 0;
            const col = pct >= 90 ? "#22c55e" : pct >= 70 ? "#f59e0b" : "#4a7cf7";
            return (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: isDark ? "#e2e4e9" : "#181a22", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: 3 }}>
                    {t.topic}
                  </div>
                  <div style={{ height: 3, borderRadius: 2, background: isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.07)", overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: col, borderRadius: 2, transition: "width .4s" }} />
                  </div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: col, minWidth: 32, textAlign: "right" }}>{pct}%</span>
              </div>
            );
          })}
        </div>
      )}

      {topicRows.length === 0 && (
        <div style={{ textAlign: "center", padding: "32px 0", color: "#6b7280" }}>
          <BarChart2 size={32} style={{ marginBottom: 10, opacity: 0.3 }} />
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>No attempts yet</div>
          <div style={{ fontSize: 12 }}>Complete a quiz to see your topic scores here.</div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// STRENGTHS TAB  (AI-powered)
// ══════════════════════════════════════════════════════════════════════════════

const STRENGTHS_SYSTEM = `You are a learning coach for a developer studying app. You receive a JSON array of quiz topics the user has attempted, with their scores, attempts, trends, and wrong question counts.

Respond ONLY with valid JSON (no markdown fences, no prose):
{
  "strengths": [
    { "title": "short title", "body": "2-3 sentence explanation" }
  ],
  "growthAreas": [
    { "title": "short title", "body": "1-2 sentence explanation + concrete next step" }
  ],
  "summary": "1-2 sentence motivating summary"
}

Keep language direct, practical, and encouraging. 3-5 strengths, 3-5 growth areas max.`;

function buildPayload() {
  const progress = loadProgress();
  const wrongIds = loadWrongIds();
  const topicMap = Object.fromEntries(quizLibrary.map((t) => [t.id, t]));
  return Object.entries(progress)
    .filter(([, r]) => r.attempts > 0)
    .map(([id, r]) => {
      const topic   = topicMap[id];
      const history = (r.history || []).slice(-5);
      const trend   = history.length >= 2 ? history[history.length - 1].pct - history[0].pct : 0;
      const topicQIds = new Set((topic?.questions || []).map((q) => q.id));
      return {
        topic: topic?.topic || id,
        stack: topic?.stack || "",
        bestPct: r.bestPct, attempts: r.attempts, totalXP: r.totalXP,
        trend, wrongCount: Object.keys(wrongIds).filter((wid) => topicQIds.has(wid)).length,
        totalQ: topic?.questions?.length || 0,
      };
    });
}

function StrengthsTab({ isDark, onOpenFlashcards }) {
  const { call, loading, error, apiKey, setApiKey } = useClaudeAPI();
  const [data, setData] = useState(null);
  const [hasFetched, setHasFetched] = useState(false);
  const [keyInput, setKeyInput] = useState("");

  const handleSaveKey = () => {
    const k = keyInput.trim();
    if (k.startsWith("sk-ant-")) { setApiKey(k); setKeyInput(""); }
  };

  const payload = buildPayload();
  const hasData = payload.length > 0;

  const fetchAnalysis = useCallback(async () => {
    if (!apiKey || !hasData) return;
    setHasFetched(true);
    const raw = await call({
      system: STRENGTHS_SYSTEM,
      messages: [{ role: "user", content: JSON.stringify(payload) }],
      max_tokens: 900,
    });
    if (!raw) return;
    try {
      const clean = raw.replace(/```json|```/g, "").trim();
      setData(JSON.parse(clean));
    } catch { setData(null); }
  }, [apiKey, call, hasData, payload]);

  useEffect(() => {
    if (apiKey && !hasFetched && hasData) fetchAnalysis();
  }, [apiKey, hasFetched, hasData, fetchAnalysis]);

  return (
    <div style={{ overflowY: "auto", flex: 1, padding: "16px 16px 24px" }}>
      {/* API key gate — shown inline when no key is set */}
      {!apiKey ? (
        <div style={{
          borderRadius: 16, border: `1px solid ${isDark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"}`,
          background: isDark ? "rgba(255,255,255,.03)" : "#fff",
          padding: "24px 20px", textAlign: "center",
        }}>
          <Key size={28} color="#c9a84c" style={{ marginBottom: 12 }} />
          <div style={{ fontSize: 15, fontWeight: 700, color: isDark ? "#e2e4e9" : "#181a22", marginBottom: 6 }}>Connect your Claude API key</div>
          <div style={{ fontSize: 12.5, color: "#6b7280", lineHeight: 1.6, marginBottom: 16 }}>
            This feature uses Claude AI to generate personalised insights.<br />
            Your key is stored only in your browser.
          </div>
          <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer"
            style={{ fontSize: 12, color: "#4a7cf7", display: "block", marginBottom: 16 }}>
            Get a free API key →
          </a>
          <div style={{ display: "flex", gap: 8, maxWidth: 320, margin: "0 auto" }}>
            <input
              type="password" placeholder="sk-ant-api03-…"
              value={keyInput} onChange={e => setKeyInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleSaveKey(); }}
              style={{
                flex: 1, padding: "9px 12px", borderRadius: 8, border: `1px solid ${isDark ? "rgba(255,255,255,.15)" : "rgba(0,0,0,.18)"}`,
                background: isDark ? "rgba(255,255,255,.06)" : "#f9f9fc",
                color: isDark ? "#e2e4e9" : "#181a22", fontSize: 13, fontFamily: "monospace",
                outline: "none",
              }}
            />
            <button onClick={handleSaveKey} disabled={!keyInput.trim()}
              style={{ padding: "9px 16px", borderRadius: 8, border: "none", background: "#c9a84c", color: "#111", fontWeight: 700, fontSize: 13, cursor: keyInput.trim() ? "pointer" : "default", opacity: keyInput.trim() ? 1 : 0.5 }}>
              Save
            </button>
          </div>
        </div>
      ) : !hasData ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: "#6b7280" }}>
          <Sparkles size={32} style={{ marginBottom: 12, opacity: 0.3 }} />
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>No data yet</div>
          <div style={{ fontSize: 12 }}>Complete some quizzes first, then come back for your analysis.</div>
        </div>
      ) : loading ? (
        <div style={{ textAlign: "center", padding: "48px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, color: "#c9a84c" }}>
            <RefreshCw size={18} className="spin" />
            <span style={{ fontSize: 14, fontWeight: 600 }}>Analyzing your progress…</span>
          </div>
        </div>
      ) : error ? (
        <div style={{ textAlign: "center", padding: "32px 0" }}>
          <div style={{ fontSize: 13, color: "#ef4444", marginBottom: 12 }}>{error}</div>
          <button onClick={fetchAnalysis} style={{ padding: "8px 20px", borderRadius: 8, border: "none", background: "#c9a84c", color: "#111", fontWeight: 700, cursor: "pointer" }}>
            Retry
          </button>
        </div>
      ) : data ? (
        <>
          {data.summary && (
            <div style={{ background: isDark ? "rgba(201,168,76,.08)" : "rgba(201,168,76,.1)", border: "1px solid rgba(201,168,76,.25)", borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: 13.5, color: isDark ? "#e2e4e9" : "#181a22", lineHeight: 1.6, fontStyle: "italic" }}>
              {data.summary}
            </div>
          )}
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", color: "#22c55e", marginBottom: 10 }}>Strengths</div>
          {(data.strengths || []).map((s, i) => (
            <div key={i} style={{ background: isDark ? "rgba(34,197,94,.06)" : "rgba(34,197,94,.05)", border: "1px solid rgba(34,197,94,.2)", borderRadius: 12, padding: "12px 14px", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <TrendingUp size={14} color="#22c55e" />
                <span style={{ fontSize: 13, fontWeight: 700, color: isDark ? "#e2e4e9" : "#181a22" }}>{s.title}</span>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: isDark ? "#9ba3af" : "#4b5563", lineHeight: 1.55 }}>{s.body}</p>
            </div>
          ))}
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", color: "#f59e0b", margin: "16px 0 10px" }}>Growth Areas</div>
          {(data.growthAreas || []).map((g, i) => (
            <div key={i} style={{ background: isDark ? "rgba(245,158,11,.06)" : "rgba(245,158,11,.05)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 12, padding: "12px 14px", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <TrendingDown size={14} color="#f59e0b" />
                <span style={{ fontSize: 13, fontWeight: 700, color: isDark ? "#e2e4e9" : "#181a22" }}>{g.title}</span>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: isDark ? "#9ba3af" : "#4b5563", lineHeight: 1.55 }}>{g.body}</p>
            </div>
          ))}
          <button onClick={fetchAnalysis} style={{ display: "flex", alignItems: "center", gap: 6, margin: "14px auto 0", padding: "8px 18px", borderRadius: 8, background: "none", border: `1px solid ${isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)"}`, color: "#6b7280", fontSize: 12, cursor: "pointer" }}>
            <RefreshCw size={12} /> Refresh analysis
          </button>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <button onClick={fetchAnalysis} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 24px", borderRadius: 12, border: "none", background: "#c9a84c", color: "#111", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
            <Sparkles size={16} /> Analyze my progress
          </button>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN VIEW
// ══════════════════════════════════════════════════════════════════════════════
export default function StatusView({ isDark, onToggleDark, onBack, onGoHome, onOpenSettings, onOpenFlashcards }) {
  const ready = useMountDelay();
  const [tab, setTab] = useState("stats");

  const TABS = [
    { id: "stats",     label: "Stats"     },
    { id: "strengths", label: "Strengths" },
  ];

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      <TopBar
        title="Status"
        onBack={onBack}
        isDark={isDark} onToggleDark={onToggleDark}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        shareText="Check out my progress on CodeBreeder! #CodeBreeder"
      />

      {/* Skeleton while !ready — mirrors StatsTab layout precisely */}
      {!ready && (
        <div style={{ display:"flex", flexDirection:"column" }}>
          {/* Fake tab bar */}
          <div style={{ display:"flex", borderBottom:`1px solid ${isDark?"rgba(255,255,255,.07)":"rgba(0,0,0,.08)"}`, flexShrink:0 }}>
            {[0,70].map(d => (
              <div key={d} className="skel-line" style={{ flex:1, height:42, borderRadius:0, animationDelay:`${d}ms` }} />
            ))}
          </div>
          <div style={{ padding:"16px 16px", display:"flex", flexDirection:"column", gap:12 }}>
            {/* Rank hero card */}
            <div className="skel-card" style={{ height:100, borderRadius:16, alignItems:"center", gap:16 }}>
              <div className="skel-badge" style={{ width:56, height:56, borderRadius:"50%", flexShrink:0 }} />
              <div style={{ flex:1, display:"flex", flexDirection:"column", gap:8 }}>
                <div className="skel-line" style={{ width:"30%", height:9, borderRadius:4 }} />
                <div className="skel-line" style={{ width:"55%", height:18, borderRadius:5 }} />
                <div className="skel-line" style={{ height:4, borderRadius:2 }} />
                <div className="skel-line" style={{ width:"50%", height:9, borderRadius:4 }} />
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:6, flexShrink:0 }}>
                <div className="skel-line" style={{ width:52, height:18, borderRadius:5 }} />
                <div className="skel-line" style={{ width:36, height:9, borderRadius:4 }} />
              </div>
            </div>
            {/* Rank progression card */}
            <div className="skel-card" style={{ height:80, borderRadius:14 }}>
              <div style={{ flex:1, display:"flex", flexDirection:"column", gap:10 }}>
                <div className="skel-line" style={{ width:"40%", height:9, borderRadius:4 }} />
                <div style={{ display:"flex", justifyContent:"space-between" }}>
                  {[0,40,80,120,160,200].map(d => (
                    <div key={d} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                      <div className="skel-badge" style={{ width:22, height:22, borderRadius:"50%" }} />
                      <div className="skel-line" style={{ width:28, height:8, borderRadius:4 }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Quick stats — vertical cards matching StatCard shape */}
            <div style={{ display:"flex", gap:8 }}>
              {[0,50,100].map(d => (
                <div key={d} className="skel-stat" style={{
                  flex:"1 1 0", minWidth:70,
                  display:"flex", flexDirection:"column", alignItems:"center",
                  padding:"12px 8px", gap:6, animationDelay:`${d}ms`
                }}>
                  <div className="skel-badge" style={{ width:18, height:18, borderRadius:"50%" }} />
                  <div className="skel-line" style={{ width:"55%", height:16, borderRadius:4 }} />
                  <div className="skel-line" style={{ width:"75%", height:9, borderRadius:4 }} />
                </div>
              ))}
            </div>
            {/* Topic scores container */}
            <div className="skel-card" style={{ borderRadius:14, flexDirection:"column", alignItems:"stretch", padding:"14px 16px", height:150, gap:10 }}>
              <div className="skel-line" style={{ width:"35%", height:9, borderRadius:4 }} />
              {[0,40,80,120].map(d => (
                <div key={d} style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ flex:1, display:"flex", flexDirection:"column", gap:4 }}>
                    <div className="skel-line" style={{ width:`${60+d/4}%`, height:10, borderRadius:4 }} />
                    <div className="skel-line" style={{ height:3, borderRadius:2 }} />
                  </div>
                  <div className="skel-line" style={{ width:28, height:10, borderRadius:4 }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab bar */}
      <div style={{
        display: ready ? "flex" : "none", borderBottom: `1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`,
        flexShrink: 0,
      }}>
        {TABS.map(({ id, label }) => {
          const active = tab === id;
          return (
            <button key={id} onClick={() => setTab(id)} style={{
              flex: 1, padding: "12px 0", border: "none", background: "transparent", cursor: "pointer",
              borderBottom: `2.5px solid ${active ? "#c9a84c" : "transparent"}`,
              color: active ? "#c9a84c" : (isDark ? "#6b7280" : "#9ba3af"),
              fontSize: 13, fontWeight: active ? 700 : 500, transition: "all .15s",
            }}>
              {label}
            </button>
          );
        })}
      </div>

      {ready && tab === "stats"     && <StatsTab     isDark={isDark} onOpenFlashcards={onOpenFlashcards} />}
      {ready && tab === "strengths" && <StrengthsTab isDark={isDark} onOpenFlashcards={onOpenFlashcards} />}
    </div>
  );
}
