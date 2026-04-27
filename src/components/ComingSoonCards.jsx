/**
 * ComingSoonCards.jsx
 * Feature cards using custom dark-background images directly (no coloured box).
 */
import { FlashcardsIcon, ProjectIdeasIcon, StrengthsIcon, StudyGuideIcon } from "./CustomIcons";

export default function ComingSoonCards({ onStrengths, onFlashcards, onStudyGuide, onProjectIdeas, hasLesson }) {
  return (
    <>
      {/* ── Strengths & Growth ── */}
      <button
        className={`analyze-card${onStrengths ? " clickable" : ""}`}
        onClick={onStrengths} disabled={!onStrengths}
      >
        <StrengthsIcon size={48} />
        <div className="analyze-text">
          <div className="analyze-title">Strengths and Growth Areas</div>
          <div className="analyze-desc">Get an AI-powered summary of your strengths and where to focus next.</div>
        </div>
        <div className={`cs-badge${onStrengths ? " live" : ""}`}>{onStrengths ? "AI" : "Soon"}</div>
      </button>

      <div className="section-title" style={{ marginTop: 0, marginBottom: 10, fontSize: 14 }}>Keep Learning</div>

      <div className="cs-grid">
        {/* ── Flashcards ── */}
        <button className={`cs-card${onFlashcards ? " clickable" : ""}`} onClick={onFlashcards} disabled={!onFlashcards}>
          <FlashcardsIcon size={44} />
          <div>
            <div className="cs-card-title">
              Flashcards {onFlashcards && <span className="cs-card-live">Live</span>}
            </div>
            <div className="cs-card-desc">Flip through cards. Free study, drill, or blitz.</div>
          </div>
        </button>

        {/* ── Study Guide ── */}
        <button
          className={`cs-card${onStudyGuide && hasLesson ? " clickable" : ""}`}
          onClick={onStudyGuide && hasLesson ? onStudyGuide : undefined}
          disabled={!onStudyGuide || !hasLesson}
          title={!hasLesson ? "Available after selecting a topic" : undefined}
        >
          <StudyGuideIcon size={44} />
          <div>
            <div className="cs-card-title">
              Study Guide {onStudyGuide && hasLesson && <span className="cs-card-live ai">AI</span>}
            </div>
            <div className="cs-card-desc">
              {hasLesson ? "AI guide for this topic — concepts, pitfalls, tips." : "Select a topic to generate a guide."}
            </div>
          </div>
        </button>

        {/* ── Project Ideas ── */}
        <button
          className={`cs-card${onProjectIdeas ? " clickable" : ""}`}
          onClick={onProjectIdeas} disabled={!onProjectIdeas}
          style={{ gridColumn: "1 / -1" }}
        >
          <ProjectIdeasIcon size={44} />
          <div>
            <div className="cs-card-title">
              Project Ideas {onProjectIdeas && <span className="cs-card-live" style={{ background:"#7c3aed22", color:"#a78bfa" }}>Live</span>}
            </div>
            <div className="cs-card-desc">Real projects matched to your skill level — Beginner, Advanced, and Pro.</div>
          </div>
        </button>
      </div>
    </>
  );
}
