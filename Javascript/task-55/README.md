# Task 55 — Attendee Set reconciliation
**Main:** Set modeling and operations. **Difficulty:** junior+.

Normalize registration and check-in emails, deduplicate them, and derive present, absent, and unregistered groups. Include compatible intersection/difference helpers because newer native Set operations may not exist in every target.

Test case differences, duplicates, empty sets, and unregistered check-ins. Alternative: filter arrays with includes; simpler for tiny data, slower and less expressive for repeated membership checks.

See [script.js](script.js) and the [full release](../../releases/2026-12-02.md).
