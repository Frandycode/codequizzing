/**
 * StudyGuideView.jsx — AI-generated study guide for a specific topic.
 *
 * Sends the full question set (questions + correct answers + rationales + hints)
 * to Claude and streams back a structured guide:
 *   Overview → Key Concepts → Common Pitfalls → Practice Tips → Quick Reference
 */
import { useState, useEffect, useCallback } from "react";
import {
  RefreshCw, Key, Copy, Check, ChevronDown, ChevronUp, Sparkles,
} from "lucide-react";
import { GiOpenBook } from "react-icons/gi";
import TopBar     from "../components/TopBar";
import ApiKeyGate from "../components/ApiKeyGate";
import { useClaudeAPI } from "../hooks/useClaudeAPI";
import { useMountDelay } from "../hooks/useMountDelay";

// ── Prompt ───────────────────────────────────────────────────────────────────
const SYSTEM = `You are an expert technical educator generating a study guide for a developer learning app.
You receive a quiz topic name and its full question bank (questions, correct answers, rationales, hints).

Respond ONLY with valid XML in this exact shape — no prose or markdown outside the tags:

<guide>
  <overview>2-3 sentence intro explaining what this topic is and why it matters.</overview>

  <concepts>
    <concept>
      <title>Short concept name</title>
      <body>2-4 sentence explanation. Be concrete. Use examples where relevant.</body>
    </concept>
    <!-- 4-7 concepts drawn directly from the question bank -->
  </concepts>

  <pitfalls>
    <pitfall>One common mistake or misconception, written as a warning (1-2 sentences).</pitfall>
    <!-- 3-5 pitfalls -->
  </pitfalls>

  <tips>
    <tip>One actionable practice or memory technique (1 sentence).</tip>
    <!-- 3-5 tips -->
  </tips>

  <reference>
    <!-- Key facts as compact one-liners — great for quick review -->
    <fact><label>Short label</label><value>Short value</value></fact>
    <!-- 4-8 facts -->
  </reference>
</guide>`;

// ── XML parser ────────────────────────────────────────────────────────────────
function parseGuide(xml) {
  const getTag = (t, src) => { const m = src?.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, "i")); return m ? m[1].trim() : ""; };
  const getAll = (t, src) => { const re = new RegExp(`<${t}[^>]*>[\\s\\S]*?</${t}>`, "gi"); return [...(src?.matchAll(re) || [])].map((m) => m[0]); };

  const overview  = getTag("overview", xml);
  const tips_raw  = getAll("tip",      getTag("tips",      xml)).map((i) => getTag("tip", i));
  const pitfalls  = getAll("pitfall",  getTag("pitfalls",  xml)).map((i) => getTag("pitfall", i));
  const concepts  = getAll("concept",  getTag("concepts",  xml)).map((i) => ({
    title: getTag("title", i),
    body:  getTag("body",  i),
  }));
  const reference = getAll("fact",     getTag("reference", xml)).map((i) => ({
    label: getTag("label", i),
    value: getTag("value", i),
  }));

  return { overview, concepts, pitfalls, tips: tips_raw, reference };
}

// ── Build user message ────────────────────────────────────────────────────────
function buildPrompt(lesson) {
  const qLines = lesson.questions.map((q, i) => {
    const correct = q.answerOptions.find((o) => o.isCorrect);
    return `Q${i + 1}: ${q.question}\nAnswer: ${correct?.text}\nWhy: ${correct?.rationale}\nHint: ${q.hint || "—"}`;
  }).join("\n\n");
  return `Topic: ${lesson.topic} (${lesson.stack})\n\nQuestion bank:\n\n${qLines}`;
}

