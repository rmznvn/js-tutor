# React Task 66 — Conditional warranty claim form

**Difficulty:** Junior+ / early Middle  
**Main topic:** derived form validation  
**Supporting topics:** controlled fields, computed property names, conditional fields, dates, child components

## Scenario and requirements
Build a warranty eligibility form. Order numbers must match `ORD-1234`; purchase dates cannot be future or older than 365 days; issue type is required; hardware claims require a serial number; descriptions need 20 characters. Show errors after the first submit attempt and update them as the user edits.

**Done when:** one state object controls fields; one handler updates by `name`; errors are derived; the serial field is conditional; success appears only with no errors; no fake network request occurs.  
**Edge cases:** future date; exactly 365 days old; switching away from hardware; whitespace description.  
**Time:** 60–75 minutes.

## Interview hints — how to reason
- Why return an errors object instead of one boolean?
- Which error depends on another field?
- Why is validation derived instead of stored?
- What does `[name]: value` do?
- Should hiding serial number erase it automatically?

## Candidate answer
“I will store only form values and whether submission was attempted. `validateClaim` returns an errors object derived on every render, so messages update without synchronization state. A computed property updates the field whose `name` fired the event. The serial rule applies only while hardware is selected; retaining the hidden value avoids an unrelated destructive update.”

## Breakdown, mistakes, checks, alternative
Normalize the order, validate date age, apply conditional serial logic, validate trimmed description, reuse an error component, and show success only after submission. Avoid storing errors separately, comparing unparsed dates carelessly, requiring hidden fields, or claiming the demo sent data.

**Alternative:** separate state per field is explicit for small forms but duplicates handlers. One object scales better when fields share update behavior.

## Run
`npm ci && npm run dev`. The full solution is in `src/App.jsx` and the [December 14 release](../../releases/2026-12-14.md).
