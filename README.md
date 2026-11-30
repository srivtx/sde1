# SDE1 Prep Checklist

<img src="icons/icon-192.png" width="72" alt="SDE1 Prep logo">

**Live app: [srivtx.github.io/sde1](https://srivtx.github.io/sde1/)**

An installable study app for SDE1 (entry-level software engineer) interviews, built from
interview reports from July to November 2026.

- **162 core problems, built technique-first.** Each one is in the list because it teaches a move
  no other problem teaches (Kadane, difference arrays, cyclic sort, monotonic deque, contribution
  counting, BFS over state, topological sort with DP, regret greedy, 0/1 vs unbounded knapsack,
  MST, DFS three-colour cycles, weighted job scheduling, maximise-the-minimum search, concurrency, and more). The technique is shown under every problem.
- **16 skill blocks** in learning order, plus **12 stretch algorithms** (KMP, Fenwick tree, 0-1 BFS,
  Tarjan's bridges, Floyd-Warshall, interval DP, bitmask BFS, skyline sweep) for later.
- **41 Key problems.** Each one unlocks a whole pattern, and its card lists the problems it unlocks.
- **A Learn page for every problem**: a first-principles explanation, a beginner-friendly Python
  solution (every one tested), and time and space complexity.
- **A separate Quiz tab**: one question at a time with shuffled answers, quizzing the problems you've
  ticked, every problem, or one block, then a list of cards to review.
- **Parallel tracks**: foundations, LLD builds, CS fundamentals, system design basics,
  behavioral (STAR) stories, and interview readiness.
- **Works offline** once installed. Your ticks are saved on your device.

## Install it

- **Android (Chrome):** open the link, tap the menu, then **Install app**.
- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.
- **Laptop (Chrome or Edge):** click **Install app** at the top of the page, or the install icon at the
  right end of the address bar. It opens in its own window with its own icon, like a normal app.

## Updating

Change any file, then bump `VERSION` in `sw.js` (for example `sde1-prep-v2`) so installed
copies pick up the change.

## Files

| File | What it is |
|---|---|
| `index.html` | The app: checklist and Learn views |
| `learn-a.js`, `learn-b.js` | Lessons, solutions and quizzes |
| `manifest.webmanifest` | App name, colours and icons for installing |
| `sw.js` | Service worker for offline use |
| `icons/` | App icons |
