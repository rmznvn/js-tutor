# React Task 61 — Product variant selector

**Difficulty:** Junior+  
**Main topic:** controlled inputs and derived state  
**Supporting topics:** reusable components, props, `find`, conditional rendering, `Intl.NumberFormat`

## Scenario and requirements
Create color and size radio groups for a product. Derive the selected variant from the two choices, show price and stock, and enable “Add to cart” only for an existing in-stock variant.

**Done when:** both groups are controlled; the variant is derived rather than stored; unavailable combinations cannot be added; changing a choice clears the success message.  
**Edge cases:** no choices; one choice; missing combination; zero stock.  
**Time:** 45–60 minutes.

## Interview hints — how to reason
- What is the minimum source state?
- Why would storing `selectedVariant` in state create synchronization risk?
- Which values belong in props for a reusable option group?
- Which expression should control the button’s `disabled` prop?

## Candidate answers
“I will store only `color`, `size`, and the temporary confirmation message. The matching variant and `canAdd` are derived during render, so they cannot become stale. The reusable group receives its value and callback from the parent, which keeps one source of truth. I will test incomplete selections, zero stock, and every valid combination.”

## Breakdown, mistakes, checks, alternative
Build the controlled `OptionGroup`, find the variant, derive availability, then render the correct status. Avoid duplicating derived values in state, using array indexes as keys, or reading a possibly null variant in the click handler.

**Alternative:** store a single `variantId`. That is simpler when the UI shows complete variants in one select. Two independent product attributes make separate source choices clearer.

## Run
`npm ci && npm run dev`. The full solution is in `src/App.jsx` and the [December 9 release](../../releases/2026-12-09.md).
