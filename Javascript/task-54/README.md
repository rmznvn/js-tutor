# Task 54 — Audited support commands
**Main:** higher-order functions, call/apply, this. **Difficulty:** junior+ to middle.

Wrap ticket methods with an audit function that forwards the receiver and any arguments, records results, and preserves method behavior. Predict what happens when the wrapper is called without a receiver. Test default arguments, multiple calls, and detached execution.

Alternative: bind each command to the ticket once; this is simpler for one receiver, while call/apply keeps the wrapper reusable.

See [script.js](script.js) and the [full release](../../releases/2026-12-02.md).
