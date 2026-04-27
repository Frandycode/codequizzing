/**
 * tutorialLibrary.js — barrel / index
 *
 * All tutorial content lives in:
 *   python/tutorials/beginner.js
 *   python/tutorials/advanced.js
 *   python/tutorials/pro.js
 *
 * Add new stacks by importing here and spreading into tutorialLibrary.
 * Components import from this file — no component changes needed.
 *
 * Lesson shape:
 * {
 *   id:               string
 *   stack:            string
 *   level:            "beginner" | "advanced" | "pro"
 *   lessonNumber:     number
 *   title:            string
 *   content:          ContentBlock[] | null
 *   popQuizQuestions: PopQuizQuestion[] | null   ← 5 MCQ questions, 10% each
 *   puzzleQuestions:  PuzzleQuestion[]  | null   ← 5 drag-drop, 10% each
 * }
 */

import pyBeginner from "./python/tutorials/beginner";
import pyAdvanced from "./python/tutorials/advanced";
import pyPro      from "./python/tutorials/pro";

const tutorialLibrary = [
  ...pyBeginner,
  ...pyAdvanced,
  ...pyPro,
];

export default tutorialLibrary;

export function getLessons(stack, level) {
  return tutorialLibrary.filter(
    (l) => l.stack === stack && l.level === level
  );
}

export const TUTORIAL_STACKS = ["Python"];
