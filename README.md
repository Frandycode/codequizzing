# CodeBreeder

> **Breed a better developer.**  
> A progressive full-stack learning app built with React + Vite — quizzes, puzzles, challenges, flashcards, AI study guides, and a chess-rank progression system.

---

## What It Is

CodeBreeder is a self-contained learning platform for developers leveling up across five stacks:

- **Linux** — command line, filesystem, permissions, shell scripting
- **Git** — version control, branching, workflows, advanced operations
- **Python** — syntax, data structures, OOP, algorithms
- **JavaScript** — core language, async, DOM, modern patterns
- **DSA** — data structures and algorithm fundamentals

It is not a quiz app with a coat of paint. It is a structured progression system with multiple study modes, a persistent XP and rank engine, and AI-powered features.

---

## Study Modes

| Mode | Description |
|------|-------------|
| **Quiz** | Multiple-choice questions with hints, skips, timer, and difficulty tiers |
| **Puzzle** | Drag-and-drop code reconstruction |
| **Test** | Fill-in-the-blank written recall |
| **Challenges** | Code completion exercises with inline blanks |
| **Flashcards** | Free study, drill, or timed blitz modes |
| **Study Guide** | AI-generated lesson summaries (Claude API) |
| **Robot Battle** | Turn-based quiz combat against an AI opponent |
| **Tutorials** | Structured lesson content with embedded puzzles |

---

## Progression System

- **XP** earned per correct answer, multiplied by difficulty mode (1×, 1.5×, 2×)
- **Chess Ranks** — Pawn → Knight → Bishop → Rook → Queen → King
- **Streak bonus** — adds effective XP at 3, 7, and 14-day milestones
- **Profile** — avatar, display name, rank hero card, live stats

---

## Difficulty Modes

| Mode | Hints | Skips | XP Multiplier |
|------|-------|-------|---------------|
| Beginner | Always available | Unlimited | 1× |
| Advanced | Limited | 25% of questions (skipped = wrong) | 1.5× |
| Pro | None | None | 2× |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build tool | Vite |
| Icons | Lucide React + React Icons |
| Styles | Inline styles + CSS-in-JS (`styles.js`) |
| Storage | `localStorage` (pre-backend) |
| AI | Anthropic Claude API (`useClaudeAPI` hook) |

---

## Project Structure

```
src/
├── components/       # Reusable UI components
├── data/             # All quiz, tutorial, puzzle, and challenge content
│   ├── python/
│   ├── javascript/
│   ├── linux/
│   ├── git/
│   ├── dsa/
│   ├── robotBattle/
│   └── shared/       # constants.js, projectIdeas.js
├── hooks/            # useClaudeAPI, useQuizTimer, useSound, useMountDelay, useKeyboardShortcuts
├── utils/            # storage, rank, flashcards, shuffle, battleDeck, tutorialStorage
├── views/            # Full-screen page components
└── styles.js         # Global CSS-in-JS stylesheet
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

Runs on `http://localhost:5173` by default.

---

## AI Features

Study Guide and Strengths Analysis use the Anthropic Claude API.  
An API key prompt appears inline when you first access these features.  
Your key is stored in `localStorage` — it is never sent anywhere except directly to `api.anthropic.com`.

---

## Roadmap

- [ ] Backend — Node.js + Express REST API
- [ ] Database — PostgreSQL with persistent user progress
- [ ] Authentication — JWT-based user accounts
- [ ] Multiplayer — real-time Robot Battle via Socket.io
- [ ] Mobile — PWA support
- [ ] More stacks — TypeScript, React, SQL, Bash

---

## License

MIT
