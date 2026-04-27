/**
 * python/tests/beginner.js
 * Fill-in-the-blank test questions — Python Beginner
 *
 * 3 topics × 14 questions = 42 questions
 * IDs: pytb-01 … pytb-42
 *
 * Each question:
 *   id          — unique string
 *   prompt      — sentence/code with ___ as the blank
 *   answer      — canonical correct answer (trimmed, case-insensitive match)
 *   alts        — other accepted spellings / forms (optional)
 *   hint        — nudge without giving away the answer
 *   explanation — why the answer is correct
 */

const pythonTestsBeginner = {
  id:    "python-test-beginner",
  stack: "Python",
  topics: [

    // ─────────────────────────────────────────────────────────────────────────
    // TOPIC 1 — Syntax & Data Types  (pytb-01 … pytb-14)
    // ─────────────────────────────────────────────────────────────────────────
    {
      id:    "python-test-beginner-01",
      topic: "Syntax & Data Types",
      questions: [
        {
          id:      "pytb-01",
          prompt:  "A single-line comment in Python starts with the ___ symbol.",
          answer:  "#",
          hint:    "It is not // like in JavaScript.",
          explanation: "The # character marks everything after it on the same line as a comment. Python ignores it at runtime.",
        },
        {
          id:      "pytb-02",
          prompt:  "To display output to the console in Python 3 you call the ___ function.",
          answer:  "print",
          alts:    ["print()"],
          hint:    "It is a built-in function that requires parentheses.",
          explanation: "print() is Python 3's built-in function for writing values to standard output.",
        },
        {
          id:      "pytb-03",
          prompt:  "The data type of 3.14 in Python is ___.",
          answer:  "float",
          hint:    "Numbers with a decimal point belong to this type.",
          explanation: "Any number literal that contains a decimal point is a float. Python has no 'double' type.",
        },
        {
          id:      "pytb-04",
          prompt:  "An integer value in Python belongs to the ___ type.",
          answer:  "int",
          hint:    "Short for 'integer'.",
          explanation: "Whole numbers without a decimal point are stored as int objects in Python.",
        },
        {
          id:      "pytb-05",
          prompt:  "Text enclosed in quotes in Python is called a ___.",
          answer:  "string",
          alts:    ["str"],
          hint:    "It is the type used for any sequence of characters.",
          explanation: "A string (str) is Python's built-in type for text. You can use single quotes, double quotes, or triple quotes.",
        },
        {
          id:      "pytb-06",
          prompt:  "bool(0) evaluates to ___ in Python.",
          answer:  "False",
          hint:    "Zero is falsy.",
          explanation: "In Python, 0, empty strings, None, and empty collections are all falsy. bool(0) returns the boolean False.",
        },
        {
          id:      "pytb-07",
          prompt:  "The built-in function ___ returns the data type of a variable.",
          answer:  "type",
          alts:    ["type()"],
          hint:    "You pass the variable as an argument to this function.",
          explanation: "type(x) returns the class object that describes x's type, e.g. <class 'int'>.",
        },
        {
          id:      "pytb-08",
          prompt:  "To convert the string '42' into an integer you call ___('42').",
          answer:  "int",
          hint:    "The function name matches the type name.",
          explanation: "int() is a built-in constructor that parses a string representation of a whole number into an int object.",
        },
        {
          id:      "pytb-09",
          prompt:  "An ordered, changeable collection of items in Python is called a ___.",
          answer:  "list",
          hint:    "It is defined with square brackets.",
          explanation: "A list is Python's most flexible sequence type. It is mutable, ordered, and allows duplicates.",
        },
        {
          id:      "pytb-10",
          prompt:  "An ordered, unchangeable collection is called a ___.",
          answer:  "tuple",
          hint:    "It is defined with parentheses and cannot be modified after creation.",
          explanation: "Tuples are immutable sequences. You cannot add, remove, or change elements after creation.",
        },
        {
          id:      "pytb-11",
          prompt:  "A collection of key-value pairs in Python is called a ___.",
          answer:  "dict",
          alts:    ["dictionary"],
          hint:    "Its literal syntax uses curly braces with colons.",
          explanation: "A dict (dictionary) maps unique keys to values. Access values with dict[key].",
        },
        {
          id:      "pytb-12",
          prompt:  "An unordered collection of unique values in Python is called a ___.",
          answer:  "set",
          hint:    "It is created with curly braces but has no key-value pairs.",
          explanation: "A set stores unique elements with no guaranteed order. Duplicate values are automatically removed.",
        },
        {
          id:      "pytb-13",
          prompt:  "The operator used to check if two values are equal in Python is ___.",
          answer:  "==",
          hint:    "It is two equals signs, not one.",
          explanation: "== is the equality comparison operator. A single = is the assignment operator.",
        },
        {
          id:      "pytb-14",
          prompt:  "The keyword used to represent the absence of a value in Python is ___.",
          answer:  "None",
          hint:    "It is capitalised and is Python's equivalent of null.",
          explanation: "None is a singleton object of type NoneType. It is used to signal 'no value' or 'missing data'.",
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // TOPIC 2 — Control Flow & Functions  (pytb-15 … pytb-28)
    // ─────────────────────────────────────────────────────────────────────────
    {
      id:    "python-test-beginner-02",
      topic: "Control Flow & Functions",
      questions: [
        {
          id:      "pytb-15",
          prompt:  "In Python, an if-statement block is defined by its ___.",
          answer:  "indentation",
          hint:    "Python uses spaces instead of braces.",
          explanation: "Python uses indentation (typically 4 spaces) to delimit code blocks instead of curly braces.",
        },
        {
          id:      "pytb-16",
          prompt:  "The keyword to handle the 'otherwise' case of an if-statement is ___.",
          answer:  "else",
          hint:    "It comes after the if block.",
          explanation: "else defines a block that runs when the if condition is False.",
        },
        {
          id:      "pytb-17",
          prompt:  "The keyword used to test multiple conditions after an initial if is ___.",
          answer:  "elif",
          hint:    "It is short for 'else if'.",
          explanation: "elif lets you chain additional conditions without nesting. Python evaluates them in order.",
        },
        {
          id:      "pytb-18",
          prompt:  "The Python loop that iterates over a sequence is the ___ loop.",
          answer:  "for",
          hint:    "It uses the 'in' keyword.",
          explanation: "for x in iterable: steps through each item in the sequence one at a time.",
        },
        {
          id:      "pytb-19",
          prompt:  "The Python loop that repeats while a condition is true is the ___ loop.",
          answer:  "while",
          hint:    "It keeps running until its condition becomes False.",
          explanation: "while condition: re-evaluates the condition before each iteration and stops when it is False.",
        },
        {
          id:      "pytb-20",
          prompt:  "To exit a loop early in Python you use the ___ statement.",
          answer:  "break",
          hint:    "It immediately stops the current loop.",
          explanation: "break terminates the innermost loop and resumes execution after it.",
        },
        {
          id:      "pytb-21",
          prompt:  "To skip the rest of the current iteration and move to the next one, use ___.",
          answer:  "continue",
          hint:    "It skips but does not stop the loop.",
          explanation: "continue jumps back to the loop header and starts the next iteration without executing the remaining body.",
        },
        {
          id:      "pytb-22",
          prompt:  "The built-in function ___ generates a sequence of integers for looping.",
          answer:  "range",
          alts:    ["range()"],
          hint:    "Commonly used as: for i in ___(10).",
          explanation: "range(n) produces integers 0 through n-1. range(start, stop, step) gives full control.",
        },
        {
          id:      "pytb-23",
          prompt:  "A reusable block of code is defined in Python using the ___ keyword.",
          answer:  "def",
          hint:    "It is followed by the function name and parentheses.",
          explanation: "def name(params): begins a function definition. The body is indented beneath it.",
        },
        {
          id:      "pytb-24",
          prompt:  "To send a value back from a function you use the ___ keyword.",
          answer:  "return",
          hint:    "Without it the function returns None.",
          explanation: "return exits the function and optionally sends a value back to the caller.",
        },
        {
          id:      "pytb-25",
          prompt:  "A variable defined inside a function has ___ scope.",
          answer:  "local",
          hint:    "It cannot be accessed outside the function.",
          explanation: "Variables created inside a function are local — they exist only during that function's execution.",
        },
        {
          id:      "pytb-26",
          prompt:  "An anonymous one-line function in Python is defined with the ___ keyword.",
          answer:  "lambda",
          hint:    "It is often used with map() and filter().",
          explanation: "lambda arguments: expression creates an anonymous function that returns the expression's value.",
        },
        {
          id:      "pytb-27",
          prompt:  "A function that calls itself is called a ___ function.",
          answer:  "recursive",
          hint:    "It must have a base case to stop.",
          explanation: "Recursion is when a function calls itself. Python has a default recursion limit of 1000.",
        },
        {
          id:      "pytb-28",
          prompt:  "The built-in function ___ returns the number of items in a list or string.",
          answer:  "len",
          alts:    ["len()"],
          hint:    "Short for 'length'.",
          explanation: "len(obj) works on any sequence or collection: strings, lists, tuples, dicts, sets.",
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // TOPIC 3 — Lists, Dicts & String Methods  (pytb-29 … pytb-42)
    // ─────────────────────────────────────────────────────────────────────────
    {
      id:    "python-test-beginner-03",
      topic: "Lists, Dicts & String Methods",
      questions: [
        {
          id:      "pytb-29",
          prompt:  "To add an item to the end of a list you call list.___( item ).",
          answer:  "append",
          hint:    "It modifies the list in place.",
          explanation: "list.append(x) adds x as a single element to the end. It returns None.",
        },
        {
          id:      "pytb-30",
          prompt:  "To remove and return the last item of a list you call list.___().",
          answer:  "pop",
          hint:    "You can also pass an index to remove a specific position.",
          explanation: "list.pop() removes and returns the last element. list.pop(i) removes the element at index i.",
        },
        {
          id:      "pytb-31",
          prompt:  "List elements are accessed by their ___, starting at 0.",
          answer:  "index",
          hint:    "The first element is at position 0.",
          explanation: "Python uses zero-based indexing. my_list[0] is the first item, my_list[-1] is the last.",
        },
        {
          id:      "pytb-32",
          prompt:  "A list slice my_list[1:4] returns elements at indices 1, 2, and ___.",
          answer:  "3",
          hint:    "The stop index is exclusive.",
          explanation: "Slicing [start:stop] includes start but excludes stop. [1:4] gives indices 1, 2, 3.",
        },
        {
          id:      "pytb-33",
          prompt:  "To sort a list in place you call list.___().",
          answer:  "sort",
          hint:    "This modifies the original list.",
          explanation: "list.sort() sorts the list in ascending order by default. Use sorted(list) to get a new sorted list.",
        },
        {
          id:      "pytb-34",
          prompt:  "To check whether a key exists in a dictionary you use the ___ operator.",
          answer:  "in",
          hint:    "Same operator used to check membership in a list.",
          explanation: "'key in my_dict' returns True if the key exists. This is O(1) for dictionaries.",
        },
        {
          id:      "pytb-35",
          prompt:  "dict.___() returns a view of all key-value pairs as tuples.",
          answer:  "items",
          hint:    "Used commonly in for key, value in dict.___(): loops.",
          explanation: "dict.items() returns a view object of (key, value) pairs. It is often used for iteration.",
        },
        {
          id:      "pytb-36",
          prompt:  "dict.___() returns a view of all keys in the dictionary.",
          answer:  "keys",
          hint:    "There is also a matching method for values.",
          explanation: "dict.keys() returns a view object of all keys. It updates automatically if the dict changes.",
        },
        {
          id:      "pytb-37",
          prompt:  "To get the value for a key without raising an error if missing, use dict.___( key ).",
          answer:  "get",
          hint:    "It returns None if the key does not exist, instead of raising KeyError.",
          explanation: "dict.get(key) returns the value or None. dict.get(key, default) returns the default instead.",
        },
        {
          id:      "pytb-38",
          prompt:  "To join a list of strings into one string, call ___.join( list ).",
          answer:  "separator",
          alts:    ["sep", "delimiter", "glue", "\", \"", "\" \"", "\"-\""],
          hint:    "The string you call join on becomes the separator between items.",
          explanation: "The join() method is called on the separator string: ', '.join(['a','b']) produces 'a, b'.",
        },
        {
          id:      "pytb-39",
          prompt:  "str.___() removes leading and trailing whitespace from a string.",
          answer:  "strip",
          hint:    "lstrip and rstrip do only one side each.",
          explanation: "str.strip() removes whitespace (spaces, tabs, newlines) from both ends of the string.",
        },
        {
          id:      "pytb-40",
          prompt:  "str.___() returns a lowercase copy of the string.",
          answer:  "lower",
          hint:    "The opposite method is upper().",
          explanation: "str.lower() converts all characters to lowercase. The original string is not modified.",
        },
        {
          id:      "pytb-41",
          prompt:  "str.___( old, new ) returns a copy of the string with all occurrences of old replaced by new.",
          answer:  "replace",
          hint:    "It does not modify the original string.",
          explanation: "str.replace(old, new) scans the string and substitutes every match. Strings are immutable, so a new string is returned.",
        },
        {
          id:      "pytb-42",
          prompt:  "str.___( separator ) splits a string into a list of substrings.",
          answer:  "split",
          hint:    "The default separator is any whitespace.",
          explanation: "str.split() splits on whitespace by default. str.split(',') splits on commas, etc.",
        },
      ],
    },

  ],
};

export default pythonTestsBeginner;
