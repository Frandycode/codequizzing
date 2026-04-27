/**
 * useKeyboardShortcuts.js
 * Binds keyboard shortcuts for the active quiz question.
 *
 * Active keys:
 *   A / B / C / D  — highlight the corresponding answer option (sets kbFocus)
 *   Enter / Space  — if an option is focused: confirm it; if answered: advance
 *   H              — toggle hint (when available)
 *   S              — skip question (when mode allows)
 *
 * The hook is a no-op when `blocked` is true (e.g. a modal is open).
 */
import { useEffect } from "react";

/**
 * @param {{
 *   blocked:      boolean,
 *   answered:     boolean,
 *   kbFocus:      number | null,
 *   setKbFocus:   (i: number) => void,
 *   onConfirm:    (optIndex: number) => void,
 *   onNext:       () => void,
 *   onToggleHint: () => void,
 *   onSkip:       () => void,
 *   canSkip:      boolean,
 * }} options
 */
export function useKeyboardShortcuts({
  blocked,
  answered,
  kbFocus,
  setKbFocus,
  onConfirm,
  onNext,
  onToggleHint,
  onSkip,
  canSkip,
}) {
  useEffect(() => {
    const handler = (e) => {
      if (blocked) return;
      const key = e.key.toLowerCase();

      if (!answered) {
        // Option selection
        if (key === "a" || key === "1") { setKbFocus(0); return; }
        if (key === "b" || key === "2") { setKbFocus(1); return; }
        if (key === "c" || key === "3") { setKbFocus(2); return; }
        if (key === "d" || key === "4") { setKbFocus(3); return; }

        // Confirm focused option
        if ((key === "enter" || key === " ") && kbFocus !== null) {
          e.preventDefault();
          onConfirm(kbFocus);
          return;
        }

        // Hint
        if (key === "h") { onToggleHint(); return; }

        // Skip
        if (key === "s" && canSkip) { onSkip(); return; }
      } else {
        // Advance to next question after answering
        if (key === "enter" || key === " ") {
          e.preventDefault();
          onNext();
        }
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [blocked, answered, kbFocus, setKbFocus, onConfirm, onNext, onToggleHint, onSkip, canSkip]);
}
