/**
 * useClaudeAPI.js
 * Thin hook for calling the Anthropic Messages API directly from the browser.
 *
 * Requires the user to supply their own API key (stored in localStorage).
 * Uses the `anthropic-dangerous-direct-browser-access: true` header so that
 * the browser is explicitly allowed to make the request without a proxy.
 *
 * Returns:
 *   apiKey      string         — current stored key
 *   setApiKey   (key) => void  — persist a new key
 *   clearApiKey () => void
 *   call        async (msgs, systemPrompt, opts?) => string   — plain text response
 *   loading     boolean
 *   error       string | null
 */
import { useState, useCallback } from "react";

const KEY_STORAGE = "learninghub_api_key";
const MODEL       = "claude-sonnet-4-5";
const ENDPOINT    = "https://api.anthropic.com/v1/messages";

export function useClaudeAPI() {
  const [apiKey,  setApiKeyState] = useState(() => localStorage.getItem(KEY_STORAGE) || "");
  const [loading, setLoading]     = useState(false);
  const [error,   setError]       = useState(null);

  const setApiKey = useCallback((key) => {
    const trimmed = key.trim();
    localStorage.setItem(KEY_STORAGE, trimmed);
    setApiKeyState(trimmed);
    setError(null);
  }, []);

  const clearApiKey = useCallback(() => {
    localStorage.removeItem(KEY_STORAGE);
    setApiKeyState("");
  }, []);

  /**
   * @param {Array<{role:"user"|"assistant", content:string}>} messages
   * @param {string} systemPrompt
   * @param {{ maxTokens?: number }} opts
   * @returns {Promise<string>}  plain text of the first content block
   */
  const call = useCallback(async (messages, systemPrompt = "", opts = {}) => {
    if (!apiKey) throw new Error("NO_KEY");
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(ENDPOINT, {
        method:  "POST",
        headers: {
          "Content-Type":                          "application/json",
          "x-api-key":                             apiKey,
          "anthropic-version":                     "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model:      MODEL,
          max_tokens: opts.maxTokens || 1800,
          system:     systemPrompt,
          messages,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error?.message || `API error ${res.status}`;
        throw new Error(msg);
      }
      const text = data.content?.filter((b) => b.type === "text").map((b) => b.text).join("") || "";
      return text;
    } catch (err) {
      const msg = err.message || "Unknown error";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiKey]);

  return { apiKey, setApiKey, clearApiKey, call, loading, error };
}
