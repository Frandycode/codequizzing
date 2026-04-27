/**
 * useQuizTimer.js — Per-question countdown timer.
 * @param totalSeconds  — 0 disables timer
 * @param questionIdx   — changes reset the clock
 * @param paused        — true while answered or modal is open
 * @param onTimeUp      — called once when countdown hits zero
 */
import { useState, useEffect, useRef } from "react";

export function useQuizTimer(totalSeconds, questionIdx, paused, onTimeUp) {
  const [timeLeft, setTimeLeft] = useState(totalSeconds || 0);
  const intervalRef = useRef(null);
  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => { onTimeUpRef.current = onTimeUp; }, [onTimeUp]);

  useEffect(() => {
    if (!totalSeconds) return;

    setTimeLeft(totalSeconds);
    clearInterval(intervalRef.current);

    if (paused) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          onTimeUpRef.current();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionIdx, totalSeconds, paused]);

  return { timeLeft };
}
