# Task 58 — Bounded recent-document cache
**Main:** closures, Map order, reachability and garbage collection. **Difficulty:** junior+ to middle.

Keep at most three recently opened documents, move revisits to newest, evict the oldest, and return safe newest-first snapshots. Explain that eviction removes one retained reference but does not guarantee when garbage collection runs.

Alternative: an array is simpler for tiny limits; Map gives direct id lookup and insertion order. See [script.js](script.js) and the [full release](../../releases/2026-12-07.md).
