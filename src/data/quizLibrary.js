/**
 * quizLibrary.js — barrel / index
 *
 * Quiz banks live in:
 *   {stack}/quizzes/beginner.js | advanced.js | pro.js
 *
 * Each file exports a single object: { id, stack, topic, questions[] }
 * This barrel slices them into topic cards and exports the full library.
 */

import linuxBeginner   from "./linux/quizzes/beginner";
import linuxAdvanced   from "./linux/quizzes/advanced";
import linuxPro        from "./linux/quizzes/pro";

import gitBeginner     from "./git/quizzes/beginner";
import gitAdvanced     from "./git/quizzes/advanced";
import gitPro          from "./git/quizzes/pro";

import dsaBeginner     from "./dsa/quizzes/beginner";
import dsaAdvanced     from "./dsa/quizzes/advanced";
import dsaPro          from "./dsa/quizzes/pro";

import pythonBeginner  from "./python/quizzes/beginner";
import pythonAdvanced  from "./python/quizzes/advanced";
import pythonPro       from "./python/quizzes/pro";

import jsBeginner      from "./javascript/quizzes/beginner";
import jsAdvanced      from "./javascript/quizzes/advanced";
import jsPro           from "./javascript/quizzes/pro";

const quizLibrary = [

  // ── Linux — Beginner ───────────────────────────────────────────────
  { id:"linux-beginner-01", stack:"Linux", topic:"File System & Navigation",          questions: linuxBeginner.questions.slice(0, 20)  },
  { id:"linux-beginner-02", stack:"Linux", topic:"Shell & Environment",               questions: linuxBeginner.questions.slice(20, 40) },
  { id:"linux-beginner-03", stack:"Linux", topic:"Text Tools & System Basics",        questions: linuxBeginner.questions.slice(40, 60) },

  // ── Linux — Advanced ───────────────────────────────────────────────
  { id:"linux-advanced-01", stack:"Linux", topic:"System Services & Scheduling",      questions: linuxAdvanced.questions.slice(0, 17)  },
  { id:"linux-advanced-02", stack:"Linux", topic:"Text Processing & File Ops",        questions: linuxAdvanced.questions.slice(17, 34) },
  { id:"linux-advanced-03", stack:"Linux", topic:"Networking & Admin",                questions: linuxAdvanced.questions.slice(34, 50) },

  // ── Linux — Pro ────────────────────────────────────────────────────
  { id:"linux-pro-01",      stack:"Linux", topic:"Containers & Kernel Internals",     questions: linuxPro.questions.slice(0, 15)       },
  { id:"linux-pro-02",      stack:"Linux", topic:"Memory, Security & Observability",  questions: linuxPro.questions.slice(15, 30)      },

  // ── Git — Beginner ─────────────────────────────────────────────────
  { id:"git-beginner-01",   stack:"Git",   topic:"Core Workflow",                     questions: gitBeginner.questions.slice(0, 22)    },
  { id:"git-beginner-02",   stack:"Git",   topic:"Branches & Navigation",             questions: gitBeginner.questions.slice(22, 42)   },
  { id:"git-beginner-03",   stack:"Git",   topic:"Remote & Collaboration",            questions: gitBeginner.questions.slice(42, 60)   },

  // ── Git — Advanced ─────────────────────────────────────────────────
  { id:"git-advanced-01",   stack:"Git",   topic:"History Rewriting",                 questions: gitAdvanced.questions.slice(0, 17)    },
  { id:"git-advanced-02",   stack:"Git",   topic:"Advanced Operations",               questions: gitAdvanced.questions.slice(17, 34)   },
  { id:"git-advanced-03",   stack:"Git",   topic:"Power Tools",                       questions: gitAdvanced.questions.slice(34, 50)   },

  // ── Git — Pro ──────────────────────────────────────────────────────
  { id:"git-pro-01",        stack:"Git",   topic:"Git Internals",                     questions: gitPro.questions.slice(0, 14)         },
  { id:"git-pro-02",        stack:"Git",   topic:"Repository Management",             questions: gitPro.questions.slice(14, 27)        },
  { id:"git-pro-03",        stack:"Git",   topic:"Advanced Workflows",                questions: gitPro.questions.slice(27, 40)        },

  // ── Python — Beginner ──────────────────────────────────────────────
  { id:"python-beginner-01", stack:"Python", topic:"Syntax, Types & Control Flow",    questions: pythonBeginner.questions.slice(0, 30)  },
  { id:"python-beginner-02", stack:"Python", topic:"Functions, OOP & Standard Library", questions: pythonBeginner.questions.slice(30, 60) },

  // ── Python — Advanced ──────────────────────────────────────────────
  { id:"python-advanced-01", stack:"Python", topic:"OOP, Decorators & Iterators",     questions: pythonAdvanced.questions.slice(0, 25)  },
  { id:"python-advanced-02", stack:"Python", topic:"Async, Concurrency & Testing",    questions: pythonAdvanced.questions.slice(25, 50) },

  // ── Python — Pro ───────────────────────────────────────────────────
  { id:"python-pro-01",     stack:"Python", topic:"CPython Internals & Performance",  questions: pythonPro.questions.slice(0, 20)      },
  { id:"python-pro-02",     stack:"Python", topic:"Advanced Patterns & Tooling",      questions: pythonPro.questions.slice(20, 40)     },

  // ── JavaScript — Beginner ──────────────────────────────────────────
  { id:"js-beginner-01",    stack:"JavaScript", topic:"Variables, Types & Scope",     questions: jsBeginner.questions.slice(0, 30)     },
  { id:"js-beginner-02",    stack:"JavaScript", topic:"Functions, Arrays & Objects",  questions: jsBeginner.questions.slice(30, 60)    },

  // ── JavaScript — Advanced ──────────────────────────────────────────
  { id:"js-advanced-01",    stack:"JavaScript", topic:"OOP, Closures & Prototypes",   questions: jsAdvanced.questions.slice(0, 25)     },
  { id:"js-advanced-02",    stack:"JavaScript", topic:"Async, Patterns & Tooling",    questions: jsAdvanced.questions.slice(25, 50)    },

  // ── JavaScript — Pro ───────────────────────────────────────────────
  { id:"js-pro-01",         stack:"JavaScript", topic:"V8 Internals & Performance",   questions: jsPro.questions.slice(0, 20)          },
  { id:"js-pro-02",         stack:"JavaScript", topic:"Advanced Patterns & Tooling",  questions: jsPro.questions.slice(20, 40)         },

  // ── DSA — Beginner ─────────────────────────────────────────────────
  { id:"dsa-beginner-01",   stack:"DSA",   topic:"Complexity & Core Structures",      questions: dsaBeginner.questions.slice(0, 30)    },
  { id:"dsa-beginner-02",   stack:"DSA",   topic:"Trees, Graphs & Algorithms",        questions: dsaBeginner.questions.slice(30, 60)   },

  // ── DSA — Advanced ─────────────────────────────────────────────────
  { id:"dsa-advanced-01",   stack:"DSA",   topic:"Sorting & Tree Algorithms",         questions: dsaAdvanced.questions.slice(0, 25)    },
  { id:"dsa-advanced-02",   stack:"DSA",   topic:"DP & Graph Algorithms",             questions: dsaAdvanced.questions.slice(25, 50)   },

  // ── DSA — Pro ──────────────────────────────────────────────────────
  { id:"dsa-pro-01",        stack:"DSA",   topic:"Graph Algorithms",                  questions: dsaPro.questions.slice(0, 14)         },
  { id:"dsa-pro-02",        stack:"DSA",   topic:"Advanced Data Structures",          questions: dsaPro.questions.slice(14, 27)        },
  { id:"dsa-pro-03",        stack:"DSA",   topic:"DP & Complexity Theory",            questions: dsaPro.questions.slice(27, 40)        },
];

export default quizLibrary;
