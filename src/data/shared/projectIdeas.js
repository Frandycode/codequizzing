// ─────────────────────────────────────────────────────────────────────────────
//  PROJECT IDEAS  —  Curated real-world projects per stack × level
//  Shape: { stack, color, icon, levels: [{ level, badge, tagline, projects }] }
//  Each project: { title, description, skills[], difficulty, timeEst, stretch }
// ─────────────────────────────────────────────────────────────────────────────

const projectIdeas = [
    {
    stack: "Git",
    color: "#f97316",        // orange-500
    gradientFrom: "#c2410c",
    gradientTo: "#fb923c",
    icon: "GitBranch",
    levels: [
      {
        level: "Beginner",
        badge: "🌱",
        tagline: "You understand commits, branches, and push/pull. Build a real version-controlled project.",
        projects: [
          {
            title: "Personal Portfolio with Git History",
            description: "Build your developer portfolio as a static site. Each section (About, Projects, Skills, Contact) gets its own branch and PR. Your git log should tell the story of building it.",
            skills: ["branching strategy", "meaningful commits", "merge vs squash", "tags for versions", ".gitignore"],
            difficulty: 2,
            timeEst: "Weekend project",
            stretch: "Write a CHANGELOG.md and tag each 'release' (v0.1, v1.0) with annotated tags.",
          },
          {
            title: "Collaborative Recipe Book",
            description: "Create a repo of markdown recipe files. Practice: each recipe on its own branch, PRs to merge, resolve a real merge conflict when two people edit the same file.",
            skills: ["feature branches", "pull requests", "conflict resolution", "git blame", "git log"],
            difficulty: 2,
            timeEst: "2–4 hrs",
            stretch: "Set up branch protection on main so PRs require at least one approval.",
          },
          {
            title: "Dotfiles Repository",
            description: "Version-control your shell config files (.bashrc, .gitconfig, .vimrc, etc.) in a public GitHub repo. Write an install script that symlinks them into the right places.",
            skills: ["git init", ".gitignore", "git mv", "git remote", "README best practices", "symlinks"],
            difficulty: 2,
            timeEst: "2–3 hrs",
            stretch: "Sync them across two machines to validate the install script works from a fresh clone.",
          },
          {
            title: "Open Source First PR",
            description: "Find a beginner-friendly open source project (label: good first issue). Fork it, clone it, make a real fix or improvement, and submit a genuine pull request.",
            skills: ["fork workflow", "upstream remote", "git fetch upstream", "rebase onto upstream", "PR etiquette"],
            difficulty: 3,
            timeEst: "1–4 hrs",
            stretch: "Get your PR merged and add it to your portfolio README.",
          },
        ],
      },
      {
        level: "Advanced",
        badge: "⚡",
        tagline: "You can rewrite history and debug anything. Build workflows that help teams.",
        projects: [
          {
            title: "Git Hooks Suite",
            description: "Build a shareable set of Git hooks: pre-commit (lint + format check), commit-msg (enforce conventional commits format), pre-push (run tests), post-merge (npm install if package.json changed).",
            skills: ["pre-commit/commit-msg/pre-push hooks", "regex in bash", "exit codes", "hook sharing via symlinks or Husky"],
            difficulty: 4,
            timeEst: "3–5 hrs",
            stretch: "Package them so any repo can install with a single curl | bash command.",
          },
          {
            title: "Git Alias Collection + Git Plugin",
            description: "Build a set of advanced git aliases and custom git-* commands: git standup (log since yesterday), git undo (reset HEAD~1), git sync (fetch+rebase), git whochanged <file>.",
            skills: ["git config aliases", "shell functions as git commands", "git log --format", "git rev-parse", "ORIG_HEAD"],
            difficulty: 3,
            timeEst: "2–4 hrs",
            stretch: "Publish as a Homebrew tap or npm package so others can install it.",
          },
          {
            title: "Automated Release Tool",
            description: "Script that: bumps the version in package.json/pyproject.toml, generates a CHANGELOG from conventional commit messages since the last tag, creates an annotated tag, and pushes the release.",
            skills: ["git log --format", "git tag -a", "git describe", "sed for version bump", "conventional commits parsing"],
            difficulty: 4,
            timeEst: "4–6 hrs",
            stretch: "Integrate with GitHub Releases API to create a release with the changelog as the body.",
          },
          {
            title: "Repository Audit Tool",
            description: "Script that audits a repo for: large files in history (should have used Git LFS), accidentally committed secrets (regex patterns), authors with multiple emails, and branches never merged.",
            skills: ["git log --all --full-history", "git rev-list --objects", "git cat-file", "git shortlog", "git branch --merged"],
            difficulty: 5,
            timeEst: "4–8 hrs",
            stretch: "Output a JSON report that can be consumed by a CI pipeline to fail on violations.",
          },
          {
            title: "Monorepo Package Change Detector",
            description: "In a monorepo with packages/A and packages/B, detect which packages changed between two refs and output only those package names. Used to run selective CI for affected packages only.",
            skills: ["git diff --name-only", "git merge-base", "refspecs", "path filtering", "jq integration"],
            difficulty: 4,
            timeEst: "2–3 hrs",
            stretch: "Build the dependency graph (A depends on B) so changes to B also trigger A's tests.",
          },
        ],
      },
      {
        level: "Pro",
        badge: "🔥",
        tagline: "You understand Git's internals. Build tools that extend Git itself.",
        projects: [
          {
            title: "Custom Git Merge Driver",
            description: "Write a custom merge driver for JSON config files that merges arrays by key instead of line-by-line. Register it in .gitattributes. Handle all three versions (base, ours, theirs).",
            skills: ["merge driver registration", ".gitattributes", "jq for JSON merging", "%O %A %B arguments", "exit codes for conflict signaling"],
            difficulty: 5,
            timeEst: "4–8 hrs",
            stretch: "Extend it to handle YAML config files using a Python/Node script as the driver.",
          },
          {
            title: "Repository Migration Tool",
            description: "Tool that migrates a repo from SVN/Mercurial to Git, preserving authors, branches, and tags. Rewrite author emails using a mapping file. Verify the migration via commit count comparison.",
            skills: ["git svn / git filter-repo", "author mapping files", "git fast-import", "ref inspection", "bundle for transfer"],
            difficulty: 5,
            timeEst: "8–20 hrs",
            stretch: "Set up the old repo as a read-only mirror with a cron job syncing to the new Git repo.",
          },
          {
            title: "Git Commit Graph Visualizer",
            description: "Build a CLI tool that outputs a JSON/DOT representation of a repo's commit graph for the last N commits. Pipe to graphviz or a simple browser-based D3 viewer.",
            skills: ["git cat-file -p", "git rev-list", "git log --format=%P", "parent traversal", "DOT language", "topological sort"],
            difficulty: 5,
            timeEst: "6–12 hrs",
            stretch: "Add a --bisect overlay showing which commits have been marked good/bad in a bisect session.",
          },
        ],
      },
    ],
  },

  {
    stack: "JavaScript",
    color: "#eab308",       // yellow-500
    gradientFrom: "#a16207",
    gradientTo: "#facc15",
    icon: "Code",
    levels: [
      {
        level: "Beginner",
        badge: "🌱",
        tagline: "You know functions, arrays, and DOM. Start building things people can use.",
        projects: [
          {
            title: "Habit Tracker",
            description: "Daily habit tracker where users add habits, check them off each day, and see a streak count. Persist data with localStorage.",
            skills: ["DOM manipulation", "localStorage", "date handling", "event listeners", "array methods"],
            difficulty: 2,
            timeEst: "4–6 hrs",
            stretch: "Add a weekly completion heatmap calendar view.",
          },
          {
            title: "Markdown Note App",
            description: "Note-taking app with a split-pane: markdown editor on the left, rendered HTML preview on the right. Save multiple notes with titles.",
            skills: ["contenteditable / textarea", "innerHTML", "localStorage", "marked.js library", "CSS grid"],
            difficulty: 3,
            timeEst: "4–8 hrs",
            stretch: "Add syntax highlighting for code blocks using highlight.js.",
          },
        ],
      },
      {
        level: "Advanced",
        badge: "⚡",
        tagline: "You understand async, closures, and modules. Build full-featured apps.",
        projects: [
          {
            title: "Real-time Collaborative Text Editor",
            description: "Two browser tabs editing the same document in real-time via WebSockets. Implement operational transformation or last-writer-wins for conflict resolution.",
            skills: ["WebSocket API", "operational transforms or CRDTs", "Node.js ws library", "cursor position broadcasting"],
            difficulty: 5,
            timeEst: "12–20 hrs",
            stretch: "Add presence indicators showing each user's cursor position with their name.",
          },
          {
            title: "Plugin Architecture App",
            description: "Build a note app with a plugin system: core app + plugins that extend it (word count plugin, export plugin, dark mode plugin). Plugins register via a public API.",
            skills: ["module pattern", "event emitter", "dynamic import()", "plugin registration pattern", "API design"],
            difficulty: 4,
            timeEst: "8–12 hrs",
            stretch: "Allow plugins to be loaded from external URLs (like a CDN).",
          },
        ],
      },
    ],
  },

  {
    stack: "Python",
    color: "#3b82f6",       // blue-500
    gradientFrom: "#1d4ed8",
    gradientTo: "#60a5fa",
    icon: "Zap",
    levels: [
      {
        level: "Beginner",
        badge: "🌱",
        tagline: "You know lists, dicts, and functions. Python shines at automation.",
        projects: [
          {
            title: "CSV Data Analyzer",
            description: "Script that reads any CSV, computes summary statistics per column (min, max, mean, unique count), detects likely data types, and outputs a clean report.",
            skills: ["csv module", "collections.Counter", "statistics module", "argparse", "f-strings"],
            difficulty: 2,
            timeEst: "2–3 hrs",
            stretch: "Generate matplotlib charts for numeric columns automatically.",
          },
          {
            title: "URL Shortener",
            description: "CLI and web interface (Flask) that shortens URLs using a hash, stores them in SQLite, and redirects on access. Track click counts.",
            skills: ["hashlib", "sqlite3", "Flask basics", "dict/db storage", "HTTP redirects"],
            difficulty: 3,
            timeEst: "3–5 hrs",
            stretch: "Add expiry dates to shortened URLs and a dashboard showing click analytics.",
          },
        ],
      },
      {
        level: "Pro",
        badge: "🔥",
        tagline: "You're pythonic, async-aware, and know the ecosystem deeply.",
        projects: [
          {
            title: "Async Web Scraper Framework",
            description: "Build a framework for defining scraping jobs as Python classes. Async fetching with rate limiting, retry logic, proxy rotation, and structured output (JSON/CSV).",
            skills: ["asyncio", "aiohttp", "playwright/playwright-async", "dataclasses", "tenacity retries", "semaphore rate limiting"],
            difficulty: 5,
            timeEst: "10–20 hrs",
            stretch: "Add a distributed mode using Redis as a job queue.",
          },
        ],
      },
    ],
  },

  {
    stack: "Linux",
    color: "#8b5cf6",       // violet-500
    gradientFrom: "#6d28d9",
    gradientTo: "#a78bfa",
    icon: "Server",
    levels: [
      {
        level: "Beginner",
        badge: "🌱",
        tagline: "You understand files, permissions, and the shell. The system is yours to explore.",
        projects: [
          {
            title: "Permission Audit Script",
            description: "Script that scans a directory and reports: world-writable files (risk!), SUID binaries, files with no owner, and recently modified config files. Format as a security summary.",
            skills: ["find with permission flags", "stat", "ls -l parsing", "awk", "chmod understanding"],
            difficulty: 3,
            timeEst: "2–3 hrs",
            stretch: "Compare against a known-good snapshot and alert on new SUID binaries.",
          },
        ],
      },
    ],
  },
  {
    stack: "DSA",
    color: "#5CC8DB",
    icon: "DSA",
    levels: [
      {
        level: "Beginner",
        tagline: "You know arrays and loops. Now learn to think algorithmically.",
        projects: [
          {
            title: "Sorting Visualizer",
            description: "Build a step-by-step visualizer for bubble, selection, and insertion sort. Show the array as bars and animate each comparison and swap. Run them side by side to see the difference.",
            skills: ["arrays", "nested loops", "bubble sort", "selection sort", "insertion sort"],
            difficulty: 2,
            timeEst: "3–5 hrs",
            stretch: "Add a race mode that runs all three algorithms simultaneously on the same data.",
          },
          {
            title: "Binary Search Explorer",
            description: "Build an interactive binary search tool. User inputs a sorted array and a target. Your program shows each step: mid calculation, which half is eliminated, until found or not found.",
            skills: ["binary search", "sorted arrays", "while loop", "index math", "O(log n)"],
            difficulty: 2,
            timeEst: "2–3 hrs",
            stretch: "Compare binary search vs linear search on the same data and show how many steps each takes.",
          },
          {
            title: "Anagram Checker",
            description: "Write a function that checks if two strings are anagrams. Build a command-line tool that takes two words and outputs yes/no with an explanation of the character frequency comparison.",
            skills: ["hash maps", "string traversal", "frequency counting", "O(n) thinking"],
            difficulty: 1,
            timeEst: "1–2 hrs",
            stretch: "Find all anagram groups in a list of words (e.g. ['eat','tea','tan','ate','nat','bat']).",
          },
          {
            title: "Fibonacci Analyzer",
            description: "Implement Fibonacci three ways: naive recursion, memoization, and bottom-up DP. Add a timer. Print a table comparing the execution time and call count for n=5, 10, 20, 30, 40.",
            skills: ["recursion", "memoization", "dynamic programming", "performance comparison"],
            difficulty: 2,
            timeEst: "2–3 hrs",
            stretch: "Implement the matrix exponentiation method to compute Fibonacci in O(log n).",
          },
        ],
      },
      {
        level: "Advanced",
        tagline: "Trees, stacks, and linked lists. Build data structures from scratch.",
        projects: [
          {
            title: "Binary Search Tree",
            description: "Build a BST from scratch: insert, search, delete, and all three traversals (inorder, preorder, postorder). Add a pretty-print method that displays the tree structure in the terminal.",
            skills: ["BST", "recursion", "tree traversals", "node classes", "pointers"],
            difficulty: 3,
            timeEst: "4–6 hrs",
            stretch: "Add AVL self-balancing rotation logic (LL, RR, LR, RL rotations).",
          },
          {
            title: "Expression Evaluator",
            description: "Build a stack-based calculator that evaluates infix expressions like '3 + 4 * 2'. Implement the shunting-yard algorithm to convert to postfix, then evaluate with a stack.",
            skills: ["stacks", "operator precedence", "shunting-yard", "postfix evaluation"],
            difficulty: 4,
            timeEst: "4–6 hrs",
            stretch: "Add support for parentheses, unary minus, and functions like sqrt().",
          },
          {
            title: "LRU Cache",
            description: "Implement an LRU (Least Recently Used) cache with O(1) get and put operations. Use a hash map and a doubly linked list to achieve this.",
            skills: ["hash maps", "doubly linked list", "O(1) design", "cache eviction"],
            difficulty: 4,
            timeEst: "3–5 hrs",
            stretch: "Add a TTL (time-to-live) expiration system on top of the LRU eviction policy.",
          },
        ],
      },
      {
        level: "Pro",
        tagline: "Graphs, DP, and advanced patterns. Interview-level problem solving.",
        projects: [
          {
            title: "Pathfinding Visualizer",
            description: "Build a grid-based pathfinding visualizer implementing BFS, DFS, and Dijkstra. Let the user draw walls and set start/end points. Animate the explored cells and the final path.",
            skills: ["graphs", "BFS", "DFS", "Dijkstra", "priority queue", "adjacency representation"],
            difficulty: 5,
            timeEst: "8–12 hrs",
            stretch: "Add A* (A-star) algorithm with Manhattan distance heuristic and compare with Dijkstra.",
          },
          {
            title: "DP Problem Set Solver",
            description: "Build a CLI tool that solves and explains 5 classic DP problems: 0/1 Knapsack, Longest Common Subsequence, Coin Change, Edit Distance, and Longest Increasing Subsequence. Show the full DP table.",
            skills: ["dynamic programming", "memoization", "tabulation", "2D DP tables", "optimal substructure"],
            difficulty: 5,
            timeEst: "8–12 hrs",
            stretch: "Add a 'trace back' feature that reconstructs not just the optimal value, but the actual solution items/path.",
          },
        ],
      },
    ],
  },

];

export default projectIdeas;
