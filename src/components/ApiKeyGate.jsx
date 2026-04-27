/**
 * ApiKeyGate.jsx
 * Shown whenever a feature requires a Claude API key that hasn't been set yet.
 * Also used as the inline key-change UI.
 */
import { useState } from "react";
import { Key, ExternalLink, Eye, EyeOff, X } from "lucide-react";

export default function ApiKeyGate({ onSave, onDismiss, isDark, inline = false }) {
  const [val,     setVal]     = useState("");
  const [visible, setVisible] = useState(false);
  const [err,     setErr]     = useState("");

  const handleSave = () => {
    const trimmed = val.trim();
    if (!trimmed.startsWith("sk-ant-")) {
      setErr("Key should start with sk-ant-…");
      return;
    }
    onSave(trimmed);
  };

  const body = (
    <div className={`akg-body${isDark ? "" : " light"}`}>
      {!inline && (
        <>
          <div className="akg-icon"><Key size={26} /></div>
          <div className="akg-title">Connect your Claude API key</div>
          <div className="akg-desc">
            This feature uses Claude AI to generate personalised insights. Your key is stored
            only in your browser and never sent anywhere except directly to Anthropic.
          </div>
          <a
            className="akg-link"
            href="https://console.anthropic.com/settings/keys"
            target="_blank"
            rel="noreferrer"
          >
            Get a free API key <ExternalLink size={12} />
          </a>
        </>
      )}

      <div className="akg-input-wrap">
        <input
          className="akg-input"
          type={visible ? "text" : "password"}
          placeholder="sk-ant-api03-…"
          value={val}
          onChange={(e) => { setVal(e.target.value); setErr(""); }}
          onKeyDown={(e) => { if (e.key === "Enter") handleSave(); }}
          autoFocus
        />
        <button className="akg-eye" onClick={() => setVisible((v) => !v)} tabIndex={-1}>
          {visible ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>
      {err && <div className="akg-err">{err}</div>}

      <div className="akg-actions">
        {onDismiss && (
          <button className="akg-cancel" onClick={onDismiss}>Cancel</button>
        )}
        <button className="akg-save" onClick={handleSave} disabled={!val.trim()}>
          Save &amp; continue
        </button>
      </div>

      <div className="akg-note">
        Key is stored in <code>localStorage</code> — never transmitted to any server other than api.anthropic.com.
      </div>
    </div>
  );

  if (inline) return body;

  return (
    <>
      <div className="modal-overlay" onClick={onDismiss} />
      <div className="modal-overlay" style={{ background: "transparent" }}>
        <div className="akg-modal" onClick={(e) => e.stopPropagation()}>
          {onDismiss && (
            <button className="akg-close" onClick={onDismiss}><X size={15} /></button>
          )}
          {body}
        </div>
      </div>
    </>
  );
}
