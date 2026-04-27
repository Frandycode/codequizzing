// Python — Advanced (50 questions, IDs: pa1–pa50)
// Topics: OOP, Decorators & Iterators (pa1–pa25) | Async, Concurrency & Testing (pa26–pa50)

const pythonAdvanced = {
  id: "python-advanced",
  stack: "Python",
  topic: "Python Advanced",
  questions: [

    // ── SECTION 1: OOP, Decorators & Iterators (pa1–pa25) ───────────────────

    {
      id: "pa1",
      question: "What is a 'dunder' (magic/special) method in Python?",
      hint: "They start and end with double underscores.",
      answerOptions: [
        { text: "Methods like __str__, __len__, and __add__ that define how built-in operations behave on your objects", isCorrect: true,  rationale: "Dunder methods allow operator overloading and integration with Python builtins. __str__ controls str(), __add__ controls +." },
        { text: "Private methods that cannot be called from outside the class",                                         isCorrect: false, rationale: "Private methods use a single underscore prefix by convention. Dunder methods are for special behavior." },
        { text: "Deprecated methods kept for backward compatibility",                                                   isCorrect: false, rationale: "Dunder methods are core Python — not deprecated. They enable Python's data model." },
        { text: "Methods generated automatically by Python's metaclass system",                                         isCorrect: false, rationale: "You define dunder methods yourself. Some are inherited from object, but you override them." },
      ],
    },
    {
      id: "pa2",
      question: "What does __repr__ do and how does it differ from __str__?",
      hint: "One is for developers, the other for end users.",
      answerOptions: [
        { text: "__repr__ returns an unambiguous developer-oriented string; __str__ returns a readable user-facing string", isCorrect: true,  rationale: "repr() is for debugging — ideally returns something you could use to recreate the object. str() is for display." },
        { text: "They are identical — both return the same string representation",                                         isCorrect: false, rationale: "They serve different purposes. If __str__ is missing, Python falls back to __repr__, but not vice versa." },
        { text: "__repr__ is used by print(); __str__ is used by the REPL",                                               isCorrect: false, rationale: "It's the opposite: print() uses __str__; the REPL uses __repr__." },
        { text: "__repr__ must return bytes; __str__ must return a string",                                               isCorrect: false, rationale: "Both must return strings (str). __bytes__ returns bytes." },
      ],
    },
    {
      id: "pa3",
      question: "What is a class method (@classmethod) in Python?",
      hint: "Its first parameter is 'cls', not 'self'.",
      answerOptions: [
        { text: "A method that receives the class itself as its first argument and can be called on the class without an instance", isCorrect: true,  rationale: "@classmethod uses 'cls' as first param. Useful for factory methods: MyClass.from_string('...')." },
        { text: "A method that can be called on both an instance and the class interchangeably",                                   isCorrect: false, rationale: "Regular instance methods require an instance. class methods receive the class — they're distinct." },
        { text: "A method that accesses only class-level (shared) attributes, not instance attributes",                            isCorrect: false, rationale: "classmethods receive cls and can access class attributes, but that's not the defining characteristic." },
        { text: "A method decorated with @staticmethod that doesn't need self or cls",                                             isCorrect: false, rationale: "@staticmethod takes no self or cls. @classmethod takes cls. They're different decorators." },
      ],
    },
    {
      id: "pa4",
      question: "What is a static method (@staticmethod) in Python?",
      hint: "It has no access to the instance or the class.",
      answerOptions: [
        { text: "A method that belongs to the class namespace but receives neither self nor cls — it's just a regular function grouped in the class", isCorrect: true,  rationale: "@staticmethod is used for utility functions related to the class but not needing its state." },
        { text: "A method that can never be overridden in a subclass",                                                                                 isCorrect: false, rationale: "Static methods can be overridden. 'static' here means no implicit first argument, not final/sealed." },
        { text: "A method that is thread-safe and can run concurrently",                                                                               isCorrect: false, rationale: "Static methods have nothing to do with thread safety. The name refers to having no instance/class binding." },
        { text: "A method that is cached after its first call",                                                                                        isCorrect: false, rationale: "Caching uses @functools.lru_cache. @staticmethod just removes the implicit argument." },
      ],
    },
    {
      id: "pa5",
      question: "What is 'multiple inheritance' in Python and what problem can it cause?",
      hint: "The 'diamond problem' is the classic issue.",
      answerOptions: [
        { text: "A class inheriting from more than one parent; can cause method resolution ambiguity (diamond problem), solved by MRO", isCorrect: true,  rationale: "Python uses C3 linearization (MRO) to determine method lookup order. Use super() consistently." },
        { text: "A class that is imported from multiple modules at once",                                                              isCorrect: false, rationale: "Multiple imports are unrelated to inheritance. Multiple inheritance is about parent classes." },
        { text: "A class that overrides multiple parent methods simultaneously",                                                       isCorrect: false, rationale: "Overriding many methods is polymorphism, not multiple inheritance." },
        { text: "Python doesn't support multiple inheritance",                                                                         isCorrect: false, rationale: "Python fully supports multiple inheritance: class C(A, B):." },
      ],
    },
    {
      id: "pa6",
      question: "What does Python's Method Resolution Order (MRO) determine?",
      hint: "When multiple parents define the same method, Python needs to pick one.",
      answerOptions: [
        { text: "The order in which Python searches parent classes to find a method when it's not on the current class", isCorrect: true,  rationale: "MRO is computed via C3 linearization. Use ClassName.__mro__ or ClassName.mro() to inspect it." },
        { text: "The order in which methods are defined within a single class",                                          isCorrect: false, rationale: "Definition order doesn't affect lookup. MRO resolves inheritance hierarchies." },
        { text: "The order in which Python loads modules at startup",                                                    isCorrect: false, rationale: "Module loading order is separate. MRO is purely about class inheritance lookup." },
        { text: "The order in which static methods are executed",                                                        isCorrect: false, rationale: "MRO applies to all methods regardless of type — not just static methods." },
      ],
    },
    {
      id: "pa7",
      question: "What is a 'property' decorator in Python?",
      hint: "It lets you use a method like an attribute.",
      answerOptions: [
        { text: "Turns a method into a managed attribute with optional getter, setter, and deleter", isCorrect: true,  rationale: "@property makes the method callable as obj.name (no parentheses). Add @name.setter for write access." },
        { text: "Marks a class attribute as read-only permanently",                                 isCorrect: false, rationale: "@property creates a descriptor. You can add a setter if you want write access." },
        { text: "Caches the result of a method after the first call",                               isCorrect: false, rationale: "Caching is @functools.cached_property (Python 3.8+). Plain @property recomputes each access." },
        { text: "Validates the type of an attribute on assignment",                                 isCorrect: false, rationale: "You can add type validation in the setter, but @property itself doesn't enforce types automatically." },
      ],
    },
    {
      id: "pa8",
      question: "What is a Python decorator and how does it work mechanically?",
      hint: "It's a function that takes a function and returns a function.",
      answerOptions: [
        { text: "A callable that receives a function, wraps it in another function, and returns the wrapper — applied with @syntax", isCorrect: true,  rationale: "@my_decorator before def f(): is equivalent to f = my_decorator(f). The decorator replaces f with the wrapped version." },
        { text: "A special comment that documents what a function does",                                                             isCorrect: false, rationale: "Documentation uses docstrings (triple-quoted strings). Decorators transform functions." },
        { text: "A way to restrict a function so it only accepts certain types",                                                     isCorrect: false, rationale: "Type restrictions can be implemented inside a decorator, but decorators are general-purpose transformers." },
        { text: "A method inherited from the built-in 'Decorator' base class",                                                       isCorrect: false, rationale: "There is no 'Decorator' base class. Decorators are any callable that takes and returns a callable." },
      ],
    },
    {
      id: "pa9",
      question: "Why should you use @functools.wraps when writing a decorator?",
      hint: "It preserves the wrapped function's metadata.",
      answerOptions: [
        { text: "It copies __name__, __doc__, and other attributes from the original function to the wrapper, preserving introspection", isCorrect: true,  rationale: "Without @wraps, the wrapper function replaces the original's metadata. With it, help() and debugging show the real function's info." },
        { text: "It makes the decorator run faster by caching the result",                                                             isCorrect: false, rationale: "@wraps only copies metadata. For caching, use @functools.lru_cache." },
        { text: "It automatically handles *args and **kwargs forwarding",                                                              isCorrect: false, rationale: "You must manually include *args/**kwargs in the wrapper signature. @wraps doesn't add that." },
        { text: "It prevents the decorator from being applied more than once",                                                         isCorrect: false, rationale: "@wraps doesn't limit application. It preserves function metadata." },
      ],
    },
    {
      id: "pa10",
      question: "What is a generator function in Python?",
      hint: "It uses 'yield' instead of 'return'.",
      answerOptions: [
        { text: "A function that yields values one at a time, pausing between yields, producing a lazy iterator", isCorrect: true,  rationale: "Each call to next() resumes the function from where it left off. Memory-efficient for large sequences." },
        { text: "A function that generates a list of all results at once",                                        isCorrect: false, rationale: "Generators are lazy — they produce values on demand. Lists generate everything at once." },
        { text: "A class that creates objects using a factory pattern",                                           isCorrect: false, rationale: "Factory classes use different patterns. Generator functions specifically use 'yield'." },
        { text: "A function that is called automatically when Python starts",                                    isCorrect: false, rationale: "Auto-start functions are not a concept in Python. Generators yield values on demand." },
      ],
    },
    {
      id: "pa11",
      question: "What is the difference between a generator expression and a list comprehension?",
      hint: "One is lazy, the other is eager.",
      answerOptions: [
        { text: "A generator expression (x for x in ...) is lazy and memory-efficient; a list comprehension [x for x in ...] builds the full list immediately", isCorrect: true,  rationale: "Generator expressions yield one item at a time. Use them for large datasets where you don't need all values at once." },
        { text: "They are interchangeable — the result is always the same",                                                                                       isCorrect: false, rationale: "They differ in type (generator vs list), memory usage, and whether you can index into the result." },
        { text: "Generator expressions can only be used once; list comprehensions can be reused",                                                                  isCorrect: false, rationale: "Generators are exhausted after one pass — correct. But this is a consequence, not just a policy." },
        { text: "List comprehensions are only valid inside function bodies",                                                                                       isCorrect: false, rationale: "List comprehensions work at any scope. Generator expressions also work anywhere." },
      ],
    },
    {
      id: "pa12",
      question: "What does the '__iter__' and '__next__' protocol define?",
      hint: "These methods make an object work in a for loop.",
      answerOptions: [
        { text: "__iter__ returns the iterator object itself; __next__ returns the next value or raises StopIteration when exhausted", isCorrect: true,  rationale: "Any object implementing both methods is an iterator. for loops call iter() then repeatedly call next() until StopIteration." },
        { text: "__iter__ is called once per loop; __next__ is the loop body",                                                        isCorrect: false, rationale: "__iter__ returns the iterator; __next__ is called on each iteration to get the next value." },
        { text: "They are only needed for generators and not for custom classes",                                                     isCorrect: false, rationale: "Any class implementing __iter__ and __next__ becomes an iterator — you don't need to be a generator." },
        { text: "__next__ moves to the previous item; __iter__ moves to the next",                                                   isCorrect: false, rationale: "__next__ always advances forward. Iterators don't go backwards unless explicitly designed to." },
      ],
    },
    {
      id: "pa13",
      question: "What is a context manager and what dunders does it use?",
      hint: "It's what powers the 'with' statement.",
      answerOptions: [
        { text: "__enter__ and __exit__ — called on 'with' block entry and exit, handling setup and guaranteed cleanup", isCorrect: true,  rationale: "with open('f') as f: calls f.__enter__(). __exit__ is called on block exit — even if an exception occurs." },
        { text: "__start__ and __stop__ — begin and end the managed block",                                              isCorrect: false, rationale: "The correct dunder methods are __enter__ and __exit__, not __start__ and __stop__." },
        { text: "__init__ and __del__ — create and destroy the managed object",                                         isCorrect: false, rationale: "__init__/__del__ are for object lifecycle, not the 'with' protocol. The with protocol uses __enter__/__exit__." },
        { text: "__open__ and __close__ — specific to file objects only",                                               isCorrect: false, rationale: "There are no __open__/__close__ dunder methods. Context managers use __enter__ and __exit__." },
      ],
    },
    {
      id: "pa14",
      question: "What is 'monkey patching' in Python?",
      hint: "It means dynamically modifying a module or class at runtime.",
      answerOptions: [
        { text: "Dynamically replacing or extending a class or module's attributes/methods at runtime, often for testing or fixing bugs", isCorrect: true,  rationale: "Because Python objects are mutable, you can replace any attribute at runtime: SomeClass.method = new_function." },
        { text: "A debugging technique that adds print statements throughout a codebase",                                                 isCorrect: false, rationale: "Adding prints is 'printf debugging', not monkey patching." },
        { text: "A code style where all variable names use animal metaphors",                                                             isCorrect: false, rationale: "There's no such naming convention. Monkey patching is about runtime modifications." },
        { text: "Using Python to automate tasks in a Jupyter notebook",                                                                   isCorrect: false, rationale: "Jupyter automation is unrelated. Monkey patching modifies existing classes/modules at runtime." },
      ],
    },
    {
      id: "pa15",
      question: "What is a Python 'dataclass' and what does @dataclass provide?",
      hint: "It auto-generates boilerplate OOP methods.",
      answerOptions: [
        { text: "A class decorator that auto-generates __init__, __repr__, and __eq__ based on annotated fields", isCorrect: true,  rationale: "@dataclass(from dataclasses import dataclass) eliminates boilerplate. Fields are declared as class-level annotations." },
        { text: "A class that can only store data and has no methods",                                            isCorrect: false, rationale: "Dataclasses can have methods. The decorator just auto-generates common ones." },
        { text: "A dictionary subclass with type-checked values",                                                 isCorrect: false, rationale: "TypedDict from typing provides that. @dataclass generates a class, not a dict." },
        { text: "A class that connects to a database and stores rows as objects",                                 isCorrect: false, rationale: "Database ORM patterns (like SQLAlchemy models) can use dataclasses but that's not what @dataclass is." },
      ],
    },
    {
      id: "pa16",
      question: "What does 'yield from' do in a generator?",
      hint: "It delegates to another iterable.",
      answerOptions: [
        { text: "Delegates iteration to a sub-generator or iterable, transparently passing values and exceptions", isCorrect: true,  rationale: "'yield from iterable' is equivalent to 'for x in iterable: yield x' but more efficient and handles send()/throw() correctly." },
        { text: "Yields all remaining values from the generator and then closes it",                              isCorrect: false, rationale: "'yield from' delegates to another iterable. The generator continues after the sub-iterable is exhausted." },
        { text: "Returns a value from a generator, ending its execution",                                         isCorrect: false, rationale: "'return' ends a generator. 'yield from' delegates further iteration." },
        { text: "Imports values from another module's generator",                                                 isCorrect: false, rationale: "Importing uses 'import'. 'yield from' delegates iteration within a single generator." },
      ],
    },
    {
      id: "pa17",
      question: "What is the purpose of '__slots__' in a Python class?",
      hint: "It trades flexibility for memory efficiency.",
      answerOptions: [
        { text: "Explicitly lists allowed instance attributes, preventing a per-instance __dict__ and reducing memory usage", isCorrect: true,  rationale: "Without __slots__, each instance has a __dict__ dict. With __slots__ = ['x', 'y'], attributes are stored in a compact array." },
        { text: "Limits how many instances of the class can be created",                                                     isCorrect: false, rationale: "__slots__ controls attribute storage, not instance count. Use a singleton pattern to limit instances." },
        { text: "Reserves time slots for concurrent method execution",                                                        isCorrect: false, rationale: "__slots__ has nothing to do with concurrency. It's a memory optimization for attributes." },
        { text: "Makes all class attributes thread-safe by using locks",                                                      isCorrect: false, rationale: "__slots__ doesn't add thread safety. Use threading.Lock for that." },
      ],
    },
    {
      id: "pa18",
      question: "What is 'duck typing' in Python?",
      hint: "'If it quacks like a duck, it's a duck.'",
      answerOptions: [
        { text: "An object's suitability is determined by the presence of specific methods/attributes, not its actual type", isCorrect: true,  rationale: "Python doesn't require isinstance() checks. If an object has .read(), it can be treated as a file-like object." },
        { text: "A type system that automatically converts between compatible types",                                         isCorrect: false, rationale: "Python doesn't auto-convert types. Duck typing is about method-based interface checking." },
        { text: "A pattern where all variable names must match their type name",                                              isCorrect: false, rationale: "Python has no such naming requirement. Duck typing is a philosophy about dynamic type checking." },
        { text: "A way to add type annotations to function parameters",                                                       isCorrect: false, rationale: "Type annotations are separate (def f(x: int)). Duck typing avoids strict type enforcement altogether." },
      ],
    },
    {
      id: "pa19",
      question: "What does @lru_cache from functools do?",
      hint: "LRU stands for Least Recently Used.",
      answerOptions: [
        { text: "Memoizes function results — caches return values keyed by arguments, evicting the least recently used when the cache is full", isCorrect: true,  rationale: "@lru_cache(maxsize=128) wraps a function. Repeated calls with the same args return the cached result instantly." },
        { text: "Limits how many times a function can be called to prevent overuse",                                                             isCorrect: false, rationale: "@lru_cache caches results for speed. There is no call-limiting functionality." },
        { text: "Logs each function call to a rotating log file",                                                                                isCorrect: false, rationale: "LRU = Least Recently Used caching, not logging. Use Python's 'logging' module for logs." },
        { text: "Runs the function lazily — only when its return value is first accessed",                                                       isCorrect: false, rationale: "lru_cache doesn't delay execution. It executes on first call and caches the result for subsequent calls." },
      ],
    },
    {
      id: "pa20",
      question: "What is an 'abstract base class' (ABC) in Python?",
      hint: "It defines an interface that subclasses must implement.",
      answerOptions: [
        { text: "A class that cannot be instantiated directly and defines abstract methods that subclasses must implement", isCorrect: true,  rationale: "from abc import ABC, abstractmethod. Subclasses that don't implement abstract methods raise TypeError on instantiation." },
        { text: "A class that contains only class-level attributes and no instance methods",                                isCorrect: false, rationale: "ABCs can have concrete methods too. The defining feature is @abstractmethod requirements." },
        { text: "The base class that all Python objects inherit from",                                                      isCorrect: false, rationale: "All Python objects inherit from 'object', not ABC. ABC is a separate tool for defining interfaces." },
        { text: "A class that uses only single inheritance",                                                               isCorrect: false, rationale: "ABCs have nothing to do with inheritance depth. They enforce interface contracts." },
      ],
    },
    {
      id: "pa21",
      question: "What does the 'itertools' module provide?",
      hint: "Efficient, combinatorial iteration tools.",
      answerOptions: [
        { text: "Memory-efficient iterator building blocks: chain, product, combinations, permutations, groupby, and more", isCorrect: true,  rationale: "itertools.chain combines iterables; itertools.product gives Cartesian products; all work lazily without building lists." },
        { text: "Tools for iterating over database query results",                                                          isCorrect: false, rationale: "Database iteration is handled by DB libraries (sqlite3, SQLAlchemy). itertools works on Python iterables." },
        { text: "A collection of type-annotated iteration utilities",                                                       isCorrect: false, rationale: "itertools is about algorithmic iteration patterns, not type annotations." },
        { text: "Functions for sorting and filtering large datasets in parallel",                                           isCorrect: false, rationale: "itertools is single-threaded. Use multiprocessing or concurrent.futures for parallel work." },
      ],
    },
    {
      id: "pa22",
      question: "What does 'functools.partial' do?",
      hint: "It pre-fills some of a function's arguments.",
      answerOptions: [
        { text: "Creates a new function with some arguments pre-filled, reducing arity (partial application)", isCorrect: true,  rationale: "multiply = lambda x, y: x * y; double = partial(multiply, 2). Now double(5) → 10." },
        { text: "Splits a function into two parts: setup and teardown",                                        isCorrect: false, rationale: "functools.partial is about partial application of arguments, not function splitting." },
        { text: "Runs part of a function and pauses until called again",                                       isCorrect: false, rationale: "Pausing is done by generators or coroutines. partial() creates a new callable with pre-set args." },
        { text: "Validates that only a partial set of expected arguments were provided",                       isCorrect: false, rationale: "partial() doesn't validate — it pre-fills arguments. Validation is done separately." },
      ],
    },
    {
      id: "pa23",
      question: "What is a 'namedtuple' and when would you use it?",
      hint: "It's like a tuple but with named fields.",
      answerOptions: [
        { text: "An immutable, lightweight data structure where fields have names — like a tuple but accessible by attribute name", isCorrect: true,  rationale: "from collections import namedtuple; Point = namedtuple('Point', ['x', 'y']); p = Point(1, 2); p.x → 1." },
        { text: "A mutable tuple that supports item assignment",                                                                    isCorrect: false, rationale: "Namedtuples are still immutable. For mutable named fields, use @dataclass or a regular class." },
        { text: "A dictionary that preserves insertion order and allows index access",                                              isCorrect: false, rationale: "That's an OrderedDict (or regular dict in Python 3.7+). Namedtuples are tuple-based." },
        { text: "A custom exception class with named error fields",                                                                 isCorrect: false, rationale: "Custom exceptions inherit from Exception. Namedtuples are general-purpose data containers." },
      ],
    },
    {
      id: "pa24",
      question: "What is 'operator overloading' in Python?",
      hint: "You can make + or == mean something custom for your class.",
      answerOptions: [
        { text: "Defining dunder methods like __add__ or __eq__ so that operators like + and == work with custom objects", isCorrect: true,  rationale: "class Vector: def __add__(self, other): return Vector(self.x + other.x, ...) — enables v1 + v2." },
        { text: "Replacing a built-in operator with a custom operator symbol",                                             isCorrect: false, rationale: "Python's operator symbols are fixed. You can change what they DO for your types, not invent new symbols." },
        { text: "Making operators accept more arguments than usual",                                                       isCorrect: false, rationale: "Overloading in Python means defining custom behavior, not expanding argument count." },
        { text: "Wrapping standard operators with error handling",                                                         isCorrect: false, rationale: "Error handling is done separately. Operator overloading defines custom semantics via dunder methods." },
      ],
    },
    {
      id: "pa25",
      question: "What is a 'descriptor' in Python?",
      hint: "It controls attribute access via __get__, __set__, and __delete__.",
      answerOptions: [
        { text: "An object that customises attribute access on another class by implementing __get__, __set__, or __delete__", isCorrect: true,  rationale: "Properties, classmethods, and staticmethods are all implemented as descriptors. Powerful for validation and lazy loading." },
        { text: "A string that describes what a class does (like a docstring)",                                               isCorrect: false, rationale: "Docstrings are plain strings. Descriptors are objects implementing the descriptor protocol." },
        { text: "A type annotation that describes expected attribute types",                                                   isCorrect: false, rationale: "Type annotations use the 'typing' module. Descriptors are about attribute access control." },
        { text: "A configuration object passed to the class constructor",                                                     isCorrect: false, rationale: "Constructor arguments are regular parameters. Descriptors hook into Python's attribute access machinery." },
      ],
    },

    // ── SECTION 2: Async, Concurrency & Testing (pa26–pa50) ─────────────────

    {
      id: "pa26",
      question: "What is the difference between concurrency and parallelism in Python?",
      hint: "One is about managing tasks, the other about truly running them simultaneously.",
      answerOptions: [
        { text: "Concurrency is about managing multiple tasks (often via switching); parallelism is running multiple tasks at the exact same time on multiple CPUs", isCorrect: true,  rationale: "Threading gives concurrency. multiprocessing gives parallelism. asyncio gives concurrency via cooperative multitasking." },
        { text: "They are synonymous — both mean running tasks at the same time",                                                                                    isCorrect: false, rationale: "They're related but distinct. A single-core system can be concurrent (interleaving) but not parallel." },
        { text: "Concurrency requires multiple CPUs; parallelism works on one CPU",                                                                                  isCorrect: false, rationale: "It's the opposite. Concurrency can happen on one CPU (task switching). Parallelism needs multiple CPUs." },
        { text: "Parallelism is only achievable in Python with the asyncio library",                                                                                 isCorrect: false, rationale: "True parallelism in Python uses the multiprocessing module. asyncio provides concurrent, not parallel, execution." },
      ],
    },
    {
      id: "pa27",
      question: "What is the Global Interpreter Lock (GIL) in Python?",
      hint: "It limits true multi-threading for CPU work.",
      answerOptions: [
        { text: "A mutex in CPython that allows only one thread to execute Python bytecode at a time, limiting CPU parallelism", isCorrect: true,  rationale: "The GIL prevents true parallel threading for CPU-bound tasks. Use multiprocessing or C extensions for CPU parallelism." },
        { text: "A lock that prevents multiple processes from accessing the same file",                                          isCorrect: false, rationale: "File locking is separate. The GIL is internal to CPython's memory management." },
        { text: "A feature that makes Python code thread-safe automatically",                                                    isCorrect: false, rationale: "The GIL prevents race conditions in CPython's internals, but your own shared data structures still need explicit locking." },
        { text: "A setting that can be disabled in any Python environment",                                                      isCorrect: false, rationale: "Disabling the GIL requires special builds. Python 3.13 introduced optional GIL disabling as an experimental feature." },
      ],
    },
    {
      id: "pa28",
      question: "What is the 'threading' module used for?",
      hint: "It creates lightweight threads that share memory.",
      answerOptions: [
        { text: "Creating threads for I/O-bound concurrency within the same process, sharing memory space", isCorrect: true,  rationale: "Python threads are OS threads but limited by the GIL for CPU tasks. Great for I/O-bound work (network, disk)." },
        { text: "Running independent programs in parallel as separate processes",                           isCorrect: false, rationale: "Separate processes use the 'multiprocessing' module. Threads share memory within one process." },
        { text: "Providing async/await coroutine-based concurrency",                                       isCorrect: false, rationale: "Async coroutines use the 'asyncio' module. threading uses OS-level threads." },
        { text: "Limiting a function to running on a single CPU core",                                     isCorrect: false, rationale: "Core affinity is not handled by the threading module. GIL naturally limits threads to one core at a time for Python bytecode." },
      ],
    },
    {
      id: "pa29",
      question: "What is the 'multiprocessing' module and when should you use it?",
      hint: "It bypasses the GIL by using separate processes.",
      answerOptions: [
        { text: "Creates separate OS processes with independent memory — ideal for CPU-bound tasks that need true parallelism", isCorrect: true,  rationale: "Each process has its own GIL and memory. Communication uses Queues or Pipes. Higher overhead than threads." },
        { text: "Optimizes a single-threaded program to use all CPU cores automatically",                                       isCorrect: false, rationale: "multiprocessing spawns separate processes. You must explicitly divide the work between them." },
        { text: "Provides the same benefits as threading but with less memory",                                                 isCorrect: false, rationale: "Processes use MORE memory than threads (separate address spaces) but bypass the GIL for CPU work." },
        { text: "Should be used for all concurrency tasks because threads are broken in Python",                                isCorrect: false, rationale: "Threads are fine for I/O-bound work. Use multiprocessing specifically for CPU-bound parallelism." },
      ],
    },
    {
      id: "pa30",
      question: "What does 'async def' create in Python?",
      hint: "It defines a coroutine function.",
      answerOptions: [
        { text: "A coroutine function — calling it returns a coroutine object that must be awaited to execute", isCorrect: true,  rationale: "async def greet(): ... — calling greet() doesn't run the body. You must await it or schedule it in an event loop." },
        { text: "A function that automatically runs in a separate thread",                                      isCorrect: false, rationale: "async functions run in an event loop, not a thread. They are single-threaded cooperative coroutines." },
        { text: "A function that returns a Future that resolves asynchronously",                               isCorrect: false, rationale: "Coroutines use asyncio.Future internally, but 'async def' defines a coroutine, not explicitly a Future." },
        { text: "A generator function that yields results asynchronously",                                     isCorrect: false, rationale: "Async generators use 'async def' with 'yield'. Plain 'async def' with 'await' creates a coroutine." },
      ],
    },
    {
      id: "pa31",
      question: "What does 'await' do inside an async function?",
      hint: "It suspends the current coroutine and hands control back to the event loop.",
      answerOptions: [
        { text: "Suspends the coroutine until the awaited coroutine/task completes, yielding control to the event loop", isCorrect: true,  rationale: "await is only valid inside async def. It allows the event loop to run other tasks while waiting." },
        { text: "Blocks the entire program until the async function returns",                                            isCorrect: false, rationale: "'await' is cooperative — other coroutines can run. 'blocking' means no other code can run, which await avoids." },
        { text: "Starts a new thread to run the awaited function",                                                      isCorrect: false, rationale: "await doesn't create threads. It yields control within a single-threaded event loop." },
        { text: "Converts a synchronous function into an async one",                                                    isCorrect: false, rationale: "await calls an already-async function. To run sync code in async context, use asyncio.run_in_executor()." },
      ],
    },
    {
      id: "pa32",
      question: "What is asyncio.gather() used for?",
      hint: "It runs multiple coroutines concurrently.",
      answerOptions: [
        { text: "Schedules multiple coroutines to run concurrently and waits for all of them to complete", isCorrect: true,  rationale: "results = await asyncio.gather(coro1(), coro2()) — runs both concurrently, returns results as a list." },
        { text: "Collects all data from a coroutine into a single list",                                   isCorrect: false, rationale: "gather runs multiple coroutines concurrently. It doesn't aggregate streaming data from one coroutine." },
        { text: "Cancels a group of tasks when the first one finishes",                                    isCorrect: false, rationale: "That's asyncio.wait() with return_when=FIRST_COMPLETED. gather waits for ALL tasks." },
        { text: "Converts synchronous functions into async-compatible coroutines",                         isCorrect: false, rationale: "Use asyncio.run_in_executor() for that. gather() runs existing coroutines concurrently." },
      ],
    },
    {
      id: "pa33",
      question: "What is the 'unittest' module used for?",
      hint: "It's Python's built-in testing framework.",
      answerOptions: [
        { text: "Writing and running automated tests using TestCase classes with setUp, tearDown, and assert methods", isCorrect: true,  rationale: "unittest is modeled after JUnit. Test methods must start with 'test_'. Run with python -m unittest." },
        { text: "Checking function signatures and type annotations at runtime",                                        isCorrect: false, rationale: "Type checking at runtime uses isinstance() or libraries like beartype. unittest is for behavioral testing." },
        { text: "Profiling unit functions for performance bottlenecks",                                                isCorrect: false, rationale: "Profiling uses cProfile or line_profiler. unittest is about correctness, not performance." },
        { text: "Running a single function in isolation without imports",                                              isCorrect: false, rationale: "unittest runs tests, not isolated functions. Use mocking (unittest.mock) to isolate dependencies." },
      ],
    },
    {
      id: "pa34",
      question: "What is 'pytest' and how does it differ from unittest?",
      hint: "pytest is a third-party testing framework known for its simplicity.",
      answerOptions: [
        { text: "A third-party framework that uses plain functions, fixtures, and powerful assertion introspection — less boilerplate than unittest", isCorrect: true,  rationale: "pytest doesn't require test classes. def test_add(): assert add(1,2) == 3. Fixtures via @pytest.fixture provide clean dependency injection." },
        { text: "A unittest plugin that adds colorful output only",                                                                                   isCorrect: false, rationale: "pytest is a full independent testing framework, not just a visual plugin." },
        { text: "Only works for testing web applications",                                                                                            isCorrect: false, rationale: "pytest is general-purpose. It tests any Python code — scripts, libraries, web apps, etc." },
        { text: "Slower than unittest because it loads tests dynamically",                                                                            isCorrect: false, rationale: "pytest is generally faster to write and equally fast to run. Its test discovery is flexible." },
      ],
    },
    {
      id: "pa35",
      question: "What is 'mocking' in testing?",
      hint: "You replace a real dependency with a fake one.",
      answerOptions: [
        { text: "Replacing real dependencies (DB, API, file system) with controlled fake objects to test code in isolation", isCorrect: true,  rationale: "from unittest.mock import MagicMock, patch. Prevents tests from hitting real external services." },
        { text: "Writing tests that intentionally fail to prove the system is working",                                      isCorrect: false, rationale: "Intentionally failing tests are for TDD (Red-Green-Refactor). Mocking is about isolating dependencies." },
        { text: "Duplicating a function and testing both versions",                                                          isCorrect: false, rationale: "Mocking replaces a dependency with a fake. It doesn't duplicate the function under test." },
        { text: "Using print statements inside tests to debug failures",                                                     isCorrect: false, rationale: "Print-based debugging is not mocking. Mocking is about controlled substitution of dependencies." },
      ],
    },
    {
      id: "pa36",
      question: "What does 'unittest.mock.patch' do?",
      hint: "It temporarily replaces something with a mock.",
      answerOptions: [
        { text: "Temporarily replaces a target object/function with a Mock for the duration of the test, then restores the original", isCorrect: true,  rationale: "@patch('mymodule.requests.get') replaces requests.get in that module during the test. It auto-restores afterwards." },
        { text: "Applies bug fixes (patches) to the code being tested",                                                              isCorrect: false, rationale: "'patch' here means replacing for testing purposes, not applying code fixes." },
        { text: "Patches test output to hide assertion error details",                                                               isCorrect: false, rationale: "patch is for replacing dependencies. Test output control uses other mechanisms." },
        { text: "Updates the module's version number before running tests",                                                          isCorrect: false, rationale: "Version management is separate. mock.patch is strictly for dependency substitution in tests." },
      ],
    },
    {
      id: "pa37",
      question: "What is a pytest 'fixture'?",
      hint: "It sets up reusable test dependencies.",
      answerOptions: [
        { text: "A function decorated with @pytest.fixture that provides reusable test setup/teardown, injected into tests via parameter names", isCorrect: true,  rationale: "@pytest.fixture def db_conn(): ... — any test function with 'db_conn' as a parameter automatically receives the fixture value." },
        { text: "A hard-coded set of test values imported from a JSON file",                                                                     isCorrect: false, rationale: "Fixtures are Python functions with lifecycle management, not static JSON files." },
        { text: "A test that is skipped until the feature it tests is implemented",                                                              isCorrect: false, rationale: "Skipping tests uses @pytest.mark.skip. Fixtures provide test dependencies." },
        { text: "A configuration file that defines which tests to run",                                                                         isCorrect: false, rationale: "Test selection uses pytest.ini or command-line options. Fixtures provide dependencies to tests." },
      ],
    },
    {
      id: "pa38",
      question: "What is 'Test-Driven Development' (TDD)?",
      hint: "Red → Green → Refactor.",
      answerOptions: [
        { text: "Writing a failing test first, then writing the minimum code to pass it, then refactoring", isCorrect: true,  rationale: "TDD enforces specification before implementation. It catches regressions and improves design." },
        { text: "Writing tests after all features are complete to verify they work",                        isCorrect: false, rationale: "Writing tests after the fact is 'test-last' development. TDD requires tests BEFORE the code." },
        { text: "Using automated tools to generate tests from function signatures",                         isCorrect: false, rationale: "Auto-generated tests exist but that's not TDD. TDD is a deliberate write-test-first discipline." },
        { text: "Ensuring 100% code coverage before deploying to production",                              isCorrect: false, rationale: "Coverage is a metric, not TDD. TDD is about the order of writing code vs tests." },
      ],
    },
    {
      id: "pa39",
      question: "What does 'asyncio.run()' do?",
      hint: "It's the main entry point for running async programs.",
      answerOptions: [
        { text: "Creates a new event loop, runs the given coroutine until completion, then closes the loop", isCorrect: true,  rationale: "asyncio.run(main()) is the recommended way to run an async program from synchronous code (Python 3.7+)." },
        { text: "Runs an async function in a background thread",                                             isCorrect: false, rationale: "asyncio uses a single-threaded event loop, not background threads. For threads use run_in_executor." },
        { text: "Schedules a coroutine without waiting for it to finish",                                    isCorrect: false, rationale: "asyncio.run() blocks until the coroutine completes. asyncio.create_task() schedules without waiting." },
        { text: "Converts a synchronous function to run asynchronously",                                    isCorrect: false, rationale: "asyncio.run_in_executor() runs sync code in async context. asyncio.run() executes an existing coroutine." },
      ],
    },
    {
      id: "pa40",
      question: "What is the purpose of 'asyncio.create_task()'?",
      hint: "It schedules a coroutine to run concurrently without waiting for it.",
      answerOptions: [
        { text: "Wraps a coroutine in a Task and schedules it to run concurrently on the event loop", isCorrect: true,  rationale: "task = asyncio.create_task(coro()) — the coroutine starts running without awaiting it immediately. You can await the task later." },
        { text: "Creates a new event loop thread for the coroutine",                                  isCorrect: false, rationale: "create_task schedules on the existing event loop, not a new thread." },
        { text: "Ensures a coroutine runs synchronously",                                              isCorrect: false, rationale: "Synchronous execution is the default for normal functions. create_task adds async scheduling." },
        { text: "Cancels an existing task and replaces it with a new one",                            isCorrect: false, rationale: "create_task only creates/schedules. Use task.cancel() to cancel an existing task." },
      ],
    },
    {
      id: "pa41",
      question: "What does 'concurrent.futures.ThreadPoolExecutor' provide?",
      hint: "A high-level interface for managing a pool of threads.",
      answerOptions: [
        { text: "A managed pool of threads for submitting I/O-bound tasks and getting Future results", isCorrect: true,  rationale: "with ThreadPoolExecutor(max_workers=4) as ex: future = ex.submit(fn, arg). Cleaner than raw threading." },
        { text: "A way to run async coroutines in a thread pool",                                      isCorrect: false, rationale: "asyncio.run_in_executor() integrates thread pools with async. ThreadPoolExecutor itself is sync." },
        { text: "A tool for distributing tasks across multiple machines",                              isCorrect: false, rationale: "Distributed computing needs tools like Celery or Dask. ThreadPoolExecutor is single-machine." },
        { text: "A CPU-bound parallel executor that bypasses the GIL",                                isCorrect: false, rationale: "Threads don't bypass the GIL. Use ProcessPoolExecutor for CPU-bound parallel tasks." },
      ],
    },
    {
      id: "pa42",
      question: "What is a 'race condition' and how do you prevent it in Python threading?",
      hint: "It's when shared state is modified by multiple threads unpredictably.",
      answerOptions: [
        { text: "When two threads read/write shared data in overlapping windows, causing unpredictable results — prevented with threading.Lock", isCorrect: true,  rationale: "Acquire a lock before accessing shared state: with lock: balance += amount. Prevents interleaving." },
        { text: "When one thread runs faster than another, causing the slower one to skip steps",                                                 isCorrect: false, rationale: "Speed differences don't cause race conditions alone. It's about unprotected shared access." },
        { text: "When two threads try to import the same module simultaneously",                                                                  isCorrect: false, rationale: "Python's import system has its own lock. Race conditions are about shared mutable state." },
        { text: "When an async coroutine completes before its task is awaited",                                                                   isCorrect: false, rationale: "That's an unawaited coroutine issue, not a race condition. Race conditions involve shared mutable state." },
      ],
    },
    {
      id: "pa43",
      question: "What does 'pytest.raises' do?",
      hint: "It lets you test that code raises a specific exception.",
      answerOptions: [
        { text: "A context manager that asserts a specific exception is raised inside the block — the test passes if the exception occurs", isCorrect: true,  rationale: "with pytest.raises(ValueError): int('not a number') — verifies the code raises ValueError as expected." },
        { text: "Silences exceptions so tests continue running after failures",                                                              isCorrect: false, rationale: "pytest.raises asserts an exception was raised. It doesn't suppress or swallow errors." },
        { text: "Re-raises a caught exception with additional context",                                                                      isCorrect: false, rationale: "Exception re-raising uses 'raise' in except blocks. pytest.raises is for asserting expected exceptions." },
        { text: "Marks a test as expected to fail for any exception",                                                                        isCorrect: false, rationale: "Expected failures use @pytest.mark.xfail. pytest.raises checks for a specific exception type." },
      ],
    },
    {
      id: "pa44",
      question: "What is 'coverage.py' used for in Python testing?",
      hint: "It measures which lines of code your tests actually exercise.",
      answerOptions: [
        { text: "Measuring what percentage of source code lines are executed during the test suite", isCorrect: true,  rationale: "Run with: pytest --cov=mypackage. Reports which lines, branches, and functions are untested." },
        { text: "Checking that function docstrings are complete",                                    isCorrect: false, rationale: "Docstring completeness is checked by tools like pydocstyle. coverage.py is about code execution." },
        { text: "Ensuring all tests finish within a time limit",                                    isCorrect: false, rationale: "Test timeouts use pytest-timeout. coverage.py measures code execution, not time." },
        { text: "Generating test cases automatically based on function signatures",                  isCorrect: false, rationale: "Tools like Hypothesis generate test inputs. coverage.py measures what existing tests cover." },
      ],
    },
    {
      id: "pa45",
      question: "What is 'parametrize' in pytest?",
      hint: "It runs the same test with multiple inputs.",
      answerOptions: [
        { text: "@pytest.mark.parametrize runs a single test function multiple times with different argument values", isCorrect: true,  rationale: "@pytest.mark.parametrize('x,y', [(1,2),(3,4)]) generates separate test cases for each input tuple." },
        { text: "Injects fixture parameters into a test function automatically",                                     isCorrect: false, rationale: "Fixture injection uses parameter names. parametrize is for running tests with multiple data sets." },
        { text: "Marks a test to only run on specific operating systems",                                            isCorrect: false, rationale: "OS-specific tests use @pytest.mark.skipif. parametrize runs with multiple input values." },
        { text: "Documents the parameters expected by each test function",                                           isCorrect: false, rationale: "Documentation uses docstrings. parametrize actually drives test execution with multiple inputs." },
      ],
    },
    {
      id: "pa46",
      question: "What is an 'event loop' in asyncio?",
      hint: "It's the scheduler that drives all async tasks.",
      answerOptions: [
        { text: "The central scheduler that runs coroutines, handles I/O callbacks, and drives the entire async program", isCorrect: true,  rationale: "The event loop polls for I/O readiness and resumes waiting coroutines. asyncio.get_event_loop() accesses it." },
        { text: "A loop that listens for user input events like keyboard presses",                                       isCorrect: false, rationale: "GUI event loops handle user input. asyncio's event loop handles I/O and coroutine scheduling." },
        { text: "A circular queue that stores all pending async function calls",                                         isCorrect: false, rationale: "The event loop is a scheduler, not just a queue. It manages callbacks, futures, and coroutines." },
        { text: "A mechanism that converts async code to synchronous code",                                              isCorrect: false, rationale: "The event loop executes async code natively. It doesn't convert to synchronous." },
      ],
    },
    {
      id: "pa47",
      question: "What is the 'queue' module used for in concurrent Python code?",
      hint: "Thread-safe data exchange between producers and consumers.",
      answerOptions: [
        { text: "Provides thread-safe Queue, LifoQueue, and PriorityQueue for safe data exchange between threads", isCorrect: true,  rationale: "queue.Queue uses internal locks so multiple threads can put() and get() safely without data corruption." },
        { text: "Manages the order in which modules are imported",                                                  isCorrect: false, rationale: "Module import order is determined by the import system, not the queue module." },
        { text: "Schedules async coroutines in a priority order",                                                   isCorrect: false, rationale: "Async task scheduling uses asyncio. queue.Queue is for threading-based producer-consumer patterns." },
        { text: "Provides a distributed message queue for microservices",                                           isCorrect: false, rationale: "Distributed messaging needs tools like RabbitMQ or Redis. queue is a single-process in-memory tool." },
      ],
    },
    {
      id: "pa48",
      question: "What does '@pytest.mark.asyncio' do?",
      hint: "It lets pytest handle async test functions.",
      answerOptions: [
        { text: "Marks an async test function so pytest-asyncio runs it inside an event loop automatically", isCorrect: true,  rationale: "Without this marker (or auto-mode config), pytest doesn't know how to run async def test functions." },
        { text: "Makes a synchronous test run asynchronously in parallel",                                   isCorrect: false, rationale: "@pytest.mark.asyncio marks async tests. It doesn't convert sync tests to async." },
        { text: "Disables the event loop for the test to avoid async overhead",                             isCorrect: false, rationale: "The mark enables the event loop for the test, not disables it." },
        { text: "Only available in Python 3.10+ and replaces asyncio.run()",                                isCorrect: false, rationale: "pytest-asyncio works with Python 3.7+. It's a separate plugin, not a replacement for asyncio.run()." },
      ],
    },
    {
      id: "pa49",
      question: "What is a 'semaphore' in concurrent programming?",
      hint: "It limits how many threads/coroutines can access a resource simultaneously.",
      answerOptions: [
        { text: "A synchronization primitive that limits concurrent access to a resource to a fixed number of threads/coroutines", isCorrect: true,  rationale: "threading.Semaphore(5) allows up to 5 concurrent holders. asyncio.Semaphore works similarly for coroutines." },
        { text: "A flag that signals one thread to stop while another runs",                                                       isCorrect: false, rationale: "That describes a simple mutex/lock. A semaphore allows N concurrent holders, not just 1." },
        { text: "A queue that delivers messages between threads",                                                                  isCorrect: false, rationale: "Message passing uses queue.Queue. Semaphores control access count, not message delivery." },
        { text: "An async-only tool with no threading equivalent",                                                                 isCorrect: false, rationale: "Both threading and asyncio have Semaphore implementations." },
      ],
    },
    {
      id: "pa50",
      question: "What is 'property-based testing' and which Python library supports it?",
      hint: "It generates random inputs to find edge cases automatically.",
      answerOptions: [
        { text: "Testing where the framework generates many random inputs to find failures — Hypothesis is the main Python library", isCorrect: true,  rationale: "@given(st.integers()) automatically generates test cases including edge cases like 0, MAX_INT, negatives." },
        { text: "Testing that class properties (__str__, __repr__) are correctly defined",                                         isCorrect: false, rationale: "That's testing dunder methods. Property-based testing generates inputs to find bugs automatically." },
        { text: "Writing one test per class property to verify correct attribute values",                                          isCorrect: false, rationale: "Attribute testing is unit testing. Property-based testing is about input generation strategies." },
        { text: "A pytest feature that runs tests against all installed Python versions",                                          isCorrect: false, rationale: "Multi-version testing uses tox. Property-based testing is about random input generation for edge cases." },
      ],
    },
  ],
};

export default pythonAdvanced;
