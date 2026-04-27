/**
 * ProgRow.jsx
 * Progress dash row shown at the top of quiz and review views.
 *
 * Props:
 *   total        number             — total questions in the set
 *   current      number             — 0-based index of the currently displayed question
 *   answers      (string|undefined)[] — "correct" | "incorrect" | undefined per slot
 *   skippedIdxs  number[]?          — indices the user has explicitly skipped
 */
import { ICheck, IXSm } from "./Icons";

export default function ProgRow({ total, current, answers, skippedIdxs = [] }) {
  const right = answers.filter((a) => a === "correct").length;
  const wrong  = answers.filter((a) => a === "incorrect").length;

  return (
    <div className="prog-row">
      <div className="dashes">
        {Array.from({ length: total }).map((_, i) => {
          let cls = "dash";
          if (i < answers.length && answers[i] !== undefined)
            cls += answers[i] === "correct" ? " filled" : " filled-w";
          else if (skippedIdxs.includes(i)) cls += " skipped";
          else if (i === current) cls += " current";
          return <div key={i} className={cls} />;
        })}
      </div>
      <span className="prog-count">{current + 1}/{total}</span>
      <div className="badges">
        <span className="badge w">
          <span className="badge-dot"><IXSm /></span>{wrong}
        </span>
        <span className="badge r">
          <span className="badge-dot"><ICheck /></span>{right}
        </span>
      </div>
    </div>
  );
}
