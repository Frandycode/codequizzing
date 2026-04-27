/**
 * PuzzleEngine.jsx
 * Fill-in-the-blank drag/tap engine.
 *
 * Props:
 *   question  — { prompt, lines, tokens, answer, hint, output? }
 *   isDark
 *   onNext(score) — called when user taps "Next" after seeing result
 *   onClose       — X / back handler
 *   mode          — "puzzle" (kept for future theming)
 */
import { useState, useMemo, useRef } from "react";
import { X, RotateCcw, Lightbulb } from "lucide-react";

const ACCENT = "#a78bfa";

export default function PuzzleEngine({ question, isDark, onNext, onClose, showClose = true, onSubmit,
  showHint: showHintProp,    // controlled from outside (optional)
  onToggleHint,              // called by outside to toggle hint
}) {
  const totalBlanks = question.answer.length;

  const [filled,   setFilled]   = useState(Array(totalBlanks).fill(null));
  const [usedIdx,  setUsedIdx]  = useState(new Set());
  const [_showHint, _setShowHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  // Use controlled prop if provided, else internal state
  const showHint = showHintProp !== undefined ? showHintProp : _showHint;
  const [result,   setResult]   = useState(null);   // null | "pass" | "fail"
  const [score,    setScore]    = useState(0);
  const scoreRef   = useRef(0);  // reliable score for handleNext (avoids stale closure)

  const shuffledTokens = useMemo(
    () => [...question.tokens].sort(() => Math.random() - 0.5),
    [question]
  );

  const nextBlank = filled.indexOf(null);

  const handleTokenTap = (ti, text) => {
    if (usedIdx.has(ti) || nextBlank === -1 || result) return;
    const nf = [...filled];
    nf[nextBlank] = { tokenIdx: ti, text };
    setFilled(nf);
    setUsedIdx(p => new Set([...p, ti]));
  };

  const handleBlankTap = (bi) => {
    if (result) return;
    const slot = filled[bi];
    if (!slot) return;
    const nf = [...filled];
    nf[bi] = null;
    setFilled(nf);
    setUsedIdx(p => { const n = new Set(p); n.delete(slot.tokenIdx); return n; });
  };

  const handleReset = () => {
    setFilled(Array(totalBlanks).fill(null));
    setUsedIdx(new Set());
    setResult(null);
    setScore(0);
  };

  const handleSubmit = () => {
    if (filled.some(f => f === null)) return;
    const userAns = filled.map(f => f.text);
    const correct = question.answer.every((a, i) => a === userAns[i]);
    const s = correct ? (hintUsed ? 75 : 100) : 0;
    scoreRef.current = s;
    setScore(s);
    const r = correct ? "pass" : "fail";
    setResult(r);
    onSubmit?.({ result: r, filled, score: s });
  };

  // "Next Question" — always advances regardless of pass/fail
  const handleNext = () => onNext(scoreRef.current);

  const filledCount = filled.filter(Boolean).length;

  let blankCounter = 0;
  const renderLine = (line, li) => (
    <div key={li} style={{ display:"flex", flexWrap:"wrap", alignItems:"center", minHeight:28, fontFamily:"monospace", fontSize:14, lineHeight:"1.6" }}>
      {line.parts.map((part, pi) => {
        if (part.type === "fixed") {
          return <span key={pi} style={{ color:"#e2e4e9", whiteSpace:"pre" }}>{part.text}</span>;
        }
        const bi = blankCounter++;
        const slot = filled[bi];
        return (
          <button key={pi} onClick={() => handleBlankTap(bi)} style={{
            display:"inline-flex", alignItems:"center", justifyContent:"center",
            minWidth: slot ? "auto" : 32, padding: slot ? "2px 10px" : "2px 6px",
            height:28, borderRadius:6, margin:"0 2px",
            border:`1.5px dashed ${slot ? ACCENT : "rgba(255,255,255,.3)"}`,
            background: slot ? `${ACCENT}20` : "transparent",
            color: slot ? ACCENT : "#4b5563",
            fontSize:13, fontWeight:600, fontFamily:"monospace",
            cursor: (slot && !result) ? "pointer" : "default",
            transition:"all .15s",
          }}>
            {slot ? slot.text : "?"}
          </button>
        );
      })}
    </div>
  );

  return (
    <div style={{ display:"flex", flexDirection:"column", background: isDark ? "#161920" : "#f4f5f9", borderRadius:16, overflow:"hidden", border:`1px solid ${isDark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"}`, position: "relative" }}>

      {/* Prompt bar */}
      <div style={{ display:"flex", alignItems:"center", gap:10, background:ACCENT, padding:"12px 16px" }}>
        {showClose && (
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", padding:2, color:"#fff", display:"flex", alignItems:"center" }}>
            <X size={16} />
          </button>
        )}
        <span style={{ flex:1, fontSize:14, fontWeight:700, color:"#fff", lineHeight:1.35 }}>{question.prompt}</span>
      </div>

      {/* Code area */}
      <div style={{ background:"#0d0f15", margin:16, borderRadius:10, padding:"14px 16px", border:"1px solid rgba(255,255,255,.08)" }}>
        {(() => { blankCounter = 0; return question.lines.map((line, li) => renderLine(line, li)); })()}
      </div>

      {/* Expected output */}
      {question.output && (
        <div style={{ margin:"-4px 16px 8px" }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:".06em", textTransform:"uppercase", color:ACCENT, marginBottom:4 }}>Output</div>
          <div style={{ background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.08)", borderRadius:8, padding:"8px 12px", fontFamily:"monospace", fontSize:14, color:"#e2e4e9" }}>
            {question.output}
          </div>
        </div>
      )}

      {/* Fill counter */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"6px 16px 8px" }}>
        <span style={{ fontSize:13, fontWeight:600, color:"#6b7280" }}>Tap to fill:</span>
        <span style={{ background:ACCENT, color:"#fff", borderRadius:999, padding:"3px 12px", fontSize:12, fontWeight:700 }}>
          {filledCount} of {totalBlanks}
        </span>
      </div>

      {/* Token bank */}
      <div style={{ background:"rgba(255,255,255,.04)", margin:"0 16px", borderRadius:10, padding:"12px 10px", display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center", minHeight:52 }}>
        {shuffledTokens.map((tok, ti) => {
          const used = usedIdx.has(ti);
          return (
            <button key={ti} onClick={() => handleTokenTap(ti, tok)} disabled={used || !!result} style={{
              padding:"6px 14px", borderRadius:8,
              border:`1.5px dashed ${used ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.3)"}`,
              background: used ? "transparent" : "rgba(255,255,255,.05)",
              color: used ? "#2d3140" : "#e2e4e9",
              fontSize:13, fontWeight:600, fontFamily:"monospace",
              cursor:(used || !!result) ? "default" : "pointer",
              transition:"all .15s",
            }}>
              {tok}
            </button>
          );
        })}
      </div>

      {/* Hint */}
      {showHint && (
        <div style={{ margin:"8px 16px 0", background:"rgba(251,191,36,.08)", border:"1px solid rgba(251,191,36,.3)", borderRadius:8, padding:"8px 12px", fontSize:12.5, color:"#fbbf24", fontStyle:"italic" }}>
          <Lightbulb size={13} style={{ flexShrink:0, marginTop:1 }} /> {question.hint}
        </div>
      )}

      {/* Action bar — only shown before submit */}
      {!result && (
        <div style={{ display:"flex", gap:8, padding:"12px 16px 16px" }}>
          <button onClick={handleReset} style={{ width:40, height:40, borderRadius:10, flexShrink:0, border:`1px solid ${isDark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)"}`, background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#6b7280" }}>
            <RotateCcw size={15} />
          </button>
          <button onClick={handleSubmit} disabled={filledCount < totalBlanks} style={{ flex:1, padding:"10px 0", borderRadius:10, border:"none", background: filledCount===totalBlanks ? ACCENT : "rgba(255,255,255,.06)", color: filledCount===totalBlanks ? "#fff" : "#4b5563", fontSize:14, fontWeight:700, cursor: filledCount===totalBlanks ? "pointer" : "not-allowed", transition:"all .15s" }}>
            Submit
          </button>
        </div>
      )}

    </div>
  );
}
