/**
 * robotBattle/python/beginner.js
 * 12 battle questions for Python Beginner — no new content.
 * Sourced from:
 *   • pythonBeginner.questions (quizzes/beginner.js) → type "mcq"
 *   • tutorial popQuizQuestions (tutorials/beginner.js) → type "fillblank"
 *   • tutorial puzzleQuestions  (tutorials/beginner.js) → type "puzzle"
 *
 * fillblank: same MCQ format; rendered with a text input.
 *            correctText = the isCorrect option's .text (trimmed, lowercased for match)
 * puzzle:    { prompt, lines, tokens, answer, hint } — fed directly to PuzzleEngine.
 */

// ─── Token helpers (mirrors tutorials/beginner.js) ───────────────────────────
const kw  = (t) => ({ text: t, role: "keyword"  });
const str = (t) => ({ text: t, role: "string"   });
const num = (t) => ({ text: t, role: "number"   });
const op  = (t) => ({ text: t, role: "operator" });
const pl  = (t) => ({ text: t, role: "plain"    });
const cm  = (t) => ({ text: t, role: "comment"  });
const bl  = (t) => ({ text: t, role: "boolean"  });
const ln  = (tokens) => ({ text: "", tokens });
const empty = () => ({ text: "", tokens: [] });

const pythonBeginnerBattle = [

  // ─── 1. MCQ — from pyb1 ────────────────────────────────────────────────────
  {
    type: "mcq",
    id: "rb-py-beg-01",
    question: "How do you write a single-line comment in Python?",
    hint: "Python doesn't use // like JavaScript.",
    answerOptions: [
      { text: "# This is a comment",    isCorrect: true,  rationale: "The # symbol starts a single-line comment. Everything after it is ignored." },
      { text: "// This is a comment",   isCorrect: false, rationale: "// is JavaScript/C comment syntax." },
      { text: "/* This is a comment */",isCorrect: false, rationale: "/* */ is C/Java block comment syntax." },
      { text: "-- This is a comment",   isCorrect: false, rationale: "-- is SQL comment syntax." },
    ],
  },

  // ─── 2. Fill-in-blank — from pq-beg-01-01 ────────────────────────────────
  {
    type: "fillblank",
    id: "rb-py-beg-02",
    question: "Complete the code to declare an integer variable in Python:",
    codeSnippet: "___ = 25",
    correctText: "age",
    hint: "Python doesn't need a type keyword — just a name.",
    answerOptions: [
      { text: "age",       isCorrect: true,  rationale: "Python infers int from the literal 25." },
      { text: "int age",   isCorrect: false, rationale: "Python doesn't use type keywords." },
      { text: "var age",   isCorrect: false, rationale: "var is JavaScript syntax." },
      { text: "age := 25", isCorrect: false, rationale: ":= is the walrus operator, not standard assignment." },
    ],
  },

  // ─── 3. Puzzle — from py-beg-01 lesson puzzle #1 ─────────────────────────
  {
    type: "puzzle",
    id: "rb-py-beg-03",
    prompt: "Define a string variable called name with value 'Alex'.",
    lines: [
      { parts: [{ type: "blank" }, { type: "fixed", text: " = " }, { type: "blank" }] },
    ],
    tokens: ["name", "'Alex'", "str", "var", "=", "Alex"],
    answer: ["name", "'Alex'"],
    hint: "Variable name on the left, string value on the right.",
  },

  // ─── 4. MCQ — from pyb3 ────────────────────────────────────────────────────
  {
    type: "mcq",
    id: "rb-py-beg-04",
    question: "What data type is the result of: type(3.14)?",
    hint: "3.14 has a decimal point.",
    answerOptions: [
      { text: "<class 'float'>",   isCorrect: true,  rationale: "Numbers with a decimal point are floats in Python." },
      { text: "<class 'int'>",     isCorrect: false, rationale: "Integers have no decimal point." },
      { text: "<class 'double'>",  isCorrect: false, rationale: "Python has no 'double' type — use float." },
      { text: "<class 'decimal'>", isCorrect: false, rationale: "Decimal is a module type, not the default for 3.14." },
    ],
  },

  // ─── 5. Fill-in-blank — from pq-beg-02-01 ────────────────────────────────
  {
    type: "fillblank",
    id: "rb-py-beg-05",
    question: "Complete the arithmetic expression for floor division:",
    codeSnippet: "result = 15 ___ 4",
    correctText: "//",
    hint: "Floor division always rounds down toward negative infinity.",
    answerOptions: [
      { text: "//", isCorrect: true,  rationale: "// is the floor division operator in Python." },
      { text: "/",  isCorrect: false, rationale: "/ is true (float) division." },
      { text: "%",  isCorrect: false, rationale: "% is the modulo (remainder) operator." },
      { text: "**", isCorrect: false, rationale: "** is exponentiation." },
    ],
  },

  // ─── 6. Puzzle — from py-beg-02 lesson puzzle #3 ─────────────────────────
  {
    type: "puzzle",
    id: "rb-py-beg-06",
    prompt: "Compute 15 divided by 4 using floor division and print it.",
    lines: [
      { parts: [{ type: "blank" }, { type: "fixed", text: "(15 " }, { type: "blank" }, { type: "fixed", text: " 4)" }] },
    ],
    tokens: ["print", "//", "/", "floor", "int"],
    answer: ["print", "//"],
    hint: "print() displays the result; // is floor division.",
  },

  // ─── 7. MCQ — from pyb5 ────────────────────────────────────────────────────
  {
    type: "mcq",
    id: "rb-py-beg-07",
    question: "What does the 'in' operator do when used with a list?",
    hint: "It checks membership.",
    answerOptions: [
      { text: "Checks if a value exists in the list",          isCorrect: true,  rationale: "'in' returns True if the item is found anywhere in the list." },
      { text: "Iterates over each element and modifies it",    isCorrect: false, rationale: "Iteration uses a for loop; 'in' alone just checks membership." },
      { text: "Returns the index of the element",              isCorrect: false, rationale: "Use .index() or enumerate() for index lookup." },
      { text: "Removes the element from the list",             isCorrect: false, rationale: "Use .remove() or del to remove elements." },
    ],
  },

  // ─── 8. Fill-in-blank — from pq-beg-04-01 ───────────────────────────────
  {
    type: "fillblank",
    id: "rb-py-beg-08",
    question: "Complete this if-else to check if x is positive:",
    codeSnippet: '___ x > 0:\n    print("positive")',
    correctText: "if",
    hint: "The keyword that begins a conditional check.",
    answerOptions: [
      { text: "if",    isCorrect: true,  rationale: "if starts a conditional block in Python." },
      { text: "when",  isCorrect: false, rationale: "when is not a Python keyword." },
      { text: "while", isCorrect: false, rationale: "while is a loop, not a conditional." },
      { text: "for",   isCorrect: false, rationale: "for is an iteration statement." },
    ],
  },

  // ─── 9. Puzzle — from py-beg-04 lesson puzzle #1 ─────────────────────────
  {
    type: "puzzle",
    id: "rb-py-beg-09",
    prompt: "Write an if statement checking if score >= 60.",
    lines: [
      { parts: [{ type: "blank" }, { type: "fixed", text: " score " }, { type: "blank" }, { type: "fixed", text: " 60:" }] },
    ],
    tokens: ["if", ">=", ">", "while", "=="],
    answer: ["if", ">="],
    hint: "if to start the condition, >= for greater-than-or-equal.",
  },

  // ─── 10. MCQ — from pyb12 ──────────────────────────────────────────────────
  {
    type: "mcq",
    id: "rb-py-beg-10",
    question: "Which Python function returns the number of items in a list?",
    hint: "It's a 3-letter built-in.",
    answerOptions: [
      { text: "len()",    isCorrect: true,  rationale: "len() returns the count of items in any sequence." },
      { text: "count()",  isCorrect: false, rationale: "list.count(x) counts occurrences of x — not the total length." },
      { text: "size()",   isCorrect: false, rationale: "size() doesn't exist as a built-in Python function." },
      { text: "length()", isCorrect: false, rationale: "length() is not a Python built-in — use len()." },
    ],
  },

  // ─── 11. Fill-in-blank — from pq-beg-06-01 ───────────────────────────────
  {
    type: "fillblank",
    id: "rb-py-beg-11",
    question: "Complete the for loop to iterate over a list called items:",
    codeSnippet: "___ item in items:\n    print(item)",
    correctText: "for",
    hint: "This keyword begins a loop over an iterable.",
    answerOptions: [
      { text: "for",   isCorrect: true,  rationale: "for...in is Python's iteration syntax." },
      { text: "while", isCorrect: false, rationale: "while loops on a condition, not over an iterable directly." },
      { text: "each",  isCorrect: false, rationale: "each is not a Python keyword." },
      { text: "loop",  isCorrect: false, rationale: "loop is not a Python keyword." },
    ],
  },

  // ─── 12. Puzzle — from py-beg-06 lesson puzzle #2 ────────────────────────
  {
    type: "puzzle",
    id: "rb-py-beg-12",
    prompt: "Write a for loop that prints each element in list nums.",
    lines: [
      { parts: [{ type: "blank" }, { type: "fixed", text: " n " }, { type: "blank" }, { type: "fixed", text: " nums:" }] },
      { parts: [{ type: "fixed", text: "    " }, { type: "blank" }, { type: "fixed", text: "(n)" }] },
    ],
    tokens: ["for", "in", "print", "while", "each", "of"],
    answer: ["for", "in", "print"],
    hint: "for n in list: then print each element.",
  },

];

export default pythonBeginnerBattle;
