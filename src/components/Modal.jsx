/**
 * Modal.jsx — Generic confirmation dialog.
 * Supports old 2-button API (confirmLabel/cancelLabel) and new flexible actions[].
 */
import { useEffect, useRef } from "react";

export default function Modal({
  icon, title, body,
  // 2-button API
  confirmLabel, confirmClass, cancelLabel = "Cancel", onConfirm, onCancel,
  // flexible multi-button API
  actions,
}) {
  const modalRef = useRef(null);

  useEffect(() => {
    const el = modalRef.current;
    if (!el) return;
    const focusables = el.querySelectorAll("button,[href],input,[tabindex]:not([tabindex='-1'])");
    const first = focusables[0];
    const last  = focusables[focusables.length - 1];
    first?.focus();
    const trap = (e) => {
      if (e.key === "Escape") { onCancel?.(); return; }
      if (e.key !== "Tab") return;
      if (e.shiftKey) { if (document.activeElement === first) { e.preventDefault(); last?.focus(); } }
      else            { if (document.activeElement === last)  { e.preventDefault(); first?.focus(); } }
    };
    el.addEventListener("keydown", trap);
    return () => el.removeEventListener("keydown", trap);
  }, [onCancel]);

  return (
    <div className="modal-overlay" onClick={onCancel} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div ref={modalRef} className="modal" onClick={(e) => e.stopPropagation()}>
        {icon && <div className="modal-icon" aria-hidden="true">{icon}</div>}
        <div className="modal-title" id="modal-title">{title}</div>
        {body && <div className="modal-body" dangerouslySetInnerHTML={{ __html: body }} />}

        {/* Flexible actions array */}
        {actions ? (
          <div className="modal-actions modal-actions-col">
            {actions.map((a, i) => (
              <button key={i} className={a.cls || "modal-cancel"} onClick={a.onClick}>
                {a.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="modal-actions">
            <button className="modal-cancel" onClick={onCancel}>{cancelLabel}</button>
            <button className={`modal-confirm ${confirmClass || ""}`} onClick={onConfirm}>
              {confirmLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
