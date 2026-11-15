# SDE1 Prep Checklist

**Live app: [srivtx.github.io/sde1](https://srivtx.github.io/sde1/)**

An installable study app for SDE1 (entry-level software engineer) interviews, built from
interview reports from July to November 2026.

- **58 LeetCode problems in learning order**, grouped into 12 pattern blocks: hashing and prefix sums,
  two pointers and sliding window, stacks and linked lists, binary search, trees, heaps and intervals,
  graphs, design-a-data-structure, dynamic programming, and backtracking.
- **20 Key problems.** Each one teaches a whole pattern, and its card lists the problems it unlocks.
- **A Learn page for every problem**: a first-principles explanation, a beginner-friendly Python
  solution (tested), time and space complexity, and a two-question quiz.
- **Parallel tracks**: foundations, LLD builds, CS fundamentals, system design basics,
  behavioral (STAR) stories, and interview readiness.
- **Works offline** once installed. Your ticks are saved on your device.

## Install it

- **Android (Chrome):** open the link, tap the menu, then **Install app**.
- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.
- **Laptop (Chrome or Edge):** click the install icon at the right end of the address bar.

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
