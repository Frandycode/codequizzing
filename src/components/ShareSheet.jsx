/**
 * ShareSheet.jsx — Bottom-sheet share menu with real share links.
 */
import { useEffect, useRef, useState } from "react";
import {
  X, Mail, MessageSquare, Copy, Check,
  Facebook, Linkedin, Twitter,
} from "lucide-react";
import { FaWhatsapp, FaGithub } from "react-icons/fa";

const SHARE_OPTIONS = [
  {
    id: "copy",
    label: "Copy link",
    icon: Copy,
    color: "#6b7280",
    bg: "rgba(107,114,128,.15)",
    action: (text) => {
      navigator.clipboard?.writeText(text);
      return "copied";
    },
  },
  {
    id: "x",
    label: "X / Twitter",
    icon: Twitter,
    color: "#1d9bf0",
    bg: "rgba(29,155,240,.12)",
    action: (text) => {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
    },
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: FaWhatsapp,
    color: "#25d366",
    bg: "rgba(37,211,102,.12)",
    action: (text) => {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    },
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: Facebook,
    color: "#1877f2",
    bg: "rgba(24,119,242,.12)",
    action: (text) => {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(text)}`,
        "_blank"
      );
    },
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: Linkedin,
    color: "#0a66c2",
    bg: "rgba(10,102,194,.12)",
    action: (text) => {
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&summary=${encodeURIComponent(text)}`,
        "_blank"
      );
    },
  },
  {
    id: "email",
    label: "Email",
    icon: Mail,
    color: "#f59e0b",
    bg: "rgba(245,158,11,.12)",
    action: (text) => {
      window.location.href = `mailto:?subject=${encodeURIComponent("My Quiz Results")}&body=${encodeURIComponent(text)}`;
    },
  },
  {
    id: "sms",
    label: "Text / SMS",
    icon: MessageSquare,
    color: "#22c55e",
    bg: "rgba(34,197,94,.12)",
    action: (text) => {
      window.location.href = `sms:?body=${encodeURIComponent(text)}`;
    },
  },
  {
    id: "github",
    label: "GitHub (copy)",
    icon: FaGithub,
    color: "#e2e4e9",
    bg: "rgba(255,255,255,.08)",
    action: (text) => {
      navigator.clipboard?.writeText(text);
      return "copied";
    },
  },
];

export default function ShareSheet({ shareText, onClose }) {
  const [copied, setCopied] = useState(false);
  const sheetRef = useRef(null);

  useEffect(() => {
    const esc = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", esc);
    sheetRef.current?.focus();
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  const handle = (opt) => {
    const result = opt.action(shareText);
    if (result === "copied") {
      setCopied(true);
      setTimeout(() => { setCopied(false); }, 2000);
    }
  };

  return (
    <>
      <div className="sheet-overlay" onClick={onClose} aria-hidden="true" />
      <div
        ref={sheetRef}
        className="share-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Share results"
        tabIndex={-1}
      >
        <div className="sheet-handle" />
        <div className="sheet-header">
          <span className="sheet-title">Share Results</span>
          <button className="sheet-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="sheet-text-preview">{shareText}</div>
        <div className="share-grid">
          {SHARE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const isCopyOpt = opt.id === "copy" || opt.id === "github";
            return (
              <button
                key={opt.id}
                className="share-option"
                style={{ "--opt-bg": opt.bg, "--opt-color": opt.color }}
                onClick={() => handle(opt)}
                aria-label={`Share via ${opt.label}`}
              >
                <div className="share-option-icon">
                  {isCopyOpt && copied ? <Check size={18} /> : <Icon size={18} />}
                </div>
                <span className="share-option-label">
                  {isCopyOpt && copied ? "Copied!" : opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
