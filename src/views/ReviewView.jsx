/**
 * ReviewView.jsx — Post-quiz review.
 * Last question shows "Exit" button instead of disabled "Next".
 */
import { useState } from "react";
import { Check, Bookmark, BookmarkCheck } from "lucide-react";
import TopBar from "../components/TopBar";
import ProgRow from "../components/ProgRow";
import { LABELS } from "../data/shared/constants";
import { loadBookmarks, toggleBookmark } from "../utils/storage";

export default function ReviewView({ lesson, questions, answers, mode: modeName, isDark, onToggleDark, onClose, onGoHome }) {
  const [idx,       setIdx]       = useState(0);
  const [bookmarks, setBookmarks] = useState(() => loadBookmarks());
  const q       = questions[idx];
  const userAns = answers[idx];
  const isLast  = idx === questions.length - 1;

  const handleBookmark = () => setBookmarks(toggleBookmark(q?.id));

  return (
    <div className={`app${isDark ? "" : " light"}`} style={{ display: "flex", flexDirection: "column" }}>
      <TopBar
        title={lesson.topic}
        onBack={onClose}
        onGoHome={onGoHome}
        onOpenSettings={onOpenSettings}
        isDark={isDark}
        onToggleDark={onToggleDark}
        shareText={`Reviewing ${lesson.topic} on CodeBreeder!`}
        mode={modeName}
      />

      <ProgRow total={questions.length} current={idx} answers={answers} />

      <div className="q-area">
        <div className="q-num-row">
          <div className="q-num">{idx + 1}.</div>
          <button
            className={`bookmark-btn${bookmarks.has(q?.id) ? " active" : ""}`}
            onClick={handleBookmark}
            title={bookmarks.has(q?.id) ? "Remove bookmark" : "Bookmark"}
            aria-label={bookmarks.has(q?.id) ? "Remove bookmark" : "Bookmark"}
          >
            {bookmarks.has(q?.id) ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          </button>
        </div>
        <div className="q-text">{q.question}</div>

        <div className="options">
          {q.answerOptions.map((opt, i) => (
            <button key={i} className={`opt${opt.isCorrect ? " correct" : " dim"}`} disabled>
              <div className="opt-letter">{LABELS[i]}</div>
              <div className="opt-body">
                {opt.isCorrect && (
                  <div className="correct-tag">
                    <Check size={10} /> Right answer
                    {userAns !== "correct" && (
                      <span className="note">
                        {" "}{userAns === undefined ? "(skipped)" : "(you got this wrong)"}
                      </span>
                    )}
                  </div>
                )}
                <div className="opt-text">{opt.text}</div>
                {opt.isCorrect && <div className="opt-rationale">{opt.rationale}</div>}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="rev-footer">
        <button className="btn-next ghost" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>
          ← Back
        </button>
        {isLast ? (
          <button className="btn-next" onClick={onClose}>
            Exit Review
          </button>
        ) : (
          <button className="btn-next" onClick={() => setIdx((i) => i + 1)}>
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
