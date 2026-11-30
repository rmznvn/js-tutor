# React Task 54 — Notification rule builder

**Main topic:** lifting state and controlled forms  
**Supporting topics:** composite duplicate checks, immutable add/remove, callbacks  
**Difficulty:** junior+

Build rules from an event and delivery channel. Prevent duplicate event/channel pairs, add valid rules immutably, remove rules, and show status and count.

Explain why form state stays in the child while the rule collection lives in the parent. Test duplicates, removal, empty state, and re-adding a removed pair.

Alternative: lift form fields to the parent when other sibling components must control them; local form state avoids unnecessary prop drilling here.

Run npm ci, npm run lint, and npm run dev. See the [complete release](../../releases/2026-11-30.md).
