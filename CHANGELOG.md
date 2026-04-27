# Changelog

All notable changes to CodeBreeder are documented here.

---

## [Unreleased]
- Backend — Node.js + Express API
- PostgreSQL database integration
- JWT authentication
- Real-time multiplayer Robot Battle (Socket.io)

---

## [v16.0.0] — 2025 (Pre-backend Release)

### Added
- **App renamed** — CodeQuizzer → CodeBreeder
- **Avatar system** — persistent avatar button in TopBar replaces options icon
- **User dropdown** — Share, Manage Profile, Settings, Theme toggle all unified under avatar
- **Manage Profile sheet** — avatar picker, display name, rank hero card, XP progress bar, live stats, reset progress
- **SessionSetupScreen** — shared settings component for Quiz, Test, and Puzzle (slider 5–20 questions, difficulty cards, timer pills, keyboard guide, Robot Battle shortcut)
- **Browse page footers** — "Not feeling confident yet?" footer with Flashcards + Study Guide on Quiz, Test, and Puzzle browse screens
- **Test browse → settings flow** — settings screen inserted between topic selection and session start
- **Puzzle browse → settings flow** — same as Test
- `MAX_QUESTIONS` increased from 15 → 20

### Changed
- TopBar simplified — theme toggle, share icon, and options button replaced by single avatar button
- SettingsSheet — Identity and Theme sections removed (moved to avatar dropdown / Manage Profile)
- `useMountDelay` restored to `requestAnimationFrame` (was on 2s test timeout)

### Removed
- `LandingView.jsx` — superseded by hub flow
- `PlayerStatsView.jsx` — superseded by StatusView
- `StrengthsView.jsx` — superseded by StatusView
- `FeatureShell.jsx` — unused
- `TopBar.jsx.bak` — stale backup
- Orphaned `NameEditor` component from SettingsSheet
- Timer picker from Puzzle browse screen

---

## [v15.0.0]

### Added
- Python Test data — 42 fill-in-the-blank questions across 3 topics
- Python Challenges data — 8 challenges across Variables, Control Flow, Functions
- TestView rebuilt — browse / session / result screens
- ChallengesView rebuilt — browse / session / result screens
- TutorialsView — constrained scroll + fixed footer (Quiz + Puzzle buttons)

---

## [v14.0.0]

### Added
- Robot Battle mode — turn-based AI quiz combat
- ChessRankBadge — Pawn → King progression system
- XP multipliers per difficulty mode (1×, 1.5×, 2×)
- Streak bonus system (3/7/14-day thresholds)
- PlayerStats / StatusView — full stats dashboard

---

## [v13.0.0]

### Added
- Study Guide view — AI-generated lesson summaries via Claude API
- Strengths analysis — AI-powered review of weak areas
- ResetProgressSheet — granular per-stack progress reset

---

## [v12.0.0]

### Added
- Flashcard system — Free Study, Drill, and Timed Blitz modes
- FlashcardSetupView, FlashcardView, FlashcardResultsView
- Wrong-answer tracking and growth areas

---

## [v11.0.0]

### Added
- Puzzle mode — drag-and-drop code reconstruction
- PuzzleEngine component
- PuzzleView with browse / session / result flow

---

## [v10.0.0]

### Added
- Tutorial system — structured lesson content with embedded puzzle questions
- TutorialsView, LessonView
- tutorialLibrary and tutorialStorage

---

## [v9.0.0]

### Added
- Dark / light theme toggle
- Settings sheet — difficulty defaults, timer defaults, sound, break reminder
- Break reminder system with BreakModal

---

## [v8.0.0]

### Added
- Quiz difficulty modes — Beginner, Advanced, Pro
- Timer per question (15s / 30s / 45s / 60s)
- Skip system with mode-based limits
- Keyboard shortcuts — A B C D, Enter, Space, H, S

---

## [v1.0.0] — Initial

### Added
- Core quiz engine
- Python, JavaScript, Linux, Git, DSA question banks
- Basic results and review flow
