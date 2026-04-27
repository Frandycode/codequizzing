# Contributing to CodeBreeder

## Project Structure

Before contributing, read through `README.md` and familiarise yourself with the file structure under `src/`.

## Adding Quiz Content

Each stack follows the same data shape. To add questions:

1. Navigate to `src/data/<stack>/quizzes/<level>.js`
2. Follow the existing question object shape:

```js
{
  id:       "unique-id",
  question: "Question text",
  hint:     "Optional hint shown on request",
  options: [
    { text: "Option A", isCorrect: false, rationale: "Why this is wrong" },
    { text: "Option B", isCorrect: true,  rationale: "Why this is correct" },
    { text: "Option C", isCorrect: false, rationale: "Why this is wrong" },
    { text: "Option D", isCorrect: false, rationale: "Why this is wrong" },
  ],
}
```

3. Export the array and import it in `src/data/quizLibrary.js`

## Adding Tutorial Lessons

1. Navigate to `src/data/<stack>/tutorials/<level>.js`
2. Follow the lesson shape in `src/data/tutorialLibrary.js`
3. Each lesson can include `puzzleQuestions` — these are automatically picked up by `puzzleLibrary.js`

## Code Style

- Inline styles preferred over external CSS (see `styles.js` for global classes)
- No emojis — use `lucide-react` or `react-icons` only
- Keep components focused — if a component exceeds ~300 lines, consider splitting
- No `console.log` in committed code

## Branch Naming

```
feature/short-description
fix/short-description
data/stack-level-content
```
