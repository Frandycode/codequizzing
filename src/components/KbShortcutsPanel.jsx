/**
 * KbShortcutsPanel.jsx
 * Floating keyboard-shortcuts cheat-sheet panel.
 * Rendered as a fixed overlay anchored to the bottom-right corner.
 *
 * Props:
 *   onClose  () => void
 *   isDark   boolean
 */
import { IClose } from "./Icons";

const SHORTCUTS = [
  [["A"], "Select option A"],
  [["B"], "Select option B"],
  [["C"], "Select option C"],
  [["D"], "Select option D"],
  [["↵", "Space"], "Confirm / Next question"],
  [["H"], "Toggle hint"],
  [["S"], "Skip question"],
];

export default function KbShortcutsPanel({ onClose, isDark }) {
  return (
    <div className={`kb-panel${isDark ? "" : " light"}`}>
      <button className="kb-panel-close" onClick={onClose} aria-label="Close shortcuts panel">
        <IClose />
      </button>
      <div className="kb-panel-title">Keyboard Shortcuts</div>
      {SHORTCUTS.map(([keys, action]) => (
        <div className="kb-row" key={action}>
          <span className="kb-action">{action}</span>
          <div className="kb-keys">
            {keys.map((k) => <span key={k} className="kk">{k}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}
