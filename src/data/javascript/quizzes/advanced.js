// JavaScript — Advanced (50 questions, IDs: jsa1–jsa50)
// Topics: OOP, Closures & Prototypes (jsa1–jsa25) | Async, Concurrency & Testing (jsa26–jsa50)

const jsAdvanced = {
  id: "js-advanced",
  stack: "JavaScript",
  topic: "JavaScript Advanced",
  questions: [

    // ── SECTION 1: OOP, Closures & Prototypes (jsa1–jsa25) ──────────────────

    {
      id: "jsa1",
      question: "What is a Symbol.iterator and how does it make an object iterable?",
      hint: "Implement this well-known symbol to hook into for...of.",
      answerOptions: [
        { text: "A method at [Symbol.iterator] that returns an iterator object with a next() method returning {value, done}", isCorrect: true,  rationale: "for...of calls Symbol.iterator. Generators can implement it automatically. Enables spread, destructuring, Array.from()." },
        { text: "A string property name '__iterator__' that holds the next function",                                        isCorrect: false, rationale: "The correct key is the Symbol.iterator symbol, not a string. Symbol keys avoid naming collisions." },
        { text: "Only built-in types can be iterable — custom classes cannot implement it",                                  isCorrect: false, rationale: "Any object implementing [Symbol.iterator]() can be iterable. That's the whole point of the protocol." },
        { text: "Automatically added to every class that extends Array",                                                    isCorrect: false, rationale: "Array subclasses inherit Array's iterator. Custom classes must implement Symbol.iterator themselves." },
      ],
    },
    {
      id: "jsa2",
      question: "What is a Proxy object in JavaScript?",
      hint: "It intercepts operations on another object.",
      answerOptions: [
        { text: "A wrapper around another object that intercepts operations (get, set, delete) via handler traps, enabling custom behavior", isCorrect: true,  rationale: "new Proxy(target, { get(t,k){ return k in t ? t[k] : 'default' } }) — intercepts property reads." },
        { text: "A design pattern for caching function return values",                                                                      isCorrect: false, rationale: "Caching uses memoization patterns. Proxy intercepts object operations at the language level." },
        { text: "A network proxy configuration object for fetch requests",                                                                  isCorrect: false, rationale: "Network proxies are configured at the environment level. Proxy is a JavaScript metaprogramming object." },
        { text: "An immutable view of an object that prevents all writes",                                                                  isCorrect: false, rationale: "Immutability uses Object.freeze(). Proxy can intercept writes but allows full custom behavior." },
      ],
    },
    {
      id: "jsa3",
      question: "What is Reflect in JavaScript and how does it relate to Proxy?",
      hint: "It provides default implementations of the interceptable operations.",
      answerOptions: [
        { text: "Reflect is a built-in object providing default implementations of Proxy trap operations — Reflect.get(t,k) is the default get behavior", isCorrect: true,  rationale: "In a Proxy handler: get(target, key) { ... return Reflect.get(target, key); } — Reflect delegates to the default behavior cleanly." },
        { text: "Reflect is a superset of Object that includes all its methods plus extras",                                                              isCorrect: false, rationale: "Reflect and Object have overlapping methods but different semantics. Reflect methods mirror Proxy trap behaviors." },
        { text: "Reflect is used to convert classes to plain objects",                                                                                   isCorrect: false, rationale: "Object spreading ({...instance}) copies properties. Reflect provides default object operation behaviors." },
        { text: "Reflect is only available in browsers, not in Node.js",                                                                                 isCorrect: false, rationale: "Reflect is a standard ES6 global available everywhere JavaScript runs." },
      ],
    },
    {
      id: "jsa4",
      question: "What is the difference between Object.create() and the 'new' keyword?",
      hint: "Both create objects with a given prototype — but they differ in how.",
      answerOptions: [
        { text: "Object.create(proto) creates a new object with proto as its prototype without calling a constructor; 'new' calls a constructor function", isCorrect: true,  rationale: "Object.create(Animal.prototype) skips the constructor. new Animal() calls the constructor. Object.create(null) creates an object with NO prototype." },
        { text: "They are completely interchangeable",                                                                                                      isCorrect: false, rationale: "Object.create doesn't call a constructor. 'new' does. They're different tools." },
        { text: "Object.create() is for classes; 'new' is for factory functions",                                                                          isCorrect: false, rationale: "'new' works with both class constructors and constructor functions. Object.create() is for prototype setting without construction." },
        { text: "Object.create() is deprecated in favor of class syntax",                                                                                  isCorrect: false, rationale: "Object.create() is not deprecated. It remains useful for prototypal patterns and creating dict-like objects." },
      ],
    },
    {
      id: "jsa5",
      question: "What is 'prototype pollution' and why is it dangerous?",
      hint: "Modifying Object.prototype affects all objects.",
      answerOptions: [
        { text: "Adding properties to Object.prototype so they appear on ALL objects — exploitable via user input like __proto__ in JSON keys", isCorrect: true,  rationale: "obj['__proto__']['isAdmin'] = true — pollutes the global prototype, affecting all objects. Sanitize user-supplied keys." },
        { text: "A memory leak caused by circular prototype chains",                                                                          isCorrect: false, rationale: "Circular prototypes would cause infinite loops, not pollution. Pollution is about unwanted shared properties." },
        { text: "Using too many prototype methods on a single class",                                                                         isCorrect: false, rationale: "Using many methods isn't pollution. Pollution means adding to shared prototypes in ways that affect unrelated code." },
        { text: "A performance issue from long prototype chains",                                                                             isCorrect: false, rationale: "Long chains slow property lookup, but that's a different concern. Pollution is a security/correctness issue." },
      ],
    },
    {
      id: "jsa6",
      question: "What is a generator function in JavaScript?",
      hint: "It uses 'yield' and produces values lazily.",
      answerOptions: [
        { text: "A function* that produces a lazy iterator — pausing at each yield and resuming when next() is called", isCorrect: true,  rationale: "function* range(n){ for(let i=0;i<n;i++) yield i; } — calling next() advances one step. Returns {value, done}." },
        { text: "A function that returns a new function (factory function)",                                           isCorrect: false, rationale: "Factory functions return new objects/functions. Generators use yield to produce values lazily." },
        { text: "A function that generates a random value on each call",                                               isCorrect: false, rationale: "Random values use Math.random(). Generators yield controlled values from their body." },
        { text: "Only used internally by async/await and cannot be written by developers",                             isCorrect: false, rationale: "Developers write generators directly. async/await uses generators under the hood, but generators are their own feature." },
      ],
    },
    {
      id: "jsa7",
      question: "What does 'yield*' do inside a generator?",
      hint: "It delegates to another iterable.",
      answerOptions: [
        { text: "Delegates generation to another iterable, yielding each of its values in sequence",             isCorrect: true,  rationale: "function* gen() { yield* [1,2]; yield* 'ab'; } — yields 1, 2, 'a', 'b'. Works with any iterable." },
        { text: "Yields a Promise and waits for it to resolve before continuing",                                isCorrect: false, rationale: "Awaiting Promises in generators requires manual orchestration. yield* is for delegating to other iterables." },
        { text: "Multiplies the yielded value by the number of active consumers",                               isCorrect: false, rationale: "The * in yield* is delegation syntax, not multiplication." },
        { text: "Marks the end of the generator and terminates it",                                             isCorrect: false, rationale: "Generators end when their body finishes or 'return' is called. yield* delegates, not terminates." },
      ],
    },
    {
      id: "jsa8",
      question: "What is a WeakRef in JavaScript?",
      hint: "A reference that doesn't prevent garbage collection.",
      answerOptions: [
        { text: "A reference to an object that doesn't prevent GC — use .deref() to access the object, which returns undefined if it's been collected", isCorrect: true,  rationale: "const ref = new WeakRef(obj); later: ref.deref()?.method(). Useful for caches that shouldn't retain objects." },
        { text: "A reference to a variable that auto-updates when the variable is reassigned",                                                           isCorrect: false, rationale: "WeakRef holds a weak reference to an object. It doesn't track reassignment." },
        { text: "A way to reference a variable in another module without importing it",                                                                  isCorrect: false, rationale: "Cross-module access uses imports. WeakRef is about GC-transparent object references." },
        { text: "An older alternative to WeakMap that is now deprecated",                                                                               isCorrect: false, rationale: "WeakRef was added in ES2021 and is not deprecated. It's distinct from WeakMap." },
      ],
    },
    {
      id: "jsa9",
      question: "What is 'mixin' pattern in JavaScript?",
      hint: "Composing behaviors without classical inheritance.",
      answerOptions: [
        { text: "Copying methods from one or more objects onto a class prototype to share behavior without using extends", isCorrect: true,  rationale: "const Serializable = (Base) => class extends Base { serialize() { ... } }; class MyClass extends Serializable(EventEmitter). Composable." },
        { text: "A method that mixes (randomizes) the order of class methods",                                            isCorrect: false, rationale: "Mixins add behaviors from multiple sources. They have nothing to do with randomization." },
        { text: "A built-in ES6 class feature that allows multiple inheritance",                                          isCorrect: false, rationale: "JavaScript doesn't have built-in multiple inheritance. Mixins are a pattern that simulates it." },
        { text: "Combining multiple primitive values into a single object",                                                isCorrect: false, rationale: "Value composition is different. Mixins compose behaviors (methods) across objects." },
      ],
    },
    {
      id: "jsa10",
      question: "What does Object.defineProperty() enable that regular assignment doesn't?",
      hint: "Fine-grained control over property descriptors.",
      answerOptions: [
        { text: "Setting writable, enumerable, and configurable flags — plus defining getters/setters — for precise property control", isCorrect: true,  rationale: "Object.defineProperty(obj, 'id', {value: 1, writable: false, enumerable: false, configurable: false}) — immutable hidden property." },
        { text: "Creating properties that automatically sync to a database",                                                          isCorrect: false, rationale: "DB syncing requires custom code. defineProperty manages descriptor flags, not persistence." },
        { text: "Defining properties with types that are checked at assignment time",                                                 isCorrect: false, rationale: "JavaScript has no runtime type enforcement from descriptors. TypeScript or validation libraries handle types." },
        { text: "Creating properties only accessible from within the class",                                                         isCorrect: false, rationale: "True private properties use # prefix. defineProperty controls enumeration/writability, not access scope." },
      ],
    },
    {
      id: "jsa11",
      question: "What is the module pattern in JavaScript?",
      hint: "Using closures to create private state before ES modules.",
      answerOptions: [
        { text: "An IIFE that returns an object exposing only the public API, keeping implementation details private via closure", isCorrect: true,  rationale: "const counter = (() => { let n=0; return { inc:()=>++n, get:()=>n }; })(); — private n, public inc/get." },
        { text: "The import/export syntax introduced in ES6",                                                                    isCorrect: false, rationale: "ES Modules are the modern standard. The module pattern is a pre-ES6 pattern using IIFEs and closures." },
        { text: "Organizing code into separate files that are concatenated by a bundler",                                        isCorrect: false, rationale: "File bundling is a build step. The module pattern is a runtime encapsulation technique." },
        { text: "A class with all methods marked as static",                                                                     isCorrect: false, rationale: "A class with static methods is a namespace pattern. The module pattern specifically uses closures for privacy." },
      ],
    },
    {
      id: "jsa12",
      question: "What is the Observer pattern (EventEmitter) in JavaScript?",
      hint: "Publishers emit events; subscribers listen.",
      answerOptions: [
        { text: "Objects maintain a list of listeners for named events — emitting an event calls all registered callbacks with the event data", isCorrect: true,  rationale: "emitter.on('data', handler); emitter.emit('data', payload). Node.js EventEmitter, browser addEventListener, RxJS Observables all implement this." },
        { text: "A pattern where one object watches another's variable changes",                                                                isCorrect: false, rationale: "Variable watching uses Proxy or getter/setter. Observer is about publish/subscribe with named event channels." },
        { text: "A browser API for observing DOM mutations",                                                                                   isCorrect: false, rationale: "MutationObserver watches DOM changes. The Observer design pattern is a general pub/sub concept." },
        { text: "Using setInterval to poll for state changes",                                                                                 isCorrect: false, rationale: "Polling is an anti-pattern. Observer is push-based — the subject notifies observers when changes occur." },
      ],
    },
    {
      id: "jsa13",
      question: "What is currying in JavaScript?",
      hint: "Transforming a multi-argument function into a chain of single-argument functions.",
      answerOptions: [
        { text: "Converting f(a, b, c) into f(a)(b)(c) — each call returns a new function until all arguments are supplied", isCorrect: true,  rationale: "const add = a => b => a + b; add(1)(2) → 3. Enables partial application and point-free composition." },
        { text: "Wrapping a function to cache its return value",                                                            isCorrect: false, rationale: "Caching is memoization. Currying is about transforming argument structure." },
        { text: "Binding 'this' permanently to a function",                                                                 isCorrect: false, rationale: "Binding 'this' uses bind(). Currying is about sequential single-argument application." },
        { text: "A design pattern specific to React for composing components",                                              isCorrect: false, rationale: "Currying is a general functional programming concept, not React-specific." },
      ],
    },
    {
      id: "jsa14",
      question: "What is function composition in JavaScript?",
      hint: "Combining functions so output of one feeds into the next.",
      answerOptions: [
        { text: "Combining f and g into a new function where compose(f,g)(x) = f(g(x)) — applying functions in sequence", isCorrect: true,  rationale: "const compose = (...fns) => x => fns.reduceRight((v,f) => f(v), x). Enables pipelines of pure transformations." },
        { text: "Writing a function that contains other functions as parameters",                                          isCorrect: false, rationale: "Higher-order functions take functions as params. Composition specifically chains output→input." },
        { text: "Using async/await to sequence asynchronous operations",                                                  isCorrect: false, rationale: "Async sequencing is about Promises. Function composition is a synchronous functional programming technique." },
        { text: "Creating a class by combining multiple other classes",                                                   isCorrect: false, rationale: "That's mixins or multiple inheritance. Composition here means mathematical function chaining." },
      ],
    },
    {
      id: "jsa15",
      question: "What is 'prototype-based inheritance' as opposed to 'class-based'?",
      hint: "Objects inherit directly from other objects, not from class blueprints.",
      answerOptions: [
        { text: "Objects directly inherit from other objects via the [[Prototype]] link — classes are syntactic sugar over this mechanism", isCorrect: true,  rationale: "In JS: Object.create(proto) sets up the link. Classes compile to constructor functions + prototype chains. No separate 'class' entity exists at runtime." },
        { text: "Prototypal inheritance is slower because it checks more prototype links",                                               isCorrect: false, rationale: "Modern JS engines optimize prototype lookup. Performance is not the distinguishing concept." },
        { text: "Class-based inheritance is the original JavaScript design",                                                            isCorrect: false, rationale: "JavaScript was designed around prototypes from the start. Classes were added in ES6 as sugar." },
        { text: "Prototypal inheritance is only achievable with Object.create()",                                                       isCorrect: false, rationale: "Prototype links are established by many means: Object.create, constructor functions, classes. All result in prototype chains." },
      ],
    },
    {
      id: "jsa16",
      question: "What is 'hasOwnProperty' and when should you use it over 'in'?",
      hint: "It distinguishes own properties from inherited ones.",
      answerOptions: [
        { text: "obj.hasOwnProperty(key) returns true only if the property is directly on obj — 'in' also returns true for inherited properties", isCorrect: true,  rationale: "Use hasOwnProperty when iterating with for...in to skip prototype properties. Or use Object.hasOwn(obj, key) (ES2022)." },
        { text: "hasOwnProperty is more performant than 'in' and should always replace it",                                                       isCorrect: false, rationale: "They serve different purposes. 'in' intentionally checks the whole chain. Use each where appropriate." },
        { text: "hasOwnProperty checks whether the value was set by the current file",                                                            isCorrect: false, rationale: "It checks whether the property is on the object itself vs inherited from a prototype. Origin file is irrelevant." },
        { text: "Identical to checking === undefined: obj.key === undefined",                                                                     isCorrect: false, rationale: "obj.key could be undefined but still be a defined property. hasOwnProperty correctly checks property existence." },
      ],
    },
    {
      id: "jsa17",
      question: "What is the 'revealing module pattern'?",
      hint: "Like the module pattern, but you define everything privately then expose select pieces.",
      answerOptions: [
        { text: "An IIFE where all functions are defined privately then returned in an object that 'reveals' only the public API", isCorrect: true,  rationale: "const mod = (() => { const priv=()=>{}; const pub=()=>priv(); return {pub}; })(); — clear separation of public vs private." },
        { text: "A pattern for revealing type information at runtime via typeof",                                                 isCorrect: false, rationale: "Type checking is separate. The revealing module pattern is about controlled API exposure through closures." },
        { text: "Using ES module export to expose only named exports",                                                           isCorrect: false, rationale: "ES modules do achieve the same goal, but the revealing module pattern predates ES modules and uses closures." },
        { text: "A React pattern for revealing component internals to parent components",                                        isCorrect: false, rationale: "React uses forwardRef or context for parent access. The revealing module is a general JS encapsulation pattern." },
      ],
    },
    {
      id: "jsa18",
      question: "What is tail call optimization (TCO) and does JavaScript support it?",
      hint: "The spec supports it, but implementation is spotty.",
      answerOptions: [
        { text: "An optimization where recursive calls in tail position reuse the current stack frame — ES6 mandates it but only Safari implements it", isCorrect: true,  rationale: "TCO prevents stack overflow for deep recursion. In practice, use trampolining or iterative solutions in V8/Node.js." },
        { text: "Optimizing the last statement in every function for speed",                                                                          isCorrect: false, rationale: "TCO specifically refers to recursive tail calls, not the last statement generally." },
        { text: "Fully supported in V8 (Chrome/Node.js) since ES6",                                                                                  isCorrect: false, rationale: "V8 explicitly does not implement TCO. Only JavaScriptCore (Safari) supports it." },
        { text: "A JavaScript engine feature that parallelizes independent function calls",                                                           isCorrect: false, rationale: "Parallelism is separate. TCO is about reusing stack frames for recursive tail calls." },
      ],
    },
    {
      id: "jsa19",
      question: "What is a 'tagged template literal' in JavaScript?",
      hint: "A function processes the template string parts.",
      answerOptions: [
        { text: "A tag function called before the template — receives string parts and interpolated values, enabling custom string processing", isCorrect: true,  rationale: "fn`Hello ${name}!` calls fn(['Hello ', '!'], name). Used for SQL sanitization, i18n, styled-components in React." },
        { text: "A template literal with an HTML tag inside it",                                                                              isCorrect: false, rationale: "HTML inside template literals is just a string. Tagged templates are about function-based processing." },
        { text: "Marking a string as immutable at the call site",                                                                             isCorrect: false, rationale: "Tagged templates don't affect mutability. They transform the string via a function." },
        { text: "A TypeScript feature for type-annotated template strings",                                                                   isCorrect: false, rationale: "Tagged template literals are standard JavaScript, not TypeScript-specific." },
      ],
    },
    {
      id: "jsa20",
      question: "What is the difference between deep copy and shallow copy in JavaScript?",
      hint: "Nested objects are either shared or cloned.",
      answerOptions: [
        { text: "A shallow copy copies only top-level properties; nested objects are still shared. A deep copy recursively clones everything.", isCorrect: true,  rationale: "{...obj} and Object.assign() are shallow. structuredClone() (ES2022) does deep copy. JSON.parse(JSON.stringify()) works but loses non-JSON types." },
        { text: "Deep copy is always slower and should be avoided",                                                                           isCorrect: false, rationale: "Deep copy IS slower but is necessary when you need full independence. Choose based on need." },
        { text: "Shallow copy is only available for arrays, not plain objects",                                                               isCorrect: false, rationale: "Both arrays and plain objects can be shallow-copied with spread (...). The same limitation applies to both." },
        { text: "JSON.parse(JSON.stringify(x)) always produces a perfect deep copy",                                                         isCorrect: false, rationale: "It fails for: undefined, functions, Dates (becomes string), Maps, Sets, circular references." },
      ],
    },
    {
      id: "jsa21",
      question: "What is 'trampolining' used for in JavaScript?",
      hint: "It converts deep recursion into a loop.",
      answerOptions: [
        { text: "A technique to execute deeply recursive functions iteratively, avoiding stack overflow by returning thunks that are called in a loop", isCorrect: true,  rationale: "function trampoline(fn) { let r = fn; while(typeof r === 'function') r = r(); return r; } — enables O(1) stack recursion." },
        { text: "A browser animation technique that bounces elements",                                                                               isCorrect: false, rationale: "Animations use CSS or requestAnimationFrame. Trampolining is a functional programming technique for recursion." },
        { text: "Caching the results of recursive function calls",                                                                                   isCorrect: false, rationale: "Caching is memoization. Trampolining converts recursion to iteration to avoid stack overflow." },
        { text: "A testing technique that bounces function calls between stubs",                                                                     isCorrect: false, rationale: "Stub bouncing is not a standard pattern. Trampolining is specifically about recursive depth management." },
      ],
    },
    {
      id: "jsa22",
      question: "What is a 'functor' in the JavaScript functional programming context?",
      hint: "Something you can map over.",
      answerOptions: [
        { text: "An object implementing .map() that applies a function to its contained value — Arrays are the most common JS functor", isCorrect: true,  rationale: "[1,2,3].map(f) is a functor. Promises have .then() (similar). Functors obey identity and composition laws." },
        { text: "A function that creates other functions (factory function)",                                                         isCorrect: false, rationale: "A function factory is a higher-order function. A functor is specifically about the .map() abstraction over wrapped values." },
        { text: "A C++ concept that doesn't apply to JavaScript",                                                                    isCorrect: false, rationale: "C++ functors are callable objects. FP functors are about mappable containers. Both terms exist but differ." },
        { text: "A function with no side effects",                                                                                   isCorrect: false, rationale: "Side-effect-free functions are 'pure functions'. Functors are about the map abstraction." },
      ],
    },
    {
      id: "jsa23",
      question: "What is structural vs nominal typing and which does JavaScript use?",
      hint: "JS doesn't check type names.",
      answerOptions: [
        { text: "Structural typing: compatibility based on shape (present properties/methods). JavaScript uses structural typing by nature — no type names checked at runtime", isCorrect: true,  rationale: "Duck typing IS structural typing. If it has the right shape, it's compatible. TypeScript's type system is also structural." },
        { text: "JavaScript uses nominal typing — type names must match explicitly",                                                                                          isCorrect: false, rationale: "Nominal typing (Java, C#) requires explicit type declarations. JS checks shape/behavior, not type names." },
        { text: "JavaScript uses dynamic typing which is unrelated to structural/nominal concepts",                                                                          isCorrect: false, rationale: "Dynamic typing is about when types are checked. Structural vs nominal is about HOW compatibility is determined. Both apply to JS." },
        { text: "Structural typing only applies to TypeScript interfaces, not JavaScript",                                                                                   isCorrect: false, rationale: "Plain JavaScript inherently uses structural typing at runtime. TypeScript formalizes it statically." },
      ],
    },
    {
      id: "jsa24",
      question: "What is 'monkey patching' in JavaScript and why is it risky?",
      hint: "Modifying things you don't own.",
      answerOptions: [
        { text: "Adding or replacing methods on existing objects/prototypes you don't own (like Array.prototype) — risky because it can conflict with future specs or other libraries", isCorrect: true,  rationale: "Array.prototype.sum = function(){...} — any code using Array gets .sum(). If the spec later adds .sum() differently, conflicts arise." },
        { text: "Adding console.log statements throughout code for debugging",                                                                                                           isCorrect: false, rationale: "Debug logging is not monkey patching. Monkey patching mutates existing built-ins or third-party objects." },
        { text: "Writing code in a way that is hard to test",                                                                                                                           isCorrect: false, rationale: "Untestable code is a different problem. Monkey patching specifically means modifying objects at runtime." },
        { text: "A performance optimization that precomputes prototype lookups",                                                                                                        isCorrect: false, rationale: "Prototype lookup optimization is done by engines. Monkey patching is about mutating existing prototypes." },
      ],
    },
    {
      id: "jsa25",
      question: "What is 'lazy evaluation' and how is it implemented in JavaScript?",
      hint: "Compute only when needed.",
      answerOptions: [
        { text: "Deferring computation until the value is actually needed — implemented via generators, getters, or thunks (functions wrapping a value)", isCorrect: true,  rationale: "get expensiveValue() { return compute(); } — computed on access. Generators yield lazily. Thunks: const lazy = () => compute(); lazy()." },
        { text: "Using Promise.all to batch asynchronous operations together",                                                                           isCorrect: false, rationale: "Batching is about grouping async work. Lazy evaluation is about deferring computation until needed." },
        { text: "Setting variable values at the bottom of a file instead of the top",                                                                    isCorrect: false, rationale: "Declaration placement is about hoisting, not lazy evaluation. Lazy evaluation defers computation." },
        { text: "A V8 engine optimization applied automatically to all functions",                                                                       isCorrect: false, rationale: "V8 does optimize code paths but 'lazy evaluation' as a pattern must be deliberately implemented." },
      ],
    },

    // ── SECTION 2: Async, Concurrency & Testing (jsa26–jsa50) ───────────────

    {
      id: "jsa26",
      question: "What is the microtask queue vs the macrotask (task) queue in the event loop?",
      hint: "Promises vs setTimeout — one has priority.",
      answerOptions: [
        { text: "Microtasks (Promises, queueMicrotask) run after the current task before the next macrotask — giving them higher priority than setTimeout callbacks", isCorrect: true,  rationale: "Promise.resolve().then(fn) runs before setTimeout(fn, 0). All microtasks drain before the next macrotask starts." },
        { text: "They are the same queue — both have equal priority",                                                                                               isCorrect: false, rationale: "Microtasks run before the next macrotask. They have different queues and different priorities." },
        { text: "Macrotasks run first; microtasks run after all macrotasks complete",                                                                               isCorrect: false, rationale: "Microtasks run BEFORE the next macrotask. After every macrotask, the microtask queue is fully drained." },
        { text: "Microtasks only exist in Node.js; browsers only have the macrotask queue",                                                                        isCorrect: false, rationale: "Both queues exist in browsers and Node.js. Promises create microtasks in all environments." },
      ],
    },
    {
      id: "jsa27",
      question: "What is Promise.all() and what happens if one Promise rejects?",
      hint: "It's all-or-nothing.",
      answerOptions: [
        { text: "Runs all Promises concurrently and resolves with an array of results — if ANY rejects, Promise.all immediately rejects with that reason", isCorrect: true,  rationale: "The fail-fast behavior is important. Use Promise.allSettled() to get results regardless of individual failures." },
        { text: "Runs Promises sequentially and resolves after the last one",                                                                             isCorrect: false, rationale: "Promise.all runs concurrently. For sequential, chain .then() calls or use for...of with await." },
        { text: "Ignores rejected Promises and resolves with only the successful results",                                                               isCorrect: false, rationale: "That's Promise.allSettled(). Promise.all rejects immediately on first rejection." },
        { text: "Resolves with the first Promise to fulfill",                                                                                            isCorrect: false, rationale: "That's Promise.any(). Promise.all waits for ALL to fulfill." },
      ],
    },
    {
      id: "jsa28",
      question: "What is Promise.allSettled() and when would you use it over Promise.all()?",
      hint: "You want results even when some fail.",
      answerOptions: [
        { text: "Waits for all Promises to settle (fulfill or reject) and resolves with an array of {status, value/reason} objects — never rejects", isCorrect: true,  rationale: "Use allSettled when you need all results regardless of failures, e.g. batch processing where partial success is acceptable." },
        { text: "Identical to Promise.all but with better performance",                                                                              isCorrect: false, rationale: "allSettled has different behavior, not just performance. It waits for all to settle regardless of rejections." },
        { text: "Rejects if more than half of the Promises fail",                                                                                    isCorrect: false, rationale: "allSettled never rejects. It resolves with status information for every Promise, fulfilled or rejected." },
        { text: "Only available in Node.js, not in browsers",                                                                                        isCorrect: false, rationale: "Promise.allSettled is a standard ES2020 feature available in modern browsers and Node.js." },
      ],
    },
    {
      id: "jsa29",
      question: "What is Promise.race() and what is it useful for?",
      hint: "The fastest Promise wins.",
      answerOptions: [
        { text: "Resolves or rejects with the first Promise to settle — useful for implementing timeouts", isCorrect: true,  rationale: "Promise.race([fetch(url), timeout(5000)]) — if timeout settles first, the fetch result is ignored. First to finish (fulfilled OR rejected) wins." },
        { text: "Runs Promises in parallel and resolves when the majority complete",                       isCorrect: false, rationale: "There's no majority-based Promise combinator. race() settles as soon as the first one does." },
        { text: "Returns all Promises ordered by completion time",                                         isCorrect: false, rationale: "race() returns only the first settled result. For ordered results, use Promise.all() with timestamps." },
        { text: "Throws if two Promises resolve at exactly the same time",                                 isCorrect: false, rationale: "Simultaneous resolution doesn't cause errors. JavaScript is single-threaded — one 'wins' in the microtask queue." },
      ],
    },
    {
      id: "jsa30",
      question: "What is Promise.any() and how does it differ from Promise.race()?",
      hint: "any() ignores rejections; race() doesn't.",
      answerOptions: [
        { text: "Promise.any() resolves with the first FULFILLED Promise, ignoring rejections — race() settles with the first to settle (fulfilled OR rejected)", isCorrect: true,  rationale: "Promise.any([p1_reject, p2_resolve]) → resolves with p2. race() would have rejected immediately with p1's reason." },
        { text: "They are identical",                                                                                                                            isCorrect: false, rationale: "race() settles with the first to settle regardless of outcome. any() waits for the first fulfillment." },
        { text: "Promise.any() only works with arrays of exactly 2 Promises",                                                                                    isCorrect: false, rationale: "Promise.any() works with any iterable of Promises, any length." },
        { text: "Promise.any() rejects if more than half the Promises reject",                                                                                   isCorrect: false, rationale: "Promise.any() only rejects with AggregateError if ALL Promises reject." },
      ],
    },
    {
      id: "jsa31",
      question: "What is an AbortController and how is it used with fetch?",
      hint: "It lets you cancel an in-flight request.",
      answerOptions: [
        { text: "AbortController creates an AbortSignal that can be passed to fetch — calling controller.abort() cancels the request", isCorrect: true,  rationale: "const ac = new AbortController(); fetch(url, {signal: ac.signal}); ac.abort(); — fetch rejects with AbortError." },
        { text: "A way to stop all JavaScript execution when a fetch fails",                                                          isCorrect: false, rationale: "AbortController cancels specific requests. It doesn't halt JS execution." },
        { text: "Only available in Node.js — browsers use XHR abort instead",                                                        isCorrect: false, rationale: "AbortController is a Web API available in modern browsers and Node.js 15+." },
        { text: "Automatically retries the fetch request on network failure",                                                         isCorrect: false, rationale: "AbortController cancels requests. Retry logic must be implemented manually." },
      ],
    },
    {
      id: "jsa32",
      question: "What is a Web Worker and how does it differ from async/await?",
      hint: "True parallelism vs cooperative multitasking.",
      answerOptions: [
        { text: "Web Workers run scripts in a separate thread with true parallelism — async/await is still single-threaded, only yielding during I/O waits", isCorrect: true,  rationale: "Workers are for CPU-intensive tasks (image processing, large calculations) that would block the UI thread." },
        { text: "They are equivalent — both prevent the main thread from blocking",                                                                          isCorrect: false, rationale: "async/await only frees the thread during async I/O. Workers run truly in parallel on separate threads." },
        { text: "Web Workers can directly update the DOM",                                                                                                  isCorrect: false, rationale: "Workers cannot access the DOM. They communicate with the main thread via postMessage." },
        { text: "Web Workers are deprecated in favor of async/await",                                                                                       isCorrect: false, rationale: "Web Workers are actively used for CPU-heavy tasks. async/await is for async I/O. They solve different problems." },
      ],
    },
    {
      id: "jsa33",
      question: "What is the difference between 'throw new Error()' and 'Promise.reject()'?",
      hint: "One is synchronous; the other is asynchronous.",
      answerOptions: [
        { text: "throw new Error() synchronously propagates to a try/catch; Promise.reject() creates a rejected Promise that propagates to .catch() or try/catch with await", isCorrect: true,  rationale: "In async functions, both patterns work with try/catch. In non-async code, you need .catch() for rejected Promises." },
        { text: "They are interchangeable in async functions",                                                                                                                isCorrect: false, rationale: "In async functions, throw works and is equivalent to returning a rejected Promise. But outside async functions they differ." },
        { text: "Promise.reject() is always preferred over throw inside async functions",                                                                                     isCorrect: false, rationale: "throw is idiomatic inside async functions. Both produce rejected Promises — throw is cleaner." },
        { text: "throw new Error() can only be caught by the nearest enclosing try/catch",                                                                                   isCorrect: false, rationale: "Errors propagate up the call stack until caught. They're not limited to the nearest try/catch." },
      ],
    },
    {
      id: "jsa34",
      question: "What is Jest and what makes it popular for JavaScript testing?",
      hint: "Batteries-included test framework from Meta.",
      answerOptions: [
        { text: "A JavaScript test framework with built-in test runner, assertion library, mocking, coverage, and snapshot testing — zero config by default", isCorrect: true,  rationale: "describe/test/expect API. jest.fn() for mocks. jest --coverage. Snapshot tests for UI components. Widely used with React." },
        { text: "A browser automation tool for end-to-end testing",                                                                                          isCorrect: false, rationale: "Browser automation uses Playwright or Cypress. Jest is a unit/integration test framework." },
        { text: "A TypeScript-only testing framework",                                                                                                       isCorrect: false, rationale: "Jest works with plain JavaScript and TypeScript. ts-jest or Babel transforms add TS support." },
        { text: "A testing library that only works with React components",                                                                                   isCorrect: false, rationale: "Jest is framework-agnostic. It tests any JavaScript code — Node.js, React, Vue, vanilla JS." },
      ],
    },
    {
      id: "jsa35",
      question: "What does jest.fn() create and what can you assert on it?",
      hint: "A function that tracks its own calls.",
      answerOptions: [
        { text: "A mock function that records all calls, arguments, and return values — enabling assertions on how it was called", isCorrect: true,  rationale: "const fn = jest.fn(); fn(1,2); expect(fn).toHaveBeenCalledWith(1,2); expect(fn).toHaveBeenCalledTimes(1)." },
        { text: "A function that runs faster than a real implementation",                                                        isCorrect: false, rationale: "jest.fn() stubs behavior for testing purposes, not for performance." },
        { text: "Only works for async functions",                                                                               isCorrect: false, rationale: "jest.fn() works for any function. mockResolvedValue() makes it async." },
        { text: "Permanently replaces the original function in the module",                                                     isCorrect: false, rationale: "jest.fn() creates a new mock. jest.spyOn + jest.restoreAllMocks manages cleanup of replaced functions." },
      ],
    },
    {
      id: "jsa36",
      question: "What is jest.spyOn() and how does it differ from jest.fn()?",
      hint: "It wraps an existing method rather than creating a new one.",
      answerOptions: [
        { text: "jest.spyOn(obj, 'method') replaces obj.method with a spy that tracks calls — the original can still be called or mocked", isCorrect: true,  rationale: "spyOn tracks calls to existing methods. jest.fn() creates a standalone mock from scratch. spyOn can restore the original with mockRestore()." },
        { text: "jest.spyOn is only for class instances, not plain objects",                                                              isCorrect: false, rationale: "spyOn works on any object's method — instances, plain objects, modules." },
        { text: "jest.spyOn permanently modifies the module with no way to restore",                                                      isCorrect: false, rationale: "jest.restoreAllMocks() or spy.mockRestore() restores the original implementation." },
        { text: "jest.spyOn is deprecated — use jest.fn() exclusively",                                                                  isCorrect: false, rationale: "Both are actively used. spyOn is preferred when you want to observe/modify an existing method." },
      ],
    },
    {
      id: "jsa37",
      question: "What is snapshot testing in Jest?",
      hint: "It captures output once, then checks it hasn't changed.",
      answerOptions: [
        { text: "The first run saves the serialized output; subsequent runs compare against the saved snapshot — failures indicate unexpected changes", isCorrect: true,  rationale: "expect(component).toMatchSnapshot(). Useful for React component render output, but can become brittle if overused." },
        { text: "Taking a screenshot of the browser UI and comparing pixels",                                                                        isCorrect: false, rationale: "Visual regression testing uses tools like Percy or Chromatic. Jest snapshots are serialized JavaScript values." },
        { text: "A way to test that database records match expected values",                                                                         isCorrect: false, rationale: "DB testing uses real DB assertions. Jest snapshots compare serialized JavaScript output." },
        { text: "Only works with React components — other values can't be snapshotted",                                                             isCorrect: false, rationale: "Any serializable value can be snapshotted: objects, arrays, strings. React components are a common use case." },
      ],
    },
    {
      id: "jsa38",
      question: "What is Vitest and why is it gaining adoption over Jest?",
      hint: "It's the Vite-native test runner.",
      answerOptions: [
        { text: "A Jest-compatible test framework powered by Vite — faster by natively supporting ESM and TypeScript without Babel transformation", isCorrect: true,  rationale: "Vitest uses the same Vite config, supports ESM/TS natively, and has a Jest-compatible API. Minimal setup in Vite projects." },
        { text: "A browser-based testing tool for end-to-end tests",                                                                               isCorrect: false, rationale: "Vitest is a unit/integration test runner. Playwright/Cypress handle end-to-end." },
        { text: "A replacement for ESLint that tests code style",                                                                                  isCorrect: false, rationale: "Vitest runs test suites. ESLint is a code linter. They are unrelated tools." },
        { text: "Only for testing Vite plugins — not general application code",                                                                    isCorrect: false, rationale: "Vitest is general-purpose. It's optimized for Vite projects but tests any JavaScript/TypeScript code." },
      ],
    },
    {
      id: "jsa39",
      question: "What does Testing Library (@testing-library/react) emphasize?",
      hint: "Test behavior, not implementation.",
      answerOptions: [
        { text: "Testing components as users interact with them — querying by accessible roles and text, not by internal implementation details", isCorrect: true,  rationale: "getByRole('button', {name: 'Submit'}) vs querySelector('.btn'). If internal implementation changes but behavior stays, tests still pass." },
        { text: "Unit testing every internal method of a component",                                                                           isCorrect: false, rationale: "Testing implementation details makes tests brittle. Testing Library guides you to test observable behavior." },
        { text: "Rendering components in a real browser for testing",                                                                          isCorrect: false, rationale: "Testing Library renders in jsdom (a virtual DOM). Playwright/Cypress use real browsers." },
        { text: "Only useful for testing components without any props",                                                                        isCorrect: false, rationale: "Testing Library works with any component setup — with or without props, context, etc." },
      ],
    },
    {
      id: "jsa40",
      question: "What is Playwright and how does it differ from Jest?",
      hint: "One is for end-to-end; the other is for unit tests.",
      answerOptions: [
        { text: "Playwright automates real browsers for end-to-end testing — Jest runs unit/integration tests in a virtual JS environment", isCorrect: true,  rationale: "Playwright clicks buttons, fills forms, and asserts on real browser behavior. Jest tests isolated code units." },
        { text: "Playwright replaces Jest in modern projects",                                                                             isCorrect: false, rationale: "They serve different purposes. Most projects use both: Jest for units, Playwright for E2E." },
        { text: "Playwright is browser-only; Jest works for Node.js and browsers",                                                        isCorrect: false, rationale: "Jest runs in Node.js (jsdom). Playwright automates real browsers. Jest doesn't test in real browsers by default." },
        { text: "Playwright only tests Chrome",                                                                                           isCorrect: false, rationale: "Playwright supports Chromium, Firefox, and WebKit (Safari). That's a key advantage over Puppeteer." },
      ],
    },
    {
      id: "jsa41",
      question: "What is code coverage and what does 100% coverage guarantee?",
      hint: "Coverage measures lines executed — not correctness.",
      answerOptions: [
        { text: "Coverage measures which code lines were executed by tests — 100% coverage means all lines ran but does NOT guarantee correctness or all edge cases", isCorrect: true,  rationale: "A test can execute every line without asserting anything meaningful. Coverage is a useful minimum bar, not a quality guarantee." },
        { text: "100% coverage means the code has no bugs",                                                                                                          isCorrect: false, rationale: "Coverage only measures execution. Poor assertions can achieve 100% coverage with bugs still present." },
        { text: "Coverage is only meaningful for functions, not branches",                                                                                           isCorrect: false, rationale: "Coverage tools measure statements, branches, functions, and lines. Branch coverage is especially important." },
        { text: "Higher coverage always means slower test suites",                                                                                                   isCorrect: false, rationale: "Coverage depends on the number and quality of tests. Efficient tests can achieve high coverage quickly." },
      ],
    },
    {
      id: "jsa42",
      question: "What is Test-Driven Development (TDD) in JavaScript?",
      hint: "Red → Green → Refactor.",
      answerOptions: [
        { text: "Writing a failing test first, then writing minimal code to pass it, then refactoring — enforcing specification before implementation", isCorrect: true,  rationale: "TDD improves design and catches regressions early. Frameworks like Jest make the cycle fast with watch mode." },
        { text: "Writing tests after all features are complete to document behavior",                                                                  isCorrect: false, rationale: "Post-hoc tests are 'test-after'. TDD strictly requires writing the test BEFORE the implementation." },
        { text: "Running tests only before deployment, not during development",                                                                        isCorrect: false, rationale: "TDD is a development practice requiring continuous test execution. Watch mode (jest --watch) supports this." },
        { text: "A testing philosophy that requires 100% code coverage",                                                                              isCorrect: false, rationale: "TDD is about the order of writing code. It doesn't mandate a specific coverage target." },
      ],
    },
    {
      id: "jsa43",
      question: "What is module mocking in Jest with jest.mock()?",
      hint: "Replace an entire module's exports for testing.",
      answerOptions: [
        { text: "jest.mock('./module') automatically replaces all exports with jest.fn() mocks — the entire module is substituted in tests that import it", isCorrect: true,  rationale: "jest.mock('../api') makes all functions from that module into mocks. Use jest.unmock() or manual factory functions for partial mocks." },
        { text: "Creates a copy of the module that runs in a separate process",                                                                           isCorrect: false, rationale: "jest.mock() replaces module exports in the same test process. No separate process involved." },
        { text: "Only works for local modules — not node_modules packages",                                                                              isCorrect: false, rationale: "jest.mock() works for both local modules and node_modules packages." },
        { text: "Automatically undoes itself after each test file",                                                                                      isCorrect: false, rationale: "Module mocks persist within the test file. Add jest.resetModules() or use afterEach cleanup as needed." },
      ],
    },
    {
      id: "jsa44",
      question: "What does async testing in Jest require?",
      hint: "Jest needs to know when async work is done.",
      answerOptions: [
        { text: "Either return a Promise, use async/await in the test function, or call done() callback — otherwise Jest won't wait for async operations", isCorrect: true,  rationale: "test('it works', async () => { const result = await fn(); expect(result).toBe('x'); }); — Jest awaits the returned Promise." },
        { text: "Wrapping the async call in a setTimeout",                                                                                              isCorrect: false, rationale: "setTimeout doesn't reliably wait for async work in Jest. Use async/await or return Promises." },
        { text: "Using a special asyncTest() function instead of test()",                                                                               isCorrect: false, rationale: "The regular test() function handles async by returning a Promise or using async/await." },
        { text: "All Jest tests are synchronous — async behavior must be mocked",                                                                       isCorrect: false, rationale: "Jest supports async tests natively. You don't need to mock async behavior; you can test it directly." },
      ],
    },
    {
      id: "jsa45",
      question: "What is the purpose of beforeEach() and afterEach() in Jest?",
      hint: "Setup and teardown per test.",
      answerOptions: [
        { text: "beforeEach runs before every test in the block for setup; afterEach runs after every test for cleanup/teardown", isCorrect: true,  rationale: "Prevents test pollution by resetting state. beforeAll/afterAll run once per describe block for more expensive setup." },
        { text: "beforeEach and afterEach only run once per test file, not per test",                                           isCorrect: false, rationale: "beforeEach/afterEach run before/after EACH test. beforeAll/afterAll run once per describe block." },
        { text: "They are only needed when testing asynchronous code",                                                          isCorrect: false, rationale: "Setup/teardown is useful for any test that shares state — synchronous or async." },
        { text: "afterEach automatically resets all jest.fn() mocks",                                                          isCorrect: false, rationale: "Mocks are not auto-reset unless you configure jest.clearMocks or call jest.clearAllMocks() in afterEach." },
      ],
    },
    {
      id: "jsa46",
      question: "What is the difference between unit, integration, and end-to-end tests?",
      hint: "Scope and isolation differ across the testing pyramid.",
      answerOptions: [
        { text: "Unit: tests one function/class in isolation. Integration: tests how multiple units work together. E2E: tests the full app through real UI interactions", isCorrect: true,  rationale: "Unit: fast, isolated. Integration: catches interface mismatches. E2E: catches real-world failures but slow. The testing pyramid suggests mostly units." },
        { text: "They are terms for the same concept — just different names",                                                                                          isCorrect: false, rationale: "They differ in scope, speed, and what they test. Unit tests are smallest/fastest; E2E are broadest/slowest." },
        { text: "E2E tests are always preferred because they test the most code",                                                                                      isCorrect: false, rationale: "E2E tests are slow and brittle. The testing pyramid recommends mostly unit tests with fewer E2E tests." },
        { text: "Integration tests only involve database connections",                                                                                                 isCorrect: false, rationale: "Integration tests can involve any combination of modules. DB integration is one kind but not the only." },
      ],
    },
    {
      id: "jsa47",
      question: "What is 'test isolation' and why does it matter?",
      hint: "Tests should not affect each other.",
      answerOptions: [
        { text: "Each test should be independent — shared state, mocks not cleaned up, or DB records from one test shouldn't affect another", isCorrect: true,  rationale: "Non-isolated tests produce flaky results when run in different orders. Use beforeEach to reset state and mock cleanup." },
        { text: "Isolation means each test runs in a separate process",                                                                      isCorrect: false, rationale: "Isolation is about state independence, not separate processes. Jest runs tests in the same process by default." },
        { text: "Only needed for tests that access the file system",                                                                         isCorrect: false, rationale: "Isolation is needed whenever shared mutable state is involved — timers, globals, module state, DOM." },
        { text: "Isolation reduces test coverage",                                                                                           isCorrect: false, rationale: "Isolation improves reliability without reducing coverage." },
      ],
    },
    {
      id: "jsa48",
      question: "What is property-based testing and which JavaScript library supports it?",
      hint: "Generate random inputs to find edge cases automatically.",
      answerOptions: [
        { text: "Testing by generating many random inputs according to a strategy — fast-check is the main JavaScript library", isCorrect: true,  rationale: "fast-check's fc.property(fc.integer(), n => myFn(n) >= 0) generates hundreds of integers including edge cases." },
        { text: "Testing that class properties are correctly initialized",                                                       isCorrect: false, rationale: "Property initialization testing is just unit testing. Property-based testing is about random input generation." },
        { text: "A Jest plugin that auto-generates tests from TypeScript types",                                                 isCorrect: false, rationale: "fast-check and similar libraries generate test inputs based on strategies. Type-based generation is a separate concept." },
        { text: "Only applicable to functional code without side effects",                                                      isCorrect: false, rationale: "Property-based testing can test any function. It's especially powerful for pure functions but not limited to them." },
      ],
    },
    {
      id: "jsa49",
      question: "What is 'test doubles' as a concept, and how do mocks differ from stubs?",
      hint: "Stubs provide data; mocks also verify behavior.",
      answerOptions: [
        { text: "Test doubles replace real dependencies. Stubs return predetermined data; mocks additionally assert how they were called", isCorrect: true,  rationale: "Stub: returns {user: 'Alice'} for any input. Mock: also asserts db.find() was called with the right args. Spies are a type of mock." },
        { text: "Mocks and stubs are identical — the terms are interchangeable",                                                        isCorrect: false, rationale: "Martin Fowler's taxonomy distinguishes them. Stubs: data providers. Mocks: behavior verifiers. Knowing the difference improves test design." },
        { text: "Mocks are only for async functions; stubs are for synchronous ones",                                                   isCorrect: false, rationale: "Both can be used for sync or async code. The distinction is data vs. behavior verification." },
        { text: "Test doubles only exist in statically-typed languages",                                                                isCorrect: false, rationale: "Test doubles are a general concept. JavaScript has rich mock/stub support via Jest, Sinon.js, etc." },
      ],
    },
    {
      id: "jsa50",
      question: "What is 'continuous integration' (CI) and how does it relate to testing?",
      hint: "Automatic tests on every code push.",
      answerOptions: [
        { text: "Automatically running tests on every push/pull request using services like GitHub Actions — catching failures before code is merged", isCorrect: true,  rationale: "CI pipelines run npm test, type checks, and linting. Failed checks block merges. Prevents regressions from reaching main." },
        { text: "A practice of writing all tests before writing any production code",                                                                 isCorrect: false, rationale: "Writing tests first is TDD. CI is about automatically running an existing test suite on code changes." },
        { text: "Continuously deploying to production after every commit",                                                                           isCorrect: false, rationale: "That's continuous deployment (CD). CI is about automated testing on integration — not necessarily deploying." },
        { text: "Only relevant for open-source projects with multiple contributors",                                                                  isCorrect: false, rationale: "CI benefits any project. Even solo developers catch regressions and maintain quality with CI." },
      ],
    },
  ],
};

export default jsAdvanced;
