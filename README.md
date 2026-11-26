# AlgoVerse

Interactive data structures and algorithms learning platform. Every animation is replayed from the real
execution of the algorithm on your input (shared step-event format), never scripted.

## Run it
No build step and no server needed.
- Open `index.html` in a browser (modular version), or
- Open `standalone/algoverse.html` (the same app in one file).

Google Fonts load from the internet; without a connection the app falls back to system fonts.
Progress, bookmarks and theme are stored in the browser's localStorage.

## Run the tests (Node 18+)
```
node tests/run-all.js
```
Tests check every sort against a reference over thousands of random inputs, AVL/Red-Black invariants,
heaps, segment/Fenwick trees, hash tables, MST weights (Prim = Kruskal), and the DP algorithms
(LCS, knapsack, coin change, edit distance, Fibonacci) against brute force.

## Structure
```
index.html              page shell
css/style.css           design system (dark-first, light theme)
js/core.js              storage, helpers
js/engines.js           algorithm engines: each returns a list of step events
js/algorithms.js        topic library: text, complexity, Python code
js/data-structures.js   30 data structures: state, operations, renderers
js/app.js               navigation, dashboard, player, quiz, compare, bookmarks, search
tests/                  Node tests
standalone/             single-file build
```
Scripts are plain (non-module) files that share one global scope, so keep the load order in `index.html`.

## What is inside
- Data structures (30): Array, Dynamic Array, Singly/Doubly/Circular Linked List, Stack, Queue, Circular Queue,
  Deque, Binary Tree, BST, AVL, Red-Black (insert/search), Max/Min Heap, Trie, Segment Tree, Fenwick Tree,
  Directed/Undirected/Weighted/Unweighted Graph, Adjacency Matrix/List, Hash Table/Map/Set,
  Collision Handling, Linear/Quadratic Probing, Chaining.
- Algorithms (24): Bubble, Selection, Insertion, Merge, Quick, Heap, Counting sort; Linear, Binary, Jump,
  Interpolation search; BFS, DFS, Dijkstra, Prim, Kruskal; Fibonacci, 0/1 Knapsack, LCS, Coin Change,
  Edit Distance; N-Queens.
- Player: play/pause, previous, next, next step (skips comparisons), restart, speed, step history.
- Tools: complexity growth chart, algorithm comparison (real operation counts), quiz, global search,
  bookmarks, topic of the day, keyboard shortcuts (Space, arrows, N, R, /), light/dark theme.

## Adding an algorithm
1. Write an engine in `js/engines.js` that returns events `{m, t, ...state}` (`t` is `c` compare, `w` change, `i` info).
2. Add its text and Python code to `js/algorithms.js` (`CODE.id`, `A.id`).
3. Add a test in `tests/`.

## Not built yet
3D laboratory, in-browser Python playground, user accounts and backend, topological sort, Bellman-Ford,
Floyd-Warshall, A*, greedy and branch-and-bound groups.
