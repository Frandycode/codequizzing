/**
 * puzzleLibrary.js
 * Extracts puzzleQuestions from tutorialLibrary into a flat list of topic cards.
 * No new content — reuses the 5 puzzleQuestions already embedded in each tutorial lesson.
 *
 * Topic card shape:
 * {
 *   id:           string   — tutorial lesson id (e.g. "py-beg-01-datatypes")
 *   stack:        string   — "Python"
 *   level:        string   — "beginner" | "advanced" | "pro"
 *   lessonNumber: number
 *   title:        string
 *   questions:    PuzzleQuestion[]
 * }
 */
import tutorialLibrary from "./tutorialLibrary";

const puzzleLibrary = tutorialLibrary
  .filter(l => l.puzzleQuestions && l.puzzleQuestions.length > 0)
  .map(l => ({
    id:           l.id,
    stack:        l.stack,
    level:        l.level,
    lessonNumber: l.lessonNumber,
    title:        l.title,
    questions:    l.puzzleQuestions,
  }));

export default puzzleLibrary;

export function getPuzzleTopics(stack, level) {
  return puzzleLibrary.filter(t => t.stack === stack && t.level === level);
}

export const PUZZLE_STACKS = [...new Set(puzzleLibrary.map(t => t.stack))];
