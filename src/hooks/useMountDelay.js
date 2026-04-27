/**
 * useMountDelay.js
 * Returns false on first render, true after one animation frame.
 * Used to show skeleton screens until the component has painted once.
 */
import { useState, useEffect } from "react";

export function useMountDelay() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return ready;
}
