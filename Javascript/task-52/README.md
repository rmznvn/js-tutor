# Task 52 — BigInt storage quota report

**Main topic:** BigInt and exact large-integer arithmetic  
**Supporting topics:** Intl.NumberFormat, validation, reduce, DOM rendering  
**Difficulty:** junior+ to middle

Prepare a storage report whose byte counts may exceed Number.MAX_SAFE_INTEGER. Validate decimal strings, total valid files with BigInt, calculate tenths of a percent without converting to Number, report invalid records, and show whether quota is exceeded.

Ask whether values can exceed safe integers and how invalid files should appear. Explain why BigInt and Number cannot be mixed. Test zero quota, invalid text, exact quota, and an over-quota total.

Alternative: a decimal library is appropriate when fractional units are required; bytes are integers, so BigInt fits this task.

See [script.js](script.js) and the [complete release](../../releases/2026-11-30.md).
