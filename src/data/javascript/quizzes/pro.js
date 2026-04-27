// JavaScript — Pro (40 questions, IDs: jsp1–jsp40)
// Topics: V8 Internals & Performance (jsp1–jsp20) | Advanced Patterns & Tooling (jsp21–jsp40)

const jsPro = {
  id: "js-pro",
  stack: "JavaScript",
  topic: "JavaScript Pro",
  questions: [

    // ── SECTION 1: V8 Internals & Performance (jsp1–jsp20) ───────────────────

    {
      id: "jsp1",
      question: "How does V8's hidden class (shape) system optimize property access?",
      hint: "Consistent object shapes enable C++-speed property lookups.",
      answerOptions: [
        { text: "V8 assigns a hidden class (shape) to objects with the same property structure — consistent shapes enable inline caching for near-C-speed access", isCorrect: true,  rationale: "Add properties in the same order in constructors. Avoid adding properties after construction. Mixing shapes degrades to hash lookups." },
        { text: "V8 stores all properties in a sorted array for O(log n) access",                                                                                isCorrect: false, rationale: "V8 uses hidden classes and inline caches for O(1) property access, not sorted arrays." },
        { text: "Hidden classes only apply to arrays, not plain objects",                                                                                        isCorrect: false, rationale: "Hidden classes (shapes) apply to all JavaScript objects, not just arrays." },
        { text: "Setting properties dynamically after construction is faster because V8 optimizes late bindings", isCorrect: false, rationale: "Dynamic post-construction property addition breaks the hidden class, causing deoptimization." },
      ],
    },
    {
      id: "jsp2",
      question: "What is inline caching (IC) in V8 and how does it speed up code?",
      hint: "Remember where a property was last found.",
      answerOptions: [
        { text: "V8 caches the result of property lookups at call sites — if the same hidden class is seen again, the cached offset is used directly", isCorrect: true,  rationale: "Monomorphic IC (one shape): fastest. Polymorphic (2-4 shapes): fast. Megamorphic (5+ shapes): slowest — falls back to hash lookup." },
        { text: "Caching the return values of pure functions to avoid re-execution",                                                                   isCorrect: false, rationale: "That's memoization. Inline caching is about object property lookup optimization at specific call sites." },
        { text: "Storing the bytecode for hot functions in L1 CPU cache",                                                                              isCorrect: false, rationale: "CPU caches store any hot data. IC is a software-level optimization in the JS engine itself." },
        { text: "Pre-compiling all JavaScript to machine code before execution",                                                                       isCorrect: false, rationale: "V8 JIT-compiles hot code. IC is a property lookup optimization within the JIT pipeline." },
      ],
    },
    {
      id: "jsp3",
      question: "What is V8's JIT compilation pipeline (Ignition + Turbofan)?",
      hint: "Bytecode interpreter plus optimizing compiler.",
      answerOptions: [
        { text: "Ignition is V8's bytecode interpreter (fast startup); Turbofan is the optimizing JIT compiler applied to hot code paths for near-native speed", isCorrect: true,  rationale: "Code starts in Ignition. Hot functions are promoted to Turbofan. Deoptimization sends code back to Ignition if assumptions break." },
        { text: "Ignition compiles JS to C++; Turbofan compiles C++ to machine code",                                                                          isCorrect: false, rationale: "Ignition produces bytecode from JS AST. Turbofan compiles bytecode to optimized machine code." },
        { text: "Turbofan runs at parse time; Ignition runs at runtime",                                                                                       isCorrect: false, rationale: "Both run at runtime. Ignition handles interpretation; Turbofan is applied to hot code paths." },
        { text: "They are alternative compilers — Turbofan replaces Ignition for large files",                                                                 isCorrect: false, rationale: "They work in tandem. Ignition runs first for all code; Turbofan kicks in for frequently-executed functions." },
      ],
    },
    {
      id: "jsp4",
      question: "What causes V8 deoptimization and how can you avoid it?",
      hint: "When assumptions made during JIT compilation become invalid.",
      answerOptions: [
        { text: "Deoptimization occurs when runtime types don't match Turbofan's assumptions — avoid by keeping consistent types, avoiding polymorphism, and not modifying object shapes", isCorrect: true,  rationale: "function add(a,b){return a+b;} — call with numbers always, not sometimes numbers sometimes strings. Avoid delete on objects." },
        { text: "Deoptimization only happens when using try/catch blocks",                                                                                                               isCorrect: false, rationale: "try/catch previously inhibited optimization in older V8 but modern V8 handles it. Type inconsistency is the main cause." },
        { text: "Deoptimization is triggered by accessing more than 10 object properties",                                                                                              isCorrect: false, rationale: "Property count doesn't trigger deoptimization. Type inconsistency and shape changes are the main triggers." },
        { text: "Deoptimization permanently prevents the function from being re-optimized",                                                                                             isCorrect: false, rationale: "V8 can re-optimize after deoptimization if the function becomes 'hot' again with consistent types." },
      ],
    },
    {
      id: "jsp5",
      question: "How does JavaScript garbage collection work, and what causes memory leaks?",
      hint: "Reachable objects are not collected.",
      answerOptions: [
        { text: "GC traces objects reachable from roots (globals, call stack) — leaks occur when objects are unintentionally retained by closures, global vars, detached DOM nodes, or forgotten listeners", isCorrect: true,  rationale: "addEventListerner without removeEventListener keeps DOM nodes alive. Closures in setInterval capturing large arrays leak memory." },
        { text: "JavaScript uses reference counting — leaks occur from circular references",                                                                                              isCorrect: false, rationale: "Modern JS engines use tracing GC, not reference counting. Reference cycles alone don't leak (GC handles them)." },
        { text: "GC runs on a fixed schedule every 10 seconds",                                                                                                                          isCorrect: false, rationale: "GC runs based on allocation pressure and generation thresholds, not a fixed schedule." },
        { text: "Variables declared with let are garbage collected immediately after their block ends",                                                                                  isCorrect: false, rationale: "Variables become eligible for GC when no references remain. Block scope ends the variable's binding, not immediate collection." },
      ],
    },
    {
      id: "jsp6",
      question: "What is the difference between ArrayBuffer and TypedArray?",
      hint: "Raw bytes vs. a typed view over bytes.",
      answerOptions: [
        { text: "ArrayBuffer is a fixed-size raw byte buffer — TypedArrays (Int32Array, Float64Array) are typed views over the same memory for structured access", isCorrect: true,  rationale: "const buf = new ArrayBuffer(16); const view = new Int32Array(buf); — 4 integers sharing 16 bytes. Zero-copy sharing possible." },
        { text: "ArrayBuffer is a dynamic array; TypedArray is fixed-size",                                                                                       isCorrect: false, rationale: "It's the opposite. ArrayBuffer is fixed-size raw memory. TypedArrays provide typed access to it." },
        { text: "TypedArrays store strings; ArrayBuffers store binary data",                                                                                      isCorrect: false, rationale: "TypedArrays store numeric types (integers, floats). TextEncoder/TextDecoder handle string↔binary conversion." },
        { text: "They are only available in Node.js, not in browsers",                                                                                           isCorrect: false, rationale: "Both are Web APIs available in modern browsers and Node.js. Essential for WebGL, WebAudio, and network protocols." },
      ],
    },
    {
      id: "jsp7",
      question: "What is FinalizationRegistry in JavaScript?",
      hint: "A callback when an object is garbage collected.",
      answerOptions: [
        { text: "Registers a cleanup callback that fires (eventually) after a registered object is garbage collected — useful for releasing external resources", isCorrect: true,  rationale: "const reg = new FinalizationRegistry(key => cleanup(key)); reg.register(obj, 'key'). Timing is not guaranteed." },
        { text: "Prevents specific objects from ever being garbage collected",                                                                                  isCorrect: false, rationale: "FinalizationRegistry registers cleanup callbacks — it doesn't prevent GC. Holding a reference prevents GC." },
        { text: "A synchronous destructor that runs when a block scope exits",                                                                                  isCorrect: false, rationale: "JS has no synchronous destructors. FinalizationRegistry callbacks run asynchronously after GC." },
        { text: "A replacement for WeakMap with automatic cleanup",                                                                                            isCorrect: false, rationale: "WeakMap entries are cleaned up automatically. FinalizationRegistry lets you hook into that cleanup for custom logic." },
      ],
    },
    {
      id: "jsp8",
      question: "What is SharedArrayBuffer and Atomics used for?",
      hint: "True shared memory between workers — with synchronization.",
      answerOptions: [
        { text: "SharedArrayBuffer allows multiple workers to share the same memory — Atomics provides atomic operations to prevent race conditions", isCorrect: true,  rationale: "Atomics.add(), Atomics.compareExchange(), Atomics.wait()/notify() enable lock-free concurrency between workers." },
        { text: "A way to share localStorage between browser tabs",                                                                                  isCorrect: false, rationale: "Tab communication uses BroadcastChannel or SharedWorker. SharedArrayBuffer is for worker thread memory sharing." },
        { text: "An immutable shared array that multiple modules can read",                                                                          isCorrect: false, rationale: "SharedArrayBuffer is mutable. Its purpose is high-performance shared memory with atomic operations." },
        { text: "Only available in Node.js for worker_threads communication",                                                                       isCorrect: false, rationale: "SharedArrayBuffer is available in browsers (with COOP/COEP headers) and Node.js worker_threads." },
      ],
    },
    {
      id: "jsp9",
      question: "What is the difference between structuredClone() and JSON-based deep copy?",
      hint: "structuredClone handles more types correctly.",
      answerOptions: [
        { text: "structuredClone() handles Dates, Maps, Sets, ArrayBuffers, and circular references correctly — JSON round-trip fails for all of these", isCorrect: true,  rationale: "JSON.parse(JSON.stringify(new Date())) → string, not a Date. structuredClone(new Date()) → proper Date copy." },
        { text: "structuredClone() is slower than JSON for all use cases",                                                                            isCorrect: false, rationale: "structuredClone can be faster for large binaries (ArrayBuffer). It's more capable, not always slower." },
        { text: "JSON deep copy is preferred because it works in older browsers",                                                                     isCorrect: false, rationale: "JSON round-trip has correctness issues. structuredClone is available in all modern environments." },
        { text: "structuredClone() copies function references correctly",                                                                            isCorrect: false, rationale: "Functions cannot be structured-cloned (throws DataCloneError). Neither JSON nor structuredClone handles functions." },
      ],
    },
    {
      id: "jsp10",
      question: "What is the 'performance.now()' API and why is it preferred over Date.now()?",
      hint: "High-resolution monotonic timestamps.",
      answerOptions: [
        { text: "performance.now() returns a high-resolution (<1ms) monotonic timestamp in milliseconds — Date.now() is coarse (1ms+ resolution) and can drift with clock changes", isCorrect: true,  rationale: "Use performance.now() for measuring code execution time. Monotonic means it never goes backwards, unlike wall-clock time." },
        { text: "They are identical — performance.now() is just a newer name",                                                                                                      isCorrect: false, rationale: "They differ in precision and source. performance.now() is monotonic and high-resolution." },
        { text: "performance.now() is only available in the browser, not in Node.js",                                                                                               isCorrect: false, rationale: "Node.js has a performance API too. performance.now() is available in both environments." },
        { text: "Date.now() is more precise because it uses the OS clock directly",                                                                                                 isCorrect: false, rationale: "performance.now() has higher precision. Date.now() returns milliseconds and is subject to clock adjustments." },
      ],
    },
    {
      id: "jsp11",
      question: "What is tree shaking in JavaScript bundlers?",
      hint: "Unused code is removed at build time.",
      answerOptions: [
        { text: "Static analysis of ES module imports to remove unused exports from the final bundle, reducing size", isCorrect: true,  rationale: "import { fn } from 'lib' — if only fn is used, tree shaking eliminates all other lib exports. Requires ES modules (not CommonJS)." },
        { text: "A runtime optimization where Node.js unloads unused modules",                                       isCorrect: false, rationale: "Tree shaking is a build-time static analysis step, not a runtime optimization." },
        { text: "Removing unused CSS classes from stylesheets at build time",                                        isCorrect: false, rationale: "CSS tree shaking (PurgeCSS) exists but is separate. JS tree shaking removes unused JavaScript code." },
        { text: "Works with CommonJS require() just as well as ES modules",                                          isCorrect: false, rationale: "CommonJS dynamic requires prevent static analysis. Tree shaking requires the static import/export syntax of ES modules." },
      ],
    },
    {
      id: "jsp12",
      question: "What is code splitting and how does it improve performance?",
      hint: "Load only the code you need, when you need it.",
      answerOptions: [
        { text: "Splitting the bundle into smaller chunks loaded on demand — dynamic import() enables lazy loading of routes/features", isCorrect: true,  rationale: "const mod = await import('./heavyFeature.js'); — code loads only when needed. Reduces initial parse/compile time." },
        { text: "Writing functions that are small enough to fit in a single file",                                                   isCorrect: false, rationale: "Code splitting is a build/loading optimization, not a code organization principle." },
        { text: "Using multiple <script> tags instead of one bundled file",                                                          isCorrect: false, rationale: "Multiple unoptimized scripts is worse. Code splitting creates smart dependency-aware chunks with caching." },
        { text: "Only possible with webpack — Vite and Rollup don't support it",                                                    isCorrect: false, rationale: "Vite, Rollup, and esbuild all support code splitting via dynamic imports. It's a standard bundler feature." },
      ],
    },
    {
      id: "jsp13",
      question: "What is the AST (Abstract Syntax Tree) and how do tools like Babel use it?",
      hint: "A tree representation of code structure.",
      answerOptions: [
        { text: "A tree representation of code parsed from source — Babel parses JS to an AST, transforms it (e.g. converting ES6+ to ES5), then generates new code", isCorrect: true,  rationale: "ESLint, Prettier, Babel, TypeScript, and bundlers all work on ASTs. Tools like @babel/parser and acorn produce ASTs." },
        { text: "A binary format that browsers use to execute JavaScript faster",                                                                                    isCorrect: false, rationale: "Browsers parse JS text into ASTs, then compile. ASTs are not a binary execution format." },
        { text: "A data structure for building syntax-highlighted editors",                                                                                         isCorrect: false, rationale: "Editors can use ASTs for highlighting, but ASTs are a fundamental compiler/tooling concept far broader than editors." },
        { text: "Only produced by TypeScript — JavaScript has no AST",                                                                                             isCorrect: false, rationale: "Every JavaScript engine and many tools produce ASTs from JS source. TypeScript's AST extends the JS AST." },
      ],
    },
    {
      id: "jsp14",
      question: "What is ESLint and how does it differ from Prettier?",
      hint: "One enforces code correctness rules; the other enforces formatting.",
      answerOptions: [
        { text: "ESLint enforces code quality/correctness rules (no-unused-vars, no-undef); Prettier enforces consistent formatting (indentation, spacing) — use both together", isCorrect: true,  rationale: "ESLint with eslint-config-prettier disables formatting rules to avoid conflicts. Prettier is opinionated and fast; ESLint is flexible." },
        { text: "ESLint is for TypeScript only; Prettier is for JavaScript only",                                                                                               isCorrect: false, rationale: "ESLint supports both JS and TS (@typescript-eslint). Prettier formats JS, TS, CSS, JSON, HTML, and more." },
        { text: "They are redundant — only one should be used per project",                                                                                                    isCorrect: false, rationale: "They complement each other. ESLint catches logical bugs; Prettier auto-formats style. Using both is standard." },
        { text: "Prettier is a superset of ESLint with all its features plus formatting",                                                                                      isCorrect: false, rationale: "Prettier only does formatting. ESLint only does rules. They're separate tools with different purposes." },
      ],
    },
    {
      id: "jsp15",
      question: "What is TypeScript and what does it add to JavaScript?",
      hint: "Static types checked at compile time.",
      answerOptions: [
        { text: "A typed superset of JavaScript that adds static type checking — types are erased at compile time, producing plain JavaScript", isCorrect: true,  rationale: "TypeScript catches type errors before runtime. Interfaces, generics, enums, and decorators are added features. Compiles to JS." },
        { text: "A new language that replaces JavaScript — browsers run TypeScript natively",                                                    isCorrect: false, rationale: "Browsers run JavaScript. TypeScript compiles to JS. It's a development-time tool, not a runtime." },
        { text: "TypeScript enforces types at runtime and throws errors in production",                                                          isCorrect: false, rationale: "TypeScript types are erased on compilation. There are no runtime type checks from TypeScript itself." },
        { text: "Only useful for large teams — individual developers don't benefit",                                                             isCorrect: false, rationale: "TypeScript improves autocomplete, refactoring safety, and bug prevention for developers of any team size." },
      ],
    },
    {
      id: "jsp16",
      question: "What are TypeScript generics and what problem do they solve?",
      hint: "Write type-safe code that works across multiple types.",
      answerOptions: [
        { text: "Type parameters that let functions/classes work across types while preserving type safety: function first<T>(arr: T[]): T", isCorrect: true,  rationale: "Without generics: returns any. With <T>: TypeScript knows the return type matches the element type. Enables reusable, type-safe code." },
        { text: "A way to define optional class properties",                                                                               isCorrect: false, rationale: "Optional properties use ? (name?: string). Generics are type parameters for polymorphism." },
        { text: "Auto-generating TypeScript interfaces from JSON data",                                                                    isCorrect: false, rationale: "Tools like quicktype generate interfaces from JSON. Generics are a type system feature for writing flexible typed code." },
        { text: "Specifying which primitive types a function accepts",                                                                     isCorrect: false, rationale: "Union types (string | number) specify multiple types. Generics let a function work with any type while preserving relationships." },
      ],
    },
    {
      id: "jsp17",
      question: "What is a TypeScript 'discriminated union' (tagged union)?",
      hint: "A common 'type' or 'kind' property narrows the union.",
      answerOptions: [
        { text: "A union of types each with a unique literal property (discriminant) that TypeScript uses for type narrowing in switch/if statements", isCorrect: true,  rationale: "type Shape = {kind:'circle',r:number} | {kind:'rect',w:number,h:number} — switch(s.kind) case 'circle': TypeScript knows s.r exists." },
        { text: "A union type where each member is a primitive string literal",                                                                       isCorrect: false, rationale: "String literal unions are 'string literal types'. Discriminated unions are specifically for object types with a shared discriminant property." },
        { text: "A way to exclude certain types from a union",                                                                                       isCorrect: false, rationale: "Excluding types uses Exclude<T, U>. Discriminated unions are for narrowing via a shared literal property." },
        { text: "A TypeScript feature not available in plain JavaScript",                                                                            isCorrect: false, rationale: "The type-checking is TypeScript-specific, but the pattern (objects with a 'kind' property) works in plain JS too." },
      ],
    },
    {
      id: "jsp18",
      question: "What does 'satisfies' operator do in TypeScript 4.9+?",
      hint: "Type-check without widening the type.",
      answerOptions: [
        { text: "Validates that a value satisfies a type without widening the inferred type — combining type safety with precise inference", isCorrect: true,  rationale: "const config = { port: 8080 } satisfies Config — TypeScript validates the shape but config.port is inferred as 8080 (not number)." },
        { text: "Asserts that a runtime value matches a type (like a type guard)",                                                        isCorrect: false, rationale: "'satisfies' is a compile-time check. Runtime assertions use type guards or assertion functions." },
        { text: "A replacement for the 'as' type assertion operator",                                                                    isCorrect: false, rationale: "'as' overrides TypeScript's type. 'satisfies' checks against the type while keeping the inferred type. They serve different purposes." },
        { text: "Only available in TypeScript 5.0 and above",                                                                           isCorrect: false, rationale: "'satisfies' was introduced in TypeScript 4.9, not 5.0." },
      ],
    },
    {
      id: "jsp19",
      question: "What is 'declaration merging' in TypeScript?",
      hint: "Multiple declarations for the same name are combined.",
      answerOptions: [
        { text: "TypeScript merges multiple declarations of the same interface name — useful for augmenting third-party types or extending interfaces incrementally", isCorrect: true,  rationale: "interface Window { myLib: MyLib } — adds to the global Window type. This is how DefinitelyTyped augments built-ins." },
        { text: "Merging two TypeScript files into one at compile time",                                                                                            isCorrect: false, rationale: "File merging is a bundler feature. Declaration merging is a TypeScript type system feature." },
        { text: "Combining the properties of two objects into one at runtime",                                                                                      isCorrect: false, rationale: "Runtime merging uses Object.assign() or spread. Declaration merging is a purely compile-time type system concept." },
        { text: "Only works with classes — interfaces cannot be merged",                                                                                           isCorrect: false, rationale: "Interfaces CAN be merged — that's declaration merging's main use. Classes with the same name cause an error." },
      ],
    },
    {
      id: "jsp20",
      question: "What is a TypeScript 'conditional type' and give an example?",
      hint: "Types that depend on a type check: T extends U ? A : B.",
      answerOptions: [
        { text: "A type that resolves based on a type condition: type NonNullable<T> = T extends null | undefined ? never : T", isCorrect: true,  rationale: "Conditional types enable powerful type-level logic. Infer keyword extracts parts: type ReturnType<T> = T extends (...args:any[])=>infer R?R:never." },
        { text: "A way to conditionally import modules based on the environment",                                              isCorrect: false, rationale: "Conditional imports are a runtime pattern. Conditional types are a compile-time type system feature." },
        { text: "A runtime type check like 'if (typeof x === 'string')'",                                                     isCorrect: false, rationale: "Runtime type checks are type guards. Conditional types are evaluated by the TypeScript compiler." },
        { text: "Only available in TypeScript 5.0 and later",                                                                isCorrect: false, rationale: "Conditional types were introduced in TypeScript 2.8." },
      ],
    },

    // ── SECTION 2: Advanced Patterns & Tooling (jsp21–jsp40) ─────────────────

    {
      id: "jsp21",
      question: "What is the 'Singleton' pattern in JavaScript and how is it typically implemented?",
      hint: "Only one instance should ever exist.",
      answerOptions: [
        { text: "ES modules are natural singletons — or explicitly enforce with a static instance: class Singleton { static #inst; static getInstance() { ... } }", isCorrect: true,  rationale: "Every import of a module gets the same instance. For class-based: the static #inst ensures one instance is ever created." },
        { text: "A class with no constructor — calling new throws an error",                                                                                       isCorrect: false, rationale: "Singletons control instantiation but don't throw on new — they return the existing instance or prevent creation another way." },
        { text: "A class with all static methods and no instance methods",                                                                                         isCorrect: false, rationale: "A class of only static methods is a namespace, not a Singleton. Singleton ensures one shared mutable instance." },
        { text: "JavaScript doesn't support the Singleton pattern because modules change every import",                                                            isCorrect: false, rationale: "ES modules are actually perfect singletons — they're cached after the first import." },
      ],
    },
    {
      id: "jsp22",
      question: "What is the 'Strategy' pattern in JavaScript?",
      hint: "Swap algorithms at runtime without changing the caller.",
      answerOptions: [
        { text: "Defining a family of algorithms, encapsulating each one, and making them interchangeable — selected at runtime without modifying the calling code", isCorrect: true,  rationale: "const sorter = useFastSort ? new QuickSort() : new MergeSort(); sorter.sort(data) — same interface, different algorithm." },
        { text: "A pattern for managing asynchronous sequences of operations",                                                                                       isCorrect: false, rationale: "Async sequencing is done with Promises/async-await. Strategy is about swappable algorithms." },
        { text: "A technique for splitting large objects into smaller strategy objects",                                                                             isCorrect: false, rationale: "Object splitting is more about single-responsibility. Strategy is about interchangeable algorithm implementations." },
        { text: "A testing strategy for organizing Jest test suites",                                                                                               isCorrect: false, rationale: "Strategy is a Gang of Four design pattern for runtime algorithm selection, not a testing concept." },
      ],
    },
    {
      id: "jsp23",
      question: "What is the 'Decorator' pattern (not @decorators syntax) in JavaScript?",
      hint: "Wrapping an object to add behavior.",
      answerOptions: [
        { text: "Wrapping an object with another object that adds behavior while preserving the same interface", isCorrect: true,  rationale: "const logged = new LoggingDecorator(service); — same API but calls are logged. Different from class decorators (@) though they share the concept." },
        { text: "Adding properties to an object literal after it's defined",                                    isCorrect: false, rationale: "Post-creation property addition is just mutation. The Decorator pattern wraps with a same-interface adapter." },
        { text: "Using the @decorator syntax to annotate classes",                                              isCorrect: false, rationale: "@decorators syntax implements the pattern, but the Decorator PATTERN is the design concept of same-interface wrapping." },
        { text: "A way to convert a class to a plain JavaScript object",                                        isCorrect: false, rationale: "Object conversion uses Object.assign or spread. The Decorator pattern wraps objects with additional behavior." },
      ],
    },
    {
      id: "jsp24",
      question: "What is the 'Command' pattern and how does it enable undo/redo?",
      hint: "Encapsulate actions as objects.",
      answerOptions: [
        { text: "Encapsulating operations as objects with execute() and undo() — a history stack enables undo/redo by replaying or reversing commands", isCorrect: true,  rationale: "history.push(cmd); cmd.execute(); — undo: history.pop().undo(). Used in editors, drawing apps, and transactional systems." },
        { text: "A pattern for executing shell commands from Node.js",                                                                                  isCorrect: false, rationale: "Shell execution uses child_process. The Command pattern is an OOP design concept for encapsulating operations." },
        { text: "Organizing code so each function only runs one shell command",                                                                         isCorrect: false, rationale: "Single-responsibility is about code organization. Command pattern is specifically about encapsulating operations for undo/redo." },
        { text: "A CLI parsing pattern for building command-line tools",                                                                               isCorrect: false, rationale: "CLI parsing uses commander.js or yargs. Command pattern is a general OOP design concept." },
      ],
    },
    {
      id: "jsp25",
      question: "What is the 'Builder' pattern and when is it useful in JavaScript?",
      hint: "Constructing complex objects step by step.",
      answerOptions: [
        { text: "Constructing complex objects step by step with a fluent interface — useful when objects have many optional parameters or require ordered setup", isCorrect: true,  rationale: "new QueryBuilder().table('users').where('age > 18').orderBy('name').limit(10).build() — cleaner than a 10-argument constructor." },
        { text: "A factory function that creates objects with default values",                                                                                   isCorrect: false, rationale: "Factory functions create objects but don't necessarily use fluent chaining for step-by-step construction." },
        { text: "A webpack plugin for building production bundles",                                                                                              isCorrect: false, rationale: "Builder in this context is a Gang of Four design pattern for constructing objects, not a build tool." },
        { text: "A pattern that prevents objects from being modified after creation",                                                                            isCorrect: false, rationale: "Immutability uses Object.freeze() or libraries. Builder is about flexible step-by-step construction before final creation." },
      ],
    },
    {
      id: "jsp26",
      question: "What is the difference between imperative and declarative programming in JavaScript?",
      hint: "HOW to do it vs WHAT you want.",
      answerOptions: [
        { text: "Imperative code describes HOW to achieve a result (for loops, mutations); declarative code describes WHAT the result should be (map/filter, JSX, SQL)", isCorrect: true,  rationale: "Imperative: for(let i=0; i<arr.length; i++) newArr.push(arr[i]*2). Declarative: arr.map(x=>x*2). Declarative is often more readable." },
        { text: "Declarative code runs faster because it's compiled differently",                                                                                        isCorrect: false, rationale: "Declarative code isn't inherently faster. The performance depends on the underlying implementation." },
        { text: "Imperative programming is only for synchronous code",                                                                                                  isCorrect: false, rationale: "Both styles can handle sync and async code. async/await can be written imperatively." },
        { text: "Declarative programming requires a functional programming language",                                                                                    isCorrect: false, rationale: "JavaScript supports both styles natively. React JSX, array methods, and SQL are declarative but run in JS." },
      ],
    },
    {
      id: "jsp27",
      question: "What is 'point-free' (tacit) programming in JavaScript?",
      hint: "Functions defined without mentioning their arguments.",
      answerOptions: [
        { text: "Defining functions by composing other functions without explicitly naming the data arguments — enabled by currying and function composition", isCorrect: true,  rationale: "const double = map(x => x*2). point-free: const double = map(multiply(2)). Reduces noise, increases composability." },
        { text: "Writing code without any semicolons",                                                                                                      isCorrect: false, rationale: "ASI (auto semicolon insertion) is about syntax. Point-free is a functional programming style." },
        { text: "Avoiding the use of the 'this' keyword",                                                                                                   isCorrect: false, rationale: "Avoiding 'this' is a separate best practice. Point-free is about defining functions without referencing their arguments." },
        { text: "A linting rule that flags overly complex function signatures",                                                                             isCorrect: false, rationale: "ESLint rules are code quality tools. Point-free is a functional programming style choice." },
      ],
    },
    {
      id: "jsp28",
      question: "What is 'algebraic effects' and is it in JavaScript?",
      hint: "Managing side effects as first-class values — not natively, but inspirational.",
      answerOptions: [
        { text: "A functional programming concept for managing side effects as resumable continuations — not in JavaScript, but generators + Promises approximate it", isCorrect: true,  rationale: "React Suspense and use() hook are inspired by algebraic effects. Languages like Eff, Koka, and OCaml 5 have them natively." },
        { text: "The mathematical operations (+, -, *, /) available on JavaScript numbers",                                                                           isCorrect: false, rationale: "Algebraic effects are a type-theory concept for effect systems. Not mathematical arithmetic operators." },
        { text: "A TypeScript feature for computing types using algebra",                                                                                            isCorrect: false, rationale: "Conditional types and mapped types are 'type algebra'. Algebraic effects are about runtime effect management." },
        { text: "Available in JavaScript via the algebraic-effects npm package",                                                                                    isCorrect: false, rationale: "There's no standard package. Algebraic effects are approximated with generators/coroutines but not natively available." },
      ],
    },
    {
      id: "jsp29",
      question: "What is 'dependency injection' in JavaScript and how is it implemented?",
      hint: "Pass dependencies in; don't hard-code them.",
      answerOptions: [
        { text: "Passing dependencies into a function/class via constructor or parameters instead of creating them internally — enables testing with mocks", isCorrect: true,  rationale: "class Service { constructor(db) { this.db = db; } } — in tests, pass a mock DB. InversifyJS provides a DI container for JS/TS." },
        { text: "Importing modules at the top of a file",                                                                                                    isCorrect: false, rationale: "Module imports are hard-coded dependencies. DI specifically means receiving dependencies externally." },
        { text: "Auto-installing npm packages when they're first used",                                                                                      isCorrect: false, rationale: "No such feature exists in standard JavaScript. DI is about how objects receive their dependencies." },
        { text: "Only applicable to class-based code, not functional code",                                                                                  isCorrect: false, rationale: "DI applies equally to functions: const service = (db) => ({ getData: () => db.query(...) }). Very common in functional patterns." },
      ],
    },
    {
      id: "jsp30",
      question: "What is 'module federation' in webpack/Vite?",
      hint: "Sharing code between separately deployed applications at runtime.",
      answerOptions: [
        { text: "A technique where separate applications (micro-frontends) expose and consume modules from each other at runtime without sharing a build", isCorrect: true,  rationale: "App A exposes Button component; App B imports Button from App A's URL at runtime. Powers micro-frontend architectures." },
        { text: "A webpack feature that merges all node_modules into one shared file",                                                                    isCorrect: false, rationale: "Merging node_modules is code bundling. Module federation is about runtime sharing across separate deployments." },
        { text: "An npm feature for linking packages across monorepo projects",                                                                          isCorrect: false, rationale: "npm workspaces/yarn workspaces handle monorepo linking. Module federation is a webpack/Vite runtime concept." },
        { text: "A way to lazy-load routes in a single-page application",                                                                               isCorrect: false, rationale: "Route lazy loading uses dynamic import(). Module federation enables sharing between entirely separate apps." },
      ],
    },
    {
      id: "jsp31",
      question: "What is the purpose of a JavaScript 'monorepo' and common tools used?",
      hint: "Multiple packages in a single repository.",
      answerOptions: [
        { text: "A repository containing multiple related packages — tools like Turborepo, Nx, and pnpm workspaces manage dependencies, caching, and scripts", isCorrect: true,  rationale: "Benefits: shared tooling, atomic commits across packages, internal package linking. Turborepo caches build outputs for speed." },
        { text: "A repository that uses only one programming language",                                                                                       isCorrect: false, rationale: "Mono = 'one repository', not 'one language'. Monorepos typically contain many packages and may use multiple languages." },
        { text: "A single file containing all application code",                                                                                             isCorrect: false, rationale: "A monorepo contains many files and packages. The 'mono' refers to the single repository, not single file." },
        { text: "A private npm registry for a company's internal packages",                                                                                  isCorrect: false, rationale: "Private registries (Verdaccio, GitHub Packages) host packages. A monorepo is a source control strategy." },
      ],
    },
    {
      id: "jsp32",
      question: "What is 'hydration' in server-side rendering (SSR)?",
      hint: "Attaching event listeners to server-generated HTML.",
      answerOptions: [
        { text: "The process of attaching JavaScript event listeners and React/Vue state to server-rendered static HTML, making it interactive", isCorrect: true,  rationale: "SSR sends HTML for fast first paint. Hydration runs the client-side framework code to attach interactivity to the existing DOM." },
        { text: "Fetching data from the server and populating empty component templates",                                                        isCorrect: false, rationale: "Data fetching is part of SSR setup. Hydration specifically refers to making already-rendered HTML interactive." },
        { text: "Converting HTML templates into JavaScript component objects",                                                                   isCorrect: false, rationale: "Template compilation happens at build time. Hydration is a runtime process of attaching JS to existing HTML." },
        { text: "A performance issue caused by re-rendering the entire page on client",                                                          isCorrect: false, rationale: "Hydration adds interactivity without re-rendering. Hydration mismatch (where server/client HTML differ) is the performance issue to avoid." },
      ],
    },
    {
      id: "jsp33",
      question: "What is 'resumability' (Qwik's model) vs traditional SSR hydration?",
      hint: "Resuming where the server left off vs. redoing work on the client.",
      answerOptions: [
        { text: "Resumability serializes component state and event listeners on the server — the client resumes from that state without re-executing framework startup code", isCorrect: true,  rationale: "Qwik achieves O(1) JS startup regardless of app size. Traditional hydration re-runs all component logic on the client." },
        { text: "A way to pause and resume network requests between page navigations",                                                                                       isCorrect: false, rationale: "Resumability is about JS execution model, not network request management." },
        { text: "A React feature introduced in version 18 for concurrent rendering",                                                                                        isCorrect: false, rationale: "React 18 Concurrent Mode introduced Suspense and transitions. Resumability is Qwik's distinct architecture." },
        { text: "An optimization that only hydrates visible components",                                                                                                    isCorrect: false, rationale: "Lazy hydrating visible content is 'partial hydration' or 'islands architecture'. Resumability is Qwik's unique model." },
      ],
    },
    {
      id: "jsp34",
      question: "What is the purpose of source maps in JavaScript development?",
      hint: "Mapping minified/compiled code back to the original.",
      answerOptions: [
        { text: "Files mapping transpiled/minified code back to original source — browsers use them to show original code in DevTools stack traces and debugger", isCorrect: true,  rationale: "Generated by Babel, TypeScript, and bundlers. A .map file or inline map comment links compiled output to original source lines." },
        { text: "Visual maps of how modules import each other in a project",                                                                                      isCorrect: false, rationale: "Module dependency graphs are separate tools. Source maps are specifically for debugging compiled/minified code." },
        { text: "Configuration files for mapping file paths to URL routes",                                                                                       isCorrect: false, rationale: "URL routing uses router configuration. Source maps are for debugging compiled code." },
        { text: "Only needed for TypeScript projects, not plain JavaScript",                                                                                      isCorrect: false, rationale: "Source maps are useful for any compiled/minified code: Babel output, minified bundles, SCSS → CSS, etc." },
      ],
    },
    {
      id: "jsp35",
      question: "What is 'content security policy' (CSP) and how does it protect against XSS?",
      hint: "Tell the browser which sources are trusted.",
      answerOptions: [
        { text: "An HTTP header that restricts which scripts, styles, and resources the browser can load — prevents injected scripts from executing", isCorrect: true,  rationale: "Content-Security-Policy: script-src 'self' — blocks inline scripts and external scripts not from your origin." },
        { text: "A JavaScript API for sanitizing user-provided HTML input",                                                                         isCorrect: false, rationale: "HTML sanitization uses DOMPurify or Sanitizer API. CSP is an HTTP/browser-level policy." },
        { text: "A browser setting users enable to block all cookies",                                                                              isCorrect: false, rationale: "Cookie blocking is a browser privacy setting. CSP is a server-configured security policy for resources." },
        { text: "Only protects against CSRF attacks, not XSS",                                                                                    isCorrect: false, rationale: "CSP specifically mitigates XSS by controlling script execution. CSRF is mitigated by CSRF tokens and SameSite cookies." },
      ],
    },
    {
      id: "jsp36",
      question: "What is CORS and why does it exist?",
      hint: "Browser security model for cross-origin requests.",
      answerOptions: [
        { text: "Cross-Origin Resource Sharing: a browser mechanism requiring servers to opt-in to cross-origin requests via Access-Control-Allow-Origin headers", isCorrect: true,  rationale: "Same-origin policy blocks XHR/fetch to other origins by default. CORS headers let servers explicitly allow cross-origin requests." },
        { text: "A JavaScript feature for making parallel HTTP requests",                                                                                         isCorrect: false, rationale: "Parallel requests use Promise.all([fetch(a), fetch(b)]). CORS is a security policy, not a concurrency feature." },
        { text: "A way to cache API responses across browser tabs",                                                                                              isCorrect: false, rationale: "Cross-tab caching uses Service Workers or shared storage. CORS is about same-origin policy security." },
        { text: "Only relevant for POST requests — GET requests are never blocked",                                                                              isCorrect: false, rationale: "CORS applies to all cross-origin requests including GET. Simple GETs may have limited CORS implications but aren't exempt." },
      ],
    },
    {
      id: "jsp37",
      question: "What is a Service Worker and what can it do?",
      hint: "A script that runs between the browser and the network.",
      answerOptions: [
        { text: "A script running in a separate worker thread that intercepts network requests — enables offline caching, push notifications, and background sync", isCorrect: true,  rationale: "navigator.serviceWorker.register('./sw.js'). In sw.js: fetch events are intercepted to serve cached responses offline." },
        { text: "A Node.js worker thread for handling server-side HTTP requests",                                                                                  isCorrect: false, rationale: "Service Workers are browser-side. Node.js uses worker_threads for server-side concurrency." },
        { text: "A browser extension that modifies web page content",                                                                                            isCorrect: false, rationale: "Content scripts in extensions modify pages. Service Workers intercept network requests for the registered origin." },
        { text: "Can access and modify the DOM directly",                                                                                                        isCorrect: false, rationale: "Service Workers run in a separate context with no DOM access. They communicate with pages via postMessage." },
      ],
    },
    {
      id: "jsp38",
      question: "What are JavaScript Decorators (TC39 Stage 3) and how do they differ from TypeScript decorators?",
      hint: "TC39 standardizes what TypeScript pioneered.",
      answerOptions: [
        { text: "TC39 decorators are a standardized way to annotate/modify classes and methods — TypeScript decorators are an older experimental version with differences in semantics", isCorrect: true,  rationale: "TypeScript's decorators predate the TC39 proposal and have different behavior. The new standard (JS decorators) is being adopted by TypeScript 5.0+." },
        { text: "They are identical — TypeScript decorators implement the TC39 spec exactly",                                                                                           isCorrect: false, rationale: "TypeScript's experimental decorators differ from the finalized TC39 proposal. TypeScript 5.0 adopted the new standard." },
        { text: "TC39 decorators only work on classes, TypeScript decorators work on any expression",                                                                                  isCorrect: false, rationale: "Both work on classes and class members. The differences are in execution model and returned values." },
        { text: "Decorators replace the need for higher-order functions in JavaScript",                                                                                                isCorrect: false, rationale: "Decorators and higher-order functions serve similar purposes but aren't replacements. HOFs are more general." },
      ],
    },
    {
      id: "jsp39",
      question: "What is 'reactive programming' and how does RxJS implement it?",
      hint: "Streams of values over time.",
      answerOptions: [
        { text: "Programming with asynchronous data streams — RxJS represents streams as Observables with operators (map, filter, mergeMap) for composing async flows", isCorrect: true,  rationale: "Observable vs Promise: Observables are lazy, cancellable, and can emit multiple values. Used heavily in Angular." },
        { text: "Using React useState for real-time UI updates",                                                                                                       isCorrect: false, rationale: "React state is reactive in the React sense, but reactive programming as a paradigm and RxJS are broader and language-agnostic." },
        { text: "A pattern where functions automatically re-run when their inputs change",                                                                             isCorrect: false, rationale: "Fine-grained reactivity (Signals in SolidJS/Vue) is related but distinct. RxJS reactive programming is about streams and operators." },
        { text: "RxJS is only for HTTP requests — use Promises for other async operations",                                                                           isCorrect: false, rationale: "RxJS handles any async stream: events, WebSockets, timers, HTTP, state changes. It's far broader than HTTP." },
      ],
    },
    {
      id: "jsp40",
      question: "What are JavaScript Signals and how do they differ from React state?",
      hint: "Fine-grained reactivity without virtual DOM diffing.",
      answerOptions: [
        { text: "Signals are fine-grained reactive primitives that track dependencies and update only the exact parts of the UI that depend on changed values — no VDOM needed", isCorrect: true,  rationale: "SolidJS, Preact Signals, Angular Signals use this. React re-renders entire components on state change; Signals surgically update DOM." },
        { text: "Signals are React 19's replacement for useState",                                                                                                                isCorrect: false, rationale: "React uses a different model. Signals are the approach used by SolidJS and other frameworks as an alternative to React's reconciler." },
        { text: "Signals are browser events like click and keydown",                                                                                                             isCorrect: false, rationale: "Browser events are DOM events. JavaScript Signals are a reactive state primitive concept in UI frameworks." },
        { text: "Signals are identical to Observables in RxJS",                                                                                                                  isCorrect: false, rationale: "Signals and Observables are both reactive but differ in semantics. Signals are synchronous fine-grained state; Observables are async stream pipelines." },
      ],
    },
  ],
};

export default jsPro;
