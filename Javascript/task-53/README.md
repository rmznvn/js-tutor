# Task 53 — Nested settings draft

**Main topic:** references, shallow copies, and immutable nested updates  
**Supporting topics:** spread, computed properties, forms, JSON  
**Difficulty:** confident junior+

Create an editable settings draft without changing saved nested settings. Reset the draft, update root or nested keys immutably, and preview the submitted value.

Explain accurately that JavaScript passes the object-reference value. A shallow spread copies the outer object while nested references remain shared. Test reset, repeated edits, and the shallow-copy bug.

Alternative: structuredClone handles general supported data but is unnecessary for this known two-level shape.

See [script.js](script.js) and the [complete release](../../releases/2026-11-30.md).