// ── Section toggle ────────────────────────────────────────────────────────────
function Section({ title, color, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="sgv-section">
      <button className="sgv-section-hdr" style={{ "--sec-color": color }} onClick={() => setOpen((o) => !o)}>
        <span className="sgv-section-title" style={{ color }}>{title}</span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && <div className="sgv-section-body">{children}</div>}
    </div>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function StudyGuideView({ lesson, isDark, onToggleDark, onBack, onGoHome, onOpenSettings }) {
  const ready = useMountDelay();
  const { apiKey, setApiKey, call, loading, error } = useClaudeAPI();
  const [guide,     setGuide]     = useState(null);
  const [showKeyUI, setShowKeyUI] = useState(false);
  const [copied,    setCopied]    = useState(false);

  // Guard: if no lesson was passed, show a friendly message
  if (!lesson) {
    return (
      <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
        <TopBar title="Study Guide" onBack={onBack} isDark={isDark} onToggleDark={onToggleDark}
          onGoHome={onGoHome} onOpenSettings={onOpenSettings}
          shareText="Studying with CodeBreeder! #CodeBreeder" />
        <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
          <div style={{ fontSize:36, marginBottom:16 }}><GiOpenBook /></div>
          <div style={{ fontSize:16, fontWeight:700, color: isDark?"#e2e4e9":"#181a22", marginBottom:8 }}>
            Pick a topic first
          </div>
          <div style={{ fontSize:13, color:"#6b7280", lineHeight:1.6, maxWidth:260 }}>
            Go to Practice → Quiz, open any topic, then tap "Study Guide" after finishing a session.
          </div>
        </div>
      </div>
    );
  }

  const generate = useCallback(async () => {
    if (!apiKey) { setShowKeyUI(true); return; }
    setGuide(null);
    try {
      const prompt = buildPrompt(lesson);
      const xml = await call([{ role: "user", content: prompt }], SYSTEM, { maxTokens: 1800 });
      setGuide(parseGuide(xml));
    } catch (e) {
      if (e.message === "NO_KEY") setShowKeyUI(true);
    }
  }, [apiKey, call, lesson]);

  useEffect(() => {
    if (apiKey && !guide) generate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiKey]);

  const handleCopy = () => {
    if (!guide) return;
    const text = [
      `# Study Guide: ${lesson.topic}`,
      "",
      guide.overview,
      "",
      "## Key Concepts",
      ...guide.concepts.map((c) => `### ${c.title}\n${c.body}`),
      "",
      "## Common Pitfalls",
      ...guide.pitfalls.map((p) => `• ${p}`),
      "",
      "## Practice Tips",
      ...guide.tips.map((t) => `• ${t}`),
      "",
      "## Quick Reference",
      ...guide.reference.map((f) => `${f.label}: ${f.value}`),
    ].join("\n");
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      {showKeyUI && (
        <ApiKeyGate
          isDark={isDark}
          onSave={(k) => { setApiKey(k); setShowKeyUI(false); }}
          onDismiss={() => setShowKeyUI(false)}
        />
      )}

      <TopBar
        title="Study Guide"
        onBack={onBack}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        isDark={isDark}
        onToggleDark={onToggleDark}
        shareText={`Studying ${lesson.topic} on CodeBreeder!`}
      />

      {/* Topic header */}
      <div className="sgv-topic-header">
        <div className="sgv-topic-name">{lesson.topic}</div>
        <div className="sgv-topic-stack">{lesson.stack} · {lesson.questions.length} questions</div>
      </div>

      {/* Toolbar */}
      <div className="sgv-toolbar">
        <button className="sgv-tool-btn" onClick={generate} disabled={loading} title="Regenerate">
          <RefreshCw size={13} className={loading ? "spin" : ""} />
          {loading ? "Generating…" : "Regenerate"}
        </button>
        <button className="sgv-tool-btn" onClick={() => setShowKeyUI(true)} title="API key">
          <Key size={13} />
          {apiKey ? "Change key" : "Set API key"}
        </button>
        {guide && (
          <button className="sgv-tool-btn accent" onClick={handleCopy} title="Copy as markdown">
            {copied ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy</>}
          </button>
        )}
      </div>

      <div className="sgv-body">
        {!ready && (
          <div style={{ display:"flex", flexDirection:"column", gap:10, padding:"8px 0" }}>
            {[100, 75, 90, 60, 85, 70, 55].map((w, i) => (
              <div key={i} className="skel-line" style={{ width:`${w}%`, height:11, borderRadius:6, animationDelay:`${i*70}ms` }} />
            ))}
          </div>
        )}
        {ready && <>
        {/* No key yet */}
        {!apiKey && !loading && (
          <div className="sg-key-banner" style={{ margin: 0 }}>
            <Sparkles size={18} style={{ color: "#a78bfa", flexShrink: 0 }} />
            <div className="sg-key-banner-text">
              <div className="sg-key-banner-title">AI-powered study guide</div>
              <div className="sg-key-banner-sub">Connect your Claude API key to generate a custom guide for this topic.</div>
            </div>
            <button className="sg-key-btn" onClick={() => setShowKeyUI(true)}>Connect</button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="sgv-skeleton">
            <div className="sgv-spinner-wrap">
              <div className="sg-spinner" />
              <div className="sg-loading-text">Generating your personalised guide…</div>
            </div>
            {[100, 85, 70, 95, 60, 80, 50, 90].map((w, i) => (
              <div key={i} className="skel-line" style={{ width: `${w}%`, height: 11, borderRadius: 6, animationDelay: `${i * 80}ms` }} />
            ))}
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="sg-error">
            <div className="sg-error-title">Generation failed</div>
            <div className="sg-error-msg">{error}</div>
            <div className="sg-error-actions">
              <button className="sg-retry-btn" onClick={generate}>Try again</button>
              <button className="sg-key-link" onClick={() => setShowKeyUI(true)}>
                <Key size={12} /> Change key
              </button>
            </div>
          </div>
        )}

        {/* Guide content */}
        {guide && !loading && (
          <>
            {/* Overview */}
            <div className="sgv-overview">{guide.overview}</div>

            {/* Key Concepts */}
            {guide.concepts?.length > 0 && (
              <Section title="Key Concepts" color="#4d7cfe">
                {guide.concepts.map((c, i) => (
                  <div key={i} className="sgv-concept">
                    <div className="sgv-concept-title">{c.title}</div>
                    <div className="sgv-concept-body">{c.body}</div>
                  </div>
                ))}
              </Section>
            )}

            {/* Common Pitfalls */}
            {guide.pitfalls?.length > 0 && (
              <Section title="Common Pitfalls" color="#f87171" defaultOpen={false}>
                {guide.pitfalls.map((p, i) => (
                  <div key={i} className="sgv-pitfall">
                    <span className="sgv-pitfall-icon">⚠</span>
                    <span>{p}</span>
                  </div>
                ))}
              </Section>
            )}

            {/* Practice Tips */}
            {guide.tips?.length > 0 && (
              <Section title="Practice Tips" color="#4ade80" defaultOpen={false}>
                {guide.tips.map((t, i) => (
                  <div key={i} className="sgv-tip">
                    <span className="sgv-tip-icon">✓</span>
                    <span>{t}</span>
                  </div>
                ))}
              </Section>
            )}

            {/* Quick Reference */}
            {guide.reference?.length > 0 && (
              <Section title="Quick Reference" color="#fbbf24" defaultOpen={false}>
                <div className="sgv-ref-grid">
                  {guide.reference.map((f, i) => (
                    <div key={i} className="sgv-ref-item">
                      <div className="sgv-ref-label">{f.label}</div>
                      <div className="sgv-ref-value">{f.value}</div>
                    </div>
                  ))}
                </div>
              </Section>
            )}
          </>
        )}
        </>}
      </div>
    </div>
  );
}
