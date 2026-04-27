// Python — Pro (40 questions, IDs: pyp1–pyp40)
// Topics: CPython Internals & Performance (pyp1–pyp20) | Advanced Patterns & Tooling (pyp21–pyp40)

const pythonPro = {
  id: "python-pro",
  stack: "Python",
  topic: "Python Pro",
  questions: [

    // ── SECTION 1: CPython Internals & Performance (pyp1–pyp20) ─────────────

    {
      id: "pyp1",
      question: "How does CPython manage memory for objects using reference counting?",
      hint: "Every object tracks how many references point to it.",
      answerOptions: [
        { text: "Each object has a reference count; when it reaches 0 the memory is immediately freed", isCorrect: true,  rationale: "CPython uses Py_INCREF/Py_DECREF internally. Cycles are handled by the cyclic garbage collector." },
        { text: "CPython uses a tracing garbage collector that scans all objects periodically",          isCorrect: false, rationale: "CPython primarily uses reference counting. The cyclic GC supplements it only for reference cycles." },
        { text: "Objects are freed only when the program exits or a scope is closed",                   isCorrect: false, rationale: "Reference counting frees objects immediately when the count hits 0, not just at scope exit." },
        { text: "CPython uses memory arenas and never individually frees objects",                      isCorrect: false, rationale: "CPython has an arena allocator for small objects, but objects are still freed when their refcount reaches 0." },
      ],
    },
    {
      id: "pyp2",
      question: "What causes a reference cycle and how does the cyclic garbage collector handle it?",
      hint: "A → B → A means neither reaches refcount 0 on its own.",
      answerOptions: [
        { text: "When objects reference each other in a cycle, keeping refcounts > 0 indefinitely — the cyclic GC detects and collects these unreachable cycles", isCorrect: true,  rationale: "gc.collect() can be called manually. The GC runs in three generations and handles circular refs that reference counting misses." },
        { text: "Python prevents reference cycles at the language level using static analysis",                                                                    isCorrect: false, rationale: "Python does not prevent cycles. The gc module collects them after the fact." },
        { text: "Reference cycles crash the interpreter with a MemoryError",                                                                                      isCorrect: false, rationale: "Cycles cause memory leaks without the GC, but they don't crash Python." },
        { text: "The cyclic GC runs continuously in a background thread",                                                                                         isCorrect: false, rationale: "The GC runs when allocation thresholds are met, not continuously in a background thread." },
      ],
    },
    {
      id: "pyp3",
      question: "What is CPython's 'small integer cache' (integer interning)?",
      hint: "CPython pre-allocates commonly used integers.",
      answerOptions: [
        { text: "CPython caches integers from -5 to 256 as singletons, so 'is' comparisons for these values may return True even for separately assigned variables", isCorrect: true,  rationale: "a = 257; b = 257; a is b → False (usually). a = 100; b = 100; a is b → True (cached). Use == for value comparison." },
        { text: "All integers are cached permanently once created",                                                                                                  isCorrect: false, rationale: "Only -5 to 256 are cached. Larger integers are new objects each time (in the general case)." },
        { text: "The cache speeds up addition of small integers by precomputing results",                                                                            isCorrect: false, rationale: "The cache is about object identity (memory addresses), not precomputed arithmetic results." },
        { text: "Integer interning is disabled by default and must be enabled with sys.intern()",                                                                    isCorrect: false, rationale: "sys.intern() is for strings, not integers. Integer caching is always on for -5 to 256." },
      ],
    },
    {
      id: "pyp4",
      question: "What is a Python bytecode (.pyc file) and where is it stored?",
      hint: "CPython compiles source to an intermediate representation.",
      answerOptions: [
        { text: "Compiled bytecode that CPython generates from .py files, stored in __pycache__ directories with version tags", isCorrect: true,  rationale: "e.g. __pycache__/module.cpython-311.pyc. Bytecode is not machine code — it runs on the CPython VM." },
        { text: "Machine code compiled ahead-of-time for faster execution",                                                     isCorrect: false, rationale: "CPython uses bytecode interpreted by a VM, not native machine code. PyPy does JIT compilation." },
        { text: "Encrypted source code to protect intellectual property",                                                       isCorrect: false, rationale: ".pyc is bytecode, not encryption. It's easily decompiled." },
        { text: "Stored in /tmp and deleted after each program run",                                                            isCorrect: false, rationale: ".pyc files are stored in __pycache__ next to the source file and persist between runs." },
      ],
    },
    {
      id: "pyp5",
      question: "What is the 'dis' module used for?",
      hint: "It shows you what CPython will actually execute.",
      answerOptions: [
        { text: "Disassembles Python functions into their CPython bytecode instructions for inspection", isCorrect: true,  rationale: "import dis; dis.dis(my_func) prints LOAD_FAST, CALL_FUNCTION etc. Useful for understanding performance." },
        { text: "Displays system information and Python version details",                                isCorrect: false, rationale: "System info comes from 'sys' or 'platform' modules. 'dis' is specifically for bytecode disassembly." },
        { text: "A distribution tool for packaging Python projects",                                    isCorrect: false, rationale: "Packaging uses setuptools, build, or hatchling. 'dis' is for bytecode inspection only." },
        { text: "Disconnects a database connection safely",                                             isCorrect: false, rationale: "Database connections are managed by their own libraries. 'dis' is for bytecode analysis." },
      ],
    },
    {
      id: "pyp6",
      question: "What is the purpose of '__all__' in a Python module?",
      hint: "It controls what 'from module import *' imports.",
      answerOptions: [
        { text: "A list of public names that 'from module import *' should export — limits the module's public API", isCorrect: true,  rationale: "__all__ = ['MyClass', 'helper_fn'] — only these are exported with *-import. Other names are still accessible directly." },
        { text: "A list of all names defined in the module, auto-generated by Python",                               isCorrect: false, rationale: "__all__ is manually defined by the module author. dir(module) lists everything automatically." },
        { text: "The set of private names that should never be imported",                                            isCorrect: false, rationale: "__all__ defines what IS exported, not what is hidden. Names starting with _ are conventionally private." },
        { text: "Required for every module to be importable",                                                        isCorrect: false, rationale: "__all__ is optional. Without it, 'from module import *' imports all names not starting with _." },
      ],
    },
    {
      id: "pyp7",
      question: "What is 'memory_profiler' and when would you use it?",
      hint: "Line-by-line memory usage tracking.",
      answerOptions: [
        { text: "A third-party tool that measures memory consumption line-by-line using @profile decorator, helping find memory leaks", isCorrect: true,  rationale: "mprof run script.py + mprof plot shows memory over time. @profile on a function shows per-line usage." },
        { text: "A built-in CPython module for measuring object sizes",                                                                isCorrect: false, rationale: "sys.getsizeof() measures object sizes. memory_profiler is a third-party profiling tool." },
        { text: "A tool for measuring how much RAM the entire machine has available",                                                  isCorrect: false, rationale: "Machine RAM is queried with psutil. memory_profiler measures your Python program's usage." },
        { text: "A pytest plugin that fails tests when memory usage exceeds a threshold",                                              isCorrect: false, rationale: "memory_profiler provides profiling data; pytest-memray is closer to threshold-based testing." },
      ],
    },
    {
      id: "pyp8",
      question: "What does 'sys.getsizeof()' return and what does it NOT measure?",
      hint: "It measures the object itself but not what it points to.",
      answerOptions: [
        { text: "Returns the size in bytes of the object itself — but NOT the size of objects it references (shallow size only)", isCorrect: true,  rationale: "sys.getsizeof([1,2,3]) returns the list object's size, not the integers inside. Use recursive approaches for deep size." },
        { text: "Returns the total memory used by the object and all referenced objects recursively",                             isCorrect: false, rationale: "getsizeof() is shallow. For deep size, recurse with getsizeof() over all references." },
        { text: "Returns the number of attributes an object has",                                                                isCorrect: false, rationale: "Attribute count comes from len(vars(obj)) or dir(). getsizeof returns bytes." },
        { text: "Returns the size of the .pyc bytecode for the object's class",                                                  isCorrect: false, rationale: "getsizeof() returns runtime object size in bytes, not bytecode size." },
      ],
    },
    {
      id: "pyp9",
      question: "What is 'cProfile' and how do you interpret its output?",
      hint: "It shows where your program spends its time.",
      answerOptions: [
        { text: "A deterministic profiler that records call counts and cumulative time per function — key columns: ncalls, tottime, cumtime", isCorrect: true,  rationale: "python -m cProfile -s cumtime myscript.py. tottime = time in function; cumtime = including callees. Find hotspots." },
        { text: "A tool that measures memory allocation per function call",                                                                   isCorrect: false, rationale: "cProfile measures time, not memory. memory_profiler handles memory." },
        { text: "A code coverage tool that shows which lines were executed",                                                                  isCorrect: false, rationale: "Coverage.py measures code coverage. cProfile measures execution time." },
        { text: "A linter that profiles code quality and style violations",                                                                   isCorrect: false, rationale: "Linting uses flake8, pylint, or ruff. cProfile is purely for performance profiling." },
      ],
    },
    {
      id: "pyp10",
      question: "What is the difference between 'deepcopy' and 'copy' in Python?",
      hint: "One copies only the container, the other copies everything recursively.",
      answerOptions: [
        { text: "copy.copy() creates a shallow copy (references same nested objects); copy.deepcopy() recursively copies all nested objects", isCorrect: true,  rationale: "a = [[1,2]]; b = copy(a); b[0] is a[0] → True (same inner list). deepcopy: b[0] is a[0] → False." },
        { text: "deepcopy is for deep class hierarchies; copy is for flat data structures",                                                  isCorrect: false, rationale: "The distinction is shallow vs recursive copying of all referenced objects, not about class hierarchies." },
        { text: "copy creates a new variable; deepcopy creates a new object",                                                               isCorrect: false, rationale: "Both create new objects. The difference is whether nested references are also cloned." },
        { text: "deepcopy uses more memory but is always preferred",                                                                        isCorrect: false, rationale: "deepcopy is expensive. Use shallow copy when you don't need to isolate nested mutable objects." },
      ],
    },
    {
      id: "pyp11",
      question: "What is 'string interning' in Python and how does it affect performance?",
      hint: "CPython reuses string objects that look like identifiers.",
      answerOptions: [
        { text: "CPython automatically interns string literals that look like identifiers, making 'is' comparisons True and enabling O(1) equality checks", isCorrect: true,  rationale: "a = 'hello'; b = 'hello'; a is b → often True. Explicit interning: sys.intern(s). Speeds up dict key lookups." },
        { text: "String interning encrypts strings to prevent memory inspection",                                                                            isCorrect: false, rationale: "Interning shares object references for identical strings. It has nothing to do with encryption." },
        { text: "All strings are interned in Python, making == always O(1)",                                                                                isCorrect: false, rationale: "Only some strings are interned automatically. Dynamic strings (e.g. concatenated at runtime) usually aren't." },
        { text: "Interning permanently freezes a string and prevents garbage collection",                                                                    isCorrect: false, rationale: "Interned strings are kept alive until the interpreter exits, but 'freezing' is not the concept." },
      ],
    },
    {
      id: "pyp12",
      question: "What is the purpose of '__new__' versus '__init__' in Python?",
      hint: "__new__ creates; __init__ initializes.",
      answerOptions: [
        { text: "__new__ allocates and returns the new object instance; __init__ then initializes its attributes — __new__ runs first", isCorrect: true,  rationale: "Overriding __new__ is needed for immutable types (like str subclasses) where attributes must be set before __init__." },
        { text: "__init__ creates the object; __new__ is called when an object is deleted",                                            isCorrect: false, rationale: "Object deletion triggers __del__, not __new__. __new__ is called before __init__ at object creation." },
        { text: "They are identical; __new__ is just an older name for __init__",                                                      isCorrect: false, rationale: "They serve distinct purposes. __new__ handles allocation; __init__ handles initialization." },
        { text: "__new__ is only needed when subclassing C extension types",                                                           isCorrect: false, rationale: "While common for C extensions, __new__ is useful for any case where you need to control object creation (e.g., singletons, immutable types)." },
      ],
    },
    {
      id: "pyp13",
      question: "What is 'PEP 8' and why does it matter?",
      hint: "It's the official Python style guide.",
      answerOptions: [
        { text: "The official Python style guide — specifies conventions for naming, spacing, line length, and imports for readable, consistent code", isCorrect: true,  rationale: "PEP 8: 4-space indents, 79-char lines, snake_case functions, CamelCase classes. Enforced by flake8/ruff." },
        { text: "A security specification for Python packages on PyPI",                                                                              isCorrect: false, rationale: "Package security is addressed by other PEPs. PEP 8 is purely a style guide." },
        { text: "A compatibility layer allowing Python 2 code to run on Python 3",                                                                   isCorrect: false, rationale: "Python 2→3 compatibility is addressed by the 'six' or 'future' libraries. PEP 8 is about style." },
        { text: "A type annotation standard that makes Python statically typed",                                                                     isCorrect: false, rationale: "Type annotations are in PEP 484. PEP 8 is about formatting and naming conventions." },
      ],
    },
    {
      id: "pyp14",
      question: "What is 'Cython' and how does it speed up Python code?",
      hint: "It compiles Python-like code to C extensions.",
      answerOptions: [
        { text: "A superset of Python that compiles to C, enabling C-speed loops and optional static typing for high-performance extensions", isCorrect: true,  rationale: "Cython .pyx files compile to .so/.pyd C extensions. Adding cdef types eliminates Python overhead in hot loops." },
        { text: "A Python interpreter written in C that automatically JIT-compiles code",                                                    isCorrect: false, rationale: "PyPy is the JIT interpreter. Cython requires explicit compilation of .pyx files." },
        { text: "A C library that Python can import to access hardware accelerators",                                                        isCorrect: false, rationale: "Hardware acceleration uses cupy or ctypes. Cython is a compilation toolchain." },
        { text: "A Python package manager focused on scientific computing packages",                                                         isCorrect: false, rationale: "conda is the scientific package manager. Cython is a compilation tool." },
      ],
    },
    {
      id: "pyp15",
      question: "What is the purpose of 'weakref' in Python?",
      hint: "It references an object without incrementing its reference count.",
      answerOptions: [
        { text: "Creates a reference to an object that doesn't prevent garbage collection — the object can be collected even if a weakref exists", isCorrect: true,  rationale: "Useful for caches and callbacks where you don't want to keep objects alive artificially." },
        { text: "Creates a reference to a parent object in a parent-child relationship",                                                           isCorrect: false, rationale: "Weakrefs are specifically about not affecting refcounts/GC. Parent references are regular references." },
        { text: "A deprecated form of variable reference from Python 2",                                                                          isCorrect: false, rationale: "weakref is actively used in Python 3 for cache implementations and observer patterns." },
        { text: "A reference that becomes None after the variable is reassigned",                                                                  isCorrect: false, rationale: "Weakrefs become invalid when the OBJECT is garbage collected, not when a variable is reassigned." },
      ],
    },
    {
      id: "pyp16",
      question: "What is 'NumPy vectorization' and why is it faster than Python loops?",
      hint: "Operations on entire arrays execute in compiled C code.",
      answerOptions: [
        { text: "Applying operations to entire NumPy arrays at once in compiled C/Fortran, avoiding Python's per-element interpreter overhead", isCorrect: true,  rationale: "a + b on NumPy arrays runs a C loop at C speed. Python for-loops have per-iteration Python overhead." },
        { text: "Using multiple CPU cores to run array operations in parallel",                                                                 isCorrect: false, rationale: "Basic NumPy ops are single-threaded. Some routines use BLAS/LAPACK which may use multiple cores, but vectorization is about avoiding Python loops." },
        { text: "Compiling Python array code to GPU shaders",                                                                                  isCorrect: false, rationale: "GPU computing uses cupy or numba with CUDA. NumPy vectorization runs on CPU in C." },
        { text: "Pre-sorting array values to enable O(1) element access",                                                                      isCorrect: false, rationale: "NumPy arrays are not pre-sorted. Vectorization is about removing Python interpreter overhead." },
      ],
    },
    {
      id: "pyp17",
      question: "What is the 'struct' module used for?",
      hint: "It packs Python values into C-style binary data.",
      answerOptions: [
        { text: "Packing and unpacking Python values into C structs as bytes — essential for binary protocols and file formats", isCorrect: true,  rationale: "struct.pack('>I', 1024) produces 4 bytes. Useful for network protocols, binary files, and interop with C." },
        { text: "Defining structured data classes with validated fields",                                                        isCorrect: false, rationale: "Structured classes use @dataclass or attrs. 'struct' is specifically for binary byte-level packing." },
        { text: "Creating immutable named records similar to namedtuple",                                                        isCorrect: false, rationale: "Namedtuples are from collections. struct is for binary data serialization." },
        { text: "Analyzing the structure of Python ASTs",                                                                        isCorrect: false, rationale: "AST analysis uses the 'ast' module. struct is for binary data." },
      ],
    },
    {
      id: "pyp18",
      question: "What is a Python metaclass?",
      hint: "It's the class of a class.",
      answerOptions: [
        { text: "A class that defines how other classes are created — controls class construction, attribute lookup, and instantiation", isCorrect: true,  rationale: "class Meta(type): ... class MyClass(metaclass=Meta): ... — Meta controls how MyClass itself is built." },
        { text: "A base class from which all other classes inherit",                                                                   isCorrect: false, rationale: "All classes inherit from 'object'. A metaclass is the type of a class, not its base." },
        { text: "An abstract class that cannot be instantiated",                                                                       isCorrect: false, rationale: "Abstract classes use ABC. Metaclasses control class creation, not just prevent instantiation." },
        { text: "A pattern for creating classes dynamically with type()",                                                              isCorrect: false, rationale: "type() can create classes dynamically, but a metaclass is a broader concept controlling class behavior." },
      ],
    },
    {
      id: "pyp19",
      question: "What is 'memoization' and how does @functools.lru_cache implement it?",
      hint: "Store results so identical calls skip re-computation.",
      answerOptions: [
        { text: "Caching function return values keyed by arguments — lru_cache stores up to maxsize results and evicts least recently used when full", isCorrect: true,  rationale: "@lru_cache(maxsize=None) is @cache (Python 3.9+) — unlimited. Fibonacci goes from O(2^n) to O(n) with memoization." },
        { text: "Storing function bytecode in memory to skip re-compilation on each call",                                                           isCorrect: false, rationale: "CPython caches bytecode in .pyc files. Memoization caches return VALUES, not bytecode." },
        { text: "Saving function arguments to disk so they persist between program runs",                                                            isCorrect: false, rationale: "lru_cache is in-memory only. For persistent caching use shelve, joblib.Memory, or diskcache." },
        { text: "A profiling technique that records how many times each function is called",                                                         isCorrect: false, rationale: "Call counting is profiling (cProfile). Memoization stores results to avoid redundant work." },
      ],
    },
    {
      id: "pyp20",
      question: "What is 'ctypes' used for in Python?",
      hint: "It calls C code from Python without writing C extensions.",
      answerOptions: [
        { text: "Calling C functions and accessing C data structures directly from Python by loading shared libraries (.so/.dll)", isCorrect: true,  rationale: "import ctypes; lib = ctypes.CDLL('libc.so.6'); lib.printf — no C compilation needed, but type safety is manual." },
        { text: "Defining type annotations for C-style variables in Python",                                                       isCorrect: false, rationale: "Type annotations use Python's 'typing' module. ctypes provides foreign function interface (FFI)." },
        { text: "Converting Python classes to C++ classes for use in C++ projects",                                                isCorrect: false, rationale: "C++/Python interop uses pybind11 or SWIG. ctypes is for calling plain C shared libraries." },
        { text: "A faster alternative to ctypes for loading Python modules",                                                       isCorrect: false, rationale: "ctypes loads C libraries. importlib handles Python module loading." },
      ],
    },

    // ── SECTION 2: Advanced Patterns & Tooling (pyp21–pyp40) ─────────────────

    {
      id: "pyp21",
      question: "What is the 'typing' module and what is 'TypeVar' used for?",
      hint: "TypeVar enables generic types.",
      answerOptions: [
        { text: "TypeVar defines a placeholder type that can be constrained — used to write functions that preserve type relationships generically", isCorrect: true,  rationale: "T = TypeVar('T'); def first(items: list[T]) -> T: — tells the type checker the return type matches the element type." },
        { text: "TypeVar dynamically checks the type of a variable at runtime",                                                                    isCorrect: false, rationale: "Python's type hints are not enforced at runtime by default. TypeVar is for static type checking only." },
        { text: "TypeVar creates a new type alias with a shorter name",                                                                            isCorrect: false, rationale: "Type aliases use = (e.g. Vector = list[float]). TypeVar creates a type parameter for generics." },
        { text: "TypeVar restricts a variable to only integer values",                                                                             isCorrect: false, rationale: "TypeVar with bound=int would constrain to int subtypes, but it's for generic type relationships, not runtime enforcement." },
      ],
    },
    {
      id: "pyp22",
      question: "What is 'Protocol' in Python's typing system?",
      hint: "It enables structural subtyping — duck typing with type checking.",
      answerOptions: [
        { text: "Defines a structural interface — any class implementing the required methods satisfies the Protocol without explicit inheritance", isCorrect: true,  rationale: "from typing import Protocol; class Drawable(Protocol): def draw(self) -> None: ... — any class with .draw() qualifies." },
        { text: "A network protocol definition used by the socket module",                                                                         isCorrect: false, rationale: "Network protocols use the socket/asyncio modules. typing.Protocol is for structural typing." },
        { text: "An abstract base class that requires explicit registration",                                                                      isCorrect: false, rationale: "ABCs require explicit inheritance or register(). Protocols use structural subtyping — no registration needed." },
        { text: "A way to define the return type of a generator function",                                                                         isCorrect: false, rationale: "Generator return types use Generator[YieldType, SendType, ReturnType]. Protocol is for structural interfaces." },
      ],
    },
    {
      id: "pyp23",
      question: "What is 'mypy' and what problem does it solve?",
      hint: "It's a static type checker for Python.",
      answerOptions: [
        { text: "A static type checker that analyses type annotations without running the code, catching type errors before runtime", isCorrect: true,  rationale: "mypy script.py reports type mismatches, missing annotations, and unsafe operations without executing the program." },
        { text: "A test runner that checks whether functions return the correct types at runtime",                                   isCorrect: false, rationale: "Runtime type checking uses isinstance() or libraries like beartype. mypy is static — no execution." },
        { text: "A Python interpreter that enforces type annotations and raises TypeErrors on violations",                           isCorrect: false, rationale: "CPython doesn't enforce annotations at runtime. mypy is a separate static analysis tool." },
        { text: "A package manager that resolves type stub dependencies",                                                           isCorrect: false, rationale: "pip installs type stubs (e.g. types-requests). mypy is the type checker itself." },
      ],
    },
    {
      id: "pyp24",
      question: "What is 'pydantic' and what makes it different from @dataclass?",
      hint: "Pydantic validates data at runtime.",
      answerOptions: [
        { text: "A data validation library that enforces type annotations at runtime and parses/coerces input data — unlike @dataclass which does no runtime validation", isCorrect: true,  rationale: "Pydantic BaseModel raises ValidationError for invalid data. Great for API request/response models and configuration." },
        { text: "A database ORM that maps Python classes to database tables",                                                                                           isCorrect: false, rationale: "ORMs include SQLAlchemy and Django ORM. Pydantic is a data validation and serialization library." },
        { text: "A replacement for the 'typing' module with better performance",                                                                                       isCorrect: false, rationale: "Pydantic uses the typing module. It's a validation library, not a replacement for type hints." },
        { text: "A static analysis tool similar to mypy but with Rust performance",                                                                                    isCorrect: false, rationale: "pyright is the Rust-powered type checker. Pydantic v2 is implemented in Rust for speed, but it's still a runtime validator." },
      ],
    },
    {
      id: "pyp25",
      question: "What does 'ruff' do and why is it gaining adoption?",
      hint: "An extremely fast Python linter written in Rust.",
      answerOptions: [
        { text: "A Rust-based Python linter and formatter that replaces flake8, isort, and black — 10-100x faster than Python-based equivalents", isCorrect: true,  rationale: "ruff check . runs in milliseconds on large codebases. Integrates many flake8 plugins natively." },
        { text: "A new Python runtime that executes code faster than CPython",                                                                      isCorrect: false, rationale: "Alternative runtimes include PyPy and GraalPy. ruff is a linter/formatter, not a runtime." },
        { text: "A fuzzing framework for finding security vulnerabilities in Python packages",                                                       isCorrect: false, rationale: "Fuzzing uses atheris or hypothesis. ruff is a linter/formatter tool." },
        { text: "A dependency manager that replaces pip with lock-file support",                                                                     isCorrect: false, rationale: "Dependency management with lock files uses poetry or uv (also Rust-based). ruff is for linting." },
      ],
    },
    {
      id: "pyp26",
      question: "What is the 'Singleton' pattern and how do you implement it in Python?",
      hint: "Only one instance of the class should ever exist.",
      answerOptions: [
        { text: "A creational pattern ensuring only one instance is created — implemented via __new__ returning the cached instance or a module-level object", isCorrect: true,  rationale: "class Singleton: _inst = None; def __new__(cls): if not cls._inst: cls._inst = super().__new__(cls); return cls._inst" },
        { text: "A class with exactly one method",                                                                                                          isCorrect: false, rationale: "Single-method classes are not singletons. Singleton refers to having one INSTANCE." },
        { text: "A class that can only be inherited once",                                                                                                  isCorrect: false, rationale: "Inheritance depth has nothing to do with the Singleton pattern." },
        { text: "Python modules are natural singletons since they're imported once and cached",                                                             isCorrect: false, rationale: "Modules ARE natural singletons (sys.modules caches them), but the question asks about implementing the explicit pattern." },
      ],
    },
    {
      id: "pyp27",
      question: "What is the 'Observer' pattern and how is it typically implemented in Python?",
      hint: "Publishers notify subscribers when something changes.",
      answerOptions: [
        { text: "An event pattern where subjects maintain a list of observers and call their update() method when state changes", isCorrect: true,  rationale: "class Subject: def attach(self, obs): ... def notify(self): for o in self._observers: o.update(self)" },
        { text: "A pattern where one function monitors another for exceptions",                                                  isCorrect: false, rationale: "Exception monitoring is done via try/except or decorators. Observer is about event subscriptions." },
        { text: "A threading pattern where one thread observes another thread's state",                                          isCorrect: false, rationale: "Thread monitoring uses threading.Event or queue. Observer is a design pattern about loose coupling." },
        { text: "A pattern using Python's 'watch' module to monitor file changes",                                               isCorrect: false, rationale: "File watching uses watchdog or inotify. The Observer design pattern is about object notifications." },
      ],
    },
    {
      id: "pyp28",
      question: "What is a 'context variable' (contextvars.ContextVar) used for?",
      hint: "It's like thread-local storage but for async tasks.",
      answerOptions: [
        { text: "Stores per-task context (like request IDs or locale) that is isolated between concurrent async tasks and threads", isCorrect: true,  rationale: "from contextvars import ContextVar; var = ContextVar('request_id'). Each asyncio task has its own copy." },
        { text: "A variable that persists its value between function calls in the same module",                                   isCorrect: false, rationale: "That's a global variable. ContextVar provides per-task isolation in async code." },
        { text: "A thread-safe variable that uses locking for concurrent access",                                                 isCorrect: false, rationale: "ContextVar provides isolation (each task has its own copy), not shared access with locking." },
        { text: "A runtime configuration variable set via environment variables",                                                 isCorrect: false, rationale: "Environment variables are accessed via os.environ. ContextVar is for async/thread context isolation." },
      ],
    },
    {
      id: "pyp29",
      question: "What is 'dependency injection' and how is it applied in Python?",
      hint: "Pass dependencies in, don't construct them inside.",
      answerOptions: [
        { text: "Passing dependencies (DB connections, services) into a class/function from outside rather than constructing them internally — improves testability", isCorrect: true,  rationale: "class Service(db: Database): ... — the db is passed in, so tests can inject a mock. Frameworks like FastAPI have built-in DI." },
        { text: "Importing modules conditionally based on the current environment",                                                                                  isCorrect: false, rationale: "Conditional imports (try/except ImportError) are environment detection, not dependency injection." },
        { text: "Auto-installing missing packages at runtime when first imported",                                                                                   isCorrect: false, rationale: "Runtime auto-install is an anti-pattern. DI is about passing pre-built dependencies." },
        { text: "Using __init__.py to inject code into a package automatically",                                                                                     isCorrect: false, rationale: "__init__.py is for package initialization. DI is an architectural pattern for decoupling." },
      ],
    },
    {
      id: "pyp30",
      question: "What is 'pyproject.toml' and what role does it play in modern Python packaging?",
      hint: "It's the modern single-file project configuration standard.",
      answerOptions: [
        { text: "A TOML file (PEP 517/518) that replaces setup.py/setup.cfg — defines build system, dependencies, tool config (mypy, ruff, pytest) in one place", isCorrect: true,  rationale: "[project] name, version, dependencies; [build-system] requires = ['setuptools']; [tool.ruff] config." },
        { text: "A configuration file only used by Poetry — not a standard",                                                                                        isCorrect: false, rationale: "pyproject.toml is the PEP-standardised project config. Poetry uses it, but so do setuptools, hatch, and others." },
        { text: "A file that replaces requirements.txt for listing dependencies",                                                                                    isCorrect: false, rationale: "pyproject.toml can list dependencies but requirements.txt still has a place for pinned deployment deps." },
        { text: "A JSON-based config file used by pip to resolve packages",                                                                                          isCorrect: false, rationale: "pyproject.toml uses TOML format, not JSON. pip reads it to determine how to build the package." },
      ],
    },
    {
      id: "pyp31",
      question: "What is 'tox' used for in Python projects?",
      hint: "It automates testing across multiple Python versions.",
      answerOptions: [
        { text: "A test automation tool that creates isolated virtualenvs and runs your test suite against multiple Python versions and configurations", isCorrect: true,  rationale: "tox.ini defines envlist = py39,py310,py311. tox creates each env, installs deps, runs pytest. Essential for library CI." },
        { text: "A toxicology analysis tool for detecting harmful code patterns",                                                                        isCorrect: false, rationale: "Security scanning uses bandit or semgrep. tox is for multi-version test automation." },
        { text: "A Python package for measuring code toxicity (technical debt)",                                                                         isCorrect: false, rationale: "Technical debt measurement uses tools like SonarQube. tox runs tests in isolated environments." },
        { text: "An alternative to pip that resolves dependencies more accurately",                                                                      isCorrect: false, rationale: "pip-tools or poetry handle dependency resolution. tox is specifically for test environment management." },
      ],
    },
    {
      id: "pyp32",
      question: "What is 'pre-commit' and how does it improve code quality?",
      hint: "It runs hooks automatically before each git commit.",
      answerOptions: [
        { text: "A framework for managing git pre-commit hooks — runs linters, formatters, and type checkers automatically before code is committed", isCorrect: true,  rationale: ".pre-commit-config.yaml defines hooks (ruff, mypy, trailing-whitespace). pre-commit install sets them up." },
        { text: "A CI/CD tool that runs tests before merging pull requests",                                                                          isCorrect: false, rationale: "CI pipelines (GitHub Actions, Jenkins) run on merge. pre-commit runs on your local machine before each commit." },
        { text: "A code review bot that checks for common Python antipatterns",                                                                       isCorrect: false, rationale: "Code review bots include CodeClimate or DeepSource. pre-commit is a local git hook framework." },
        { text: "A tool for scheduling Python scripts to run before commits are pushed",                                                              isCorrect: false, rationale: "pre-commit hooks run before commits are created locally, not before they're pushed to remote." },
      ],
    },
    {
      id: "pyp33",
      question: "What is 'uv' and why is it significant in the Python ecosystem?",
      hint: "A Rust-based Python toolchain manager.",
      answerOptions: [
        { text: "An extremely fast Rust-based Python package manager and project tool from Astral — replaces pip, virtualenv, and pyenv in one tool", isCorrect: true,  rationale: "uv pip install, uv venv, uv run, uv python — 10-100x faster than pip. Gaining rapid adoption in 2024-2025." },
        { text: "A UV (ultraviolet) light simulation library for scientific computing",                                                                isCorrect: false, rationale: "UV the Python tool is from Astral and handles package management, not UV light simulation." },
        { text: "A vector library that replaces NumPy for 2D/3D graphics",                                                                           isCorrect: false, rationale: "Graphics vectors use libraries like PyGLM. uv is a package/project manager." },
        { text: "An updated version of venv with better Windows support",                                                                            isCorrect: false, rationale: "uv is much more than a venv improvement — it replaces the entire Python toolchain." },
      ],
    },
    {
      id: "pyp34",
      question: "What is the 'Command' design pattern and when is it useful in Python?",
      hint: "Encapsulate a request as an object.",
      answerOptions: [
        { text: "Encapsulating a request/action as an object, enabling undo/redo, queuing, and decoupling of caller from executor", isCorrect: true,  rationale: "class Command: def execute(self): ... class UndoCommand(Command): def undo(self): ... Useful for editors, job queues." },
        { text: "A pattern for running shell commands from Python",                                                                isCorrect: false, rationale: "Shell commands use subprocess. The Command pattern is an OOP design concept for encapsulating actions." },
        { text: "A way to define CLI commands using argparse",                                                                    isCorrect: false, rationale: "CLI tools use argparse or click. The Command pattern is an architectural design pattern." },
        { text: "Restricting a class to have only one public method",                                                             isCorrect: false, rationale: "Single-method design relates to SRP. Command pattern is specifically about encapsulating actions as objects." },
      ],
    },
    {
      id: "pyp35",
      question: "What is 'LBYL' vs 'EAFP' in Python and which is preferred?",
      hint: "Look Before You Leap vs Easier to Ask Forgiveness than Permission.",
      answerOptions: [
        { text: "LBYL checks conditions before acting (if key in dict); EAFP tries first and handles exceptions — Python culture favors EAFP", isCorrect: true,  rationale: "EAFP: try: value = d[key] except KeyError: ... — idiomatic Python. LBYL: if key in d: value = d[key] — more common in C-style languages." },
        { text: "EAFP uses if/else; LBYL uses try/except — they are otherwise identical",                                                   isCorrect: false, rationale: "It's the opposite. EAFP uses try/except. LBYL uses if/else pre-checks." },
        { text: "LBYL is faster because it avoids exception overhead",                                                                     isCorrect: false, rationale: "In Python, EAFP can be faster when the happy path is common, as exceptions are only costly when raised." },
        { text: "LBYL and EAFP are concepts from functional programming, not Python",                                                      isCorrect: false, rationale: "These are Python-community terms. EAFP is considered more Pythonic." },
      ],
    },
    {
      id: "pyp36",
      question: "What is 'structural pattern matching' (match/case) introduced in Python 3.10?",
      hint: "It's more powerful than a switch statement.",
      answerOptions: [
        { text: "A switch-like syntax that matches values, types, sequences, and object structures with destructuring and guard clauses", isCorrect: true,  rationale: "match command: case 'quit': ... case Point(x=0, y=y): ... — matches structures, not just equality." },
        { text: "A regex-based string pattern matching syntax",                                                                        isCorrect: false, rationale: "Regex uses the 're' module. match/case is structural — it matches data shapes, not string patterns." },
        { text: "A type system feature that checks structural type compatibility",                                                      isCorrect: false, rationale: "Structural typing uses Protocol. match/case is a control flow statement." },
        { text: "A deprecated feature removed in Python 3.12",                                                                        isCorrect: false, rationale: "match/case was added in Python 3.10 and is an active, supported feature." },
      ],
    },
    {
      id: "pyp37",
      question: "What is 'hypothesis' library's @given decorator used for?",
      hint: "It generates test inputs automatically.",
      answerOptions: [
        { text: "@given(st.integers()) generates many random integer inputs for the test, including edge cases Python hypothesis considers interesting", isCorrect: true,  rationale: "Hypothesis uses strategies (st.text(), st.lists()) to generate inputs and shrinks failures to minimal examples." },
        { text: "Marks a test as hypothetically passing until the feature is implemented",                                                             isCorrect: false, rationale: "Pending tests use @pytest.mark.xfail. @given is for property-based input generation." },
        { text: "Provides mock data from a real-world dataset for realistic testing",                                                                  isCorrect: false, rationale: "Realistic test data uses Faker. Hypothesis generates structured random data to find edge cases." },
        { text: "Injects a given fixture value from the test configuration",                                                                          isCorrect: false, rationale: "Fixtures use @pytest.fixture. Hypothesis @given specifies strategies for generating test inputs." },
      ],
    },
    {
      id: "pyp38",
      question: "What is 'importlib' used for in Python?",
      hint: "Python's own import system, exposed as a library.",
      answerOptions: [
        { text: "Programmatically importing modules, reloading them, and manipulating the import system — including custom importers and loaders", isCorrect: true,  rationale: "importlib.import_module('mymodule') imports by string name. importlib.reload() refreshes a module. Used in frameworks and plugins." },
        { text: "A tool for auditing which libraries a project imports",                                                                           isCorrect: false, rationale: "Import auditing uses tools like pipdeptree or import-linter. importlib provides import machinery." },
        { text: "Managing virtual environments and package installations",                                                                         isCorrect: false, rationale: "Virtual environments use venv/virtualenv. importlib is about the import mechanism itself." },
        { text: "Checking whether a package is installed before importing it",                                                                     isCorrect: false, rationale: "Existence checking uses importlib.util.find_spec(). That's one use, but importlib is much broader." },
      ],
    },
    {
      id: "pyp39",
      question: "What is 'ast' module used for in Python?",
      hint: "It parses Python source code into a tree structure.",
      answerOptions: [
        { text: "Parsing Python source into an Abstract Syntax Tree for code analysis, transformation, and generation", isCorrect: true,  rationale: "ast.parse('x = 1 + 2') → Module node. Used by linters (ruff, pylint), code generators, and static analysis tools." },
        { text: "A module for managing Python abstract base classes",                                                   isCorrect: false, rationale: "ABCs use the 'abc' module. 'ast' parses Python source code into tree structures." },
        { text: "A tool for visualizing call graphs as tree diagrams",                                                  isCorrect: false, rationale: "Call graph visualization uses pycallgraph or gprof2dot. ast is for syntax tree analysis." },
        { text: "An async streaming tool for reading large text files",                                                 isCorrect: false, rationale: "Async file I/O uses aiofiles. ast stands for Abstract Syntax Trees." },
      ],
    },
    {
      id: "pyp40",
      question: "What is 'GIL-free Python' and what does PEP 703 propose?",
      hint: "The future of Python concurrency.",
      answerOptions: [
        { text: "PEP 703 proposes making the GIL optional in CPython, allowing true multi-threaded parallelism — experimental in Python 3.13 as --disable-gil", isCorrect: true,  rationale: "python3.13t (free-threaded build) allows disabling the GIL. NumPy and other C extensions need updates to be thread-safe." },
        { text: "A proposal to remove the Global Import Lock, speeding up multi-threaded module loading",                                                         isCorrect: false, rationale: "The Global Import Lock is separate from the GIL. PEP 703 specifically targets the GIL." },
        { text: "A proposal to move CPython's garbage collector to a background thread",                                                                          isCorrect: false, rationale: "GC improvements are separate PEPs. PEP 703 is about removing the GIL constraint on threads." },
        { text: "GIL-free Python refers to PyPy, which already has no GIL",                                                                                      isCorrect: false, rationale: "PyPy has its own GIL. PEP 703 is specifically about CPython becoming optionally GIL-free." },
      ],
    },
  ],
};

export default pythonPro;
