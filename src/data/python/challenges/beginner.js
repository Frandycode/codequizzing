/**
 * python/challenges/beginner.js
 * Coding challenges — Python Beginner
 *
 * 8 challenges across 3 topics
 * IDs: pycb-01 … pycb-08
 *
 * Challenge shape:
 *   id          — unique string
 *   title       — challenge name
 *   topic       — grouping label
 *   difficulty  — 1–3 stars
 *   timeEst     — rough time string
 *   skills      — string[] tags shown on card
 *   brief       — 2–3 sentence task description
 *   code        — array of lines; lines with type:"blank" are fill-in slots
 *                 blank lines have: placeholder, answer, alts[]?, hint, explanation
 *   outro       — what the student just practised (shown on result screen)
 */

const pythonChallengesBeginner = [

  // ─── TOPIC: Variables & Types ─────────────────────────────────────────────

  {
    id:         "pycb-01",
    title:      "Greet the User",
    topic:      "Variables & Types",
    difficulty: 1,
    timeEst:    "5 min",
    skills:     ["variables", "print()", "f-strings"],
    brief:      "Store a name in a variable, then print a personalised greeting using an f-string. The output must look exactly like: Hello, Alice!",
    code: [
      { type: "line",  text: "# Store the user's name" },
      { type: "blank", placeholder: "name = ???",
        answer: "name = \"Alice\"", alts: ["name = 'Alice'"],
        hint:   "Assign the string 'Alice' to a variable called name.",
        explanation: "Variables in Python are created with a simple assignment. Strings can use single or double quotes." },
      { type: "line",  text: "" },
      { type: "line",  text: "# Print the greeting" },
      { type: "blank", placeholder: "print(???)",
        answer: "print(f\"Hello, {name}!\")", alts: ["print(f'Hello, {name}!')"],
        hint:   "Use an f-string so the variable value is embedded in the output.",
        explanation: "f-strings (formatted string literals) let you embed expressions inside curly braces directly in a string." },
    ],
    outro: "You practised variable assignment and f-string formatting — two of the most-used tools in everyday Python.",
  },

  {
    id:         "pycb-02",
    title:      "Type Inspector",
    topic:      "Variables & Types",
    difficulty: 1,
    timeEst:    "5 min",
    skills:     ["type()", "print()", "data types"],
    brief:      "Print the types of three values: the integer 42, the float 3.14, and the string 'hello'. Each print call should output the class object (e.g. <class 'int'>).",
    code: [
      { type: "blank", placeholder: "print(type(???))",
        answer: "print(type(42))",
        hint:   "Pass the integer 42 to type().",
        explanation: "type(42) returns <class 'int'>. Wrapping it in print() displays it." },
      { type: "blank", placeholder: "print(type(???))",
        answer: "print(type(3.14))",
        hint:   "Pass the float literal 3.14.",
        explanation: "type(3.14) returns <class 'float'>." },
      { type: "blank", placeholder: "print(type(???))",
        answer: "print(type('hello'))", alts: ["print(type(\"hello\"))"],
        hint:   "Pass the string 'hello'.",
        explanation: "type('hello') returns <class 'str'>." },
    ],
    outro: "You explored Python's built-in type() function and confirmed that Python tracks the type of every value automatically.",
  },

  // ─── TOPIC: Control Flow ──────────────────────────────────────────────────

  {
    id:         "pycb-03",
    title:      "Even or Odd",
    topic:      "Control Flow",
    difficulty: 1,
    timeEst:    "8 min",
    skills:     ["if/else", "modulo operator", "print()"],
    brief:      "Write a program that checks whether the number 7 is even or odd using the modulo operator, then prints 'Even' or 'Odd'.",
    code: [
      { type: "line",  text: "number = 7" },
      { type: "line",  text: "" },
      { type: "blank", placeholder: "if number ??? 0:",
        answer: "if number % 2 == 0:",
        hint:   "Use the % operator to get the remainder after dividing by 2.",
        explanation: "% is the modulo operator. number % 2 is 0 for even numbers and 1 for odd numbers." },
      { type: "line",  text: "    print(\"Even\")" },
      { type: "blank", placeholder: "???:",
        answer: "else:",
        hint:   "The keyword for the 'otherwise' case.",
        explanation: "else: runs when the if condition is False." },
      { type: "line",  text: "    print(\"Odd\")" },
    ],
    outro: "You used the modulo operator with an if/else branch — the classic pattern for even/odd checks in any language.",
  },

  {
    id:         "pycb-04",
    title:      "FizzBuzz (1–15)",
    topic:      "Control Flow",
    difficulty: 2,
    timeEst:    "10 min",
    skills:     ["for loop", "range()", "elif", "modulo"],
    brief:      "Classic FizzBuzz for numbers 1 through 15. Print 'FizzBuzz' if divisible by both 3 and 5, 'Fizz' if by 3, 'Buzz' if by 5, otherwise print the number.",
    code: [
      { type: "blank", placeholder: "for i in ???:",
        answer: "for i in range(1, 16):",
        hint:   "range(start, stop) — remember stop is exclusive.",
        explanation: "range(1, 16) generates integers 1 through 15. The stop value is excluded." },
      { type: "blank", placeholder: "    if i % 3 == 0 ??? i % 5 == 0:",
        answer: "    if i % 3 == 0 and i % 5 == 0:",
        hint:   "Both conditions must be True — use the logical AND keyword.",
        explanation: "The and keyword requires both operands to be True. This catches multiples of 15." },
      { type: "line",  text: "        print(\"FizzBuzz\")" },
      { type: "blank", placeholder: "    ??? i % 3 == 0:",
        answer: "    elif i % 3 == 0:",
        hint:   "The keyword for an additional condition after if.",
        explanation: "elif (else-if) is evaluated only when the preceding if was False." },
      { type: "line",  text: "        print(\"Fizz\")" },
      { type: "line",  text: "    elif i % 5 == 0:" },
      { type: "line",  text: "        print(\"Buzz\")" },
      { type: "line",  text: "    else:" },
      { type: "line",  text: "        print(i)" },
    ],
    outro: "FizzBuzz is a rite of passage. You combined for loops, range(), modulo, and multi-branch if/elif/else in one tight program.",
  },

  {
    id:         "pycb-05",
    title:      "Countdown",
    topic:      "Control Flow",
    difficulty: 1,
    timeEst:    "5 min",
    skills:     ["while loop", "decrement", "print()"],
    brief:      "Print a countdown from 5 down to 1 using a while loop, then print 'Go!'.",
    code: [
      { type: "line",  text: "count = 5" },
      { type: "line",  text: "" },
      { type: "blank", placeholder: "while count ??? 0:",
        answer: "while count > 0:",
        hint:   "The loop should keep going as long as count is above zero.",
        explanation: "while count > 0: re-checks the condition before each iteration and stops when count reaches 0." },
      { type: "line",  text: "    print(count)" },
      { type: "blank", placeholder: "    count ???= 1",
        answer: "    count -= 1",
        hint:   "Reduce count by 1 each iteration using the -= operator.",
        explanation: "count -= 1 is shorthand for count = count - 1. Without this the loop runs forever." },
      { type: "line",  text: "" },
      { type: "line",  text: "print(\"Go!\")" },
    ],
    outro: "You built a while loop with a decrement — and avoided an infinite loop by making sure the condition eventually becomes False.",
  },

  // ─── TOPIC: Functions ─────────────────────────────────────────────────────

  {
    id:         "pycb-06",
    title:      "Square a Number",
    topic:      "Functions",
    difficulty: 1,
    timeEst:    "5 min",
    skills:     ["def", "parameters", "return", "calling functions"],
    brief:      "Define a function called square that takes one parameter n and returns n squared. Then call it with 6 and print the result.",
    code: [
      { type: "blank", placeholder: "??? square(n):",
        answer: "def square(n):",
        hint:   "Functions are defined with the def keyword.",
        explanation: "def begins a function definition. The parameter n will hold whatever value the caller passes in." },
      { type: "blank", placeholder: "    ??? n * n",
        answer: "    return n * n",
        hint:   "Send the computed value back to the caller.",
        explanation: "return exits the function and passes the result back. Without return, Python returns None." },
      { type: "line",  text: "" },
      { type: "blank", placeholder: "print(square(???))",
        answer: "print(square(6))",
        hint:   "Call the function with the integer 6.",
        explanation: "Calling square(6) passes 6 as n, the function computes 36, and print() displays it." },
    ],
    outro: "You defined a function with a parameter and a return value — the fundamental building block for reusable code.",
  },

  {
    id:         "pycb-07",
    title:      "Reverse a String",
    topic:      "Functions",
    difficulty: 2,
    timeEst:    "8 min",
    skills:     ["def", "slicing", "return", "string manipulation"],
    brief:      "Define a function called reverse_str that takes a string s and returns it reversed using slice notation. Call it with 'python' and print the result.",
    code: [
      { type: "blank", placeholder: "def reverse_str(???):",
        answer: "def reverse_str(s):",
        hint:   "The function takes one parameter — the string to reverse.",
        explanation: "Naming the parameter s is conventional for a single string input." },
      { type: "blank", placeholder: "    return s[???]",
        answer: "    return s[::-1]",
        hint:   "Python's extended slice syntax [start:stop:step] — a step of -1 reverses.",
        explanation: "s[::-1] is the idiomatic Python way to reverse a sequence. It means: start at the end, go backwards one step at a time." },
      { type: "line",  text: "" },
      { type: "blank", placeholder: "print(reverse_str('???'))",
        answer: "print(reverse_str('python'))", alts: ["print(reverse_str(\"python\"))"],
        hint:   "Pass the string 'python'.",
        explanation: "reverse_str('python') returns 'nohtyp'. print() displays it." },
    ],
    outro: "Slice notation [::-1] is one of Python's most elegant tricks. You now know the idiomatic way to reverse any sequence.",
  },

  {
    id:         "pycb-08",
    title:      "List Sum",
    topic:      "Functions",
    difficulty: 2,
    timeEst:    "8 min",
    skills:     ["def", "for loop", "accumulator pattern", "return"],
    brief:      "Define a function called total that takes a list of numbers and returns their sum using a for loop (do not use the built-in sum()). Test it with [3, 7, 2, 9].",
    code: [
      { type: "blank", placeholder: "def total(???):",
        answer: "def total(numbers):",
        hint:   "The parameter will receive the list of numbers.",
        explanation: "Naming the parameter 'numbers' makes the function's intent clear." },
      { type: "blank", placeholder: "    ??? = 0",
        answer: "    result = 0",
        hint:   "You need an accumulator variable to collect the running total.",
        explanation: "The accumulator pattern: start at 0 and add each element to it in turn." },
      { type: "blank", placeholder: "    for num in ???:",
        answer: "    for num in numbers:",
        hint:   "Iterate over every item in the parameter list.",
        explanation: "for num in numbers: binds each element to num one at a time." },
      { type: "blank", placeholder: "        result ??? num",
        answer: "        result += num",
        hint:   "Add the current number to the running total.",
        explanation: "result += num is shorthand for result = result + num." },
      { type: "line",  text: "    return result" },
      { type: "line",  text: "" },
      { type: "line",  text: "print(total([3, 7, 2, 9]))  # 21" },
    ],
    outro: "The accumulator pattern appears everywhere in programming. You used it here to rebuild sum() from scratch.",
  },

];

export default pythonChallengesBeginner;
