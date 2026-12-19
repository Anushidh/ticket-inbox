# WHY.md

Short answers. Refer to your own files.

## Part A — what caused each bug

1. Compact view console error: The `useState` initializer in `TicketTable` read `localStorage` at render time, guarded by `typeof window !== 'undefined'`. On the server, `window` is absent so the initializer returned `'comfortable'`. In the browser, it returned whatever was saved — `'compact'` after the user had toggled it. React compared the two trees during hydration, found them different, and threw a hydration mismatch error. The button label and table class also ended up out of sync because React bailed on reconciling the mismatched subtree. The fix is to always initialize state to `'comfortable'` (matching the server), then read `localStorage` once after hydration in a `useEffect` and apply the saved preference. `useEffect` only runs in the browser, so `localStorage` is always available inside it without any guard.
2. Quick search showing older results:
3. Status reverting after reload: Two bugs combined. First, `updateStatus` in `actions.ts` called the API but never invalidated the cache — `getTickets` uses `'use cache'` with `cacheTag('tickets')`, so on reload Next.js served the stale cached response and the old status came back. Fixed by calling `updateTag('tickets')` after the API call, which immediately expires the tag and triggers a re-render of the current route in the same response. Second, `StatusSelect` used `defaultValue` instead of `value`, making it an uncontrolled input. React sets an uncontrolled input's value once at mount and never touches it again, so even after the server re-rendered with fresh data the select's DOM value didn't update and the Status column stayed stale too. Fixed by making it a controlled input driven by `useState`, with the new status applied optimistically on change and rolled back if the server action throws.
4. Viewer seeing platform tickets:
5. API token / sidebar badge:

## Questions

1. Which components use `'use client'`, and why can't each run on the server?
2. Where do refreshed tokens get written to cookies, and why there?
3. Three requests get `token_expired` at the same moment. What does your code do, step by step?
4. What didn't you finish, and what would you do next?
