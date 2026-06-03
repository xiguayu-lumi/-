# Task Plan: Stitch Portfolio Rewrite

## Goal
Build a runnable Next.js single-page personal resume + portfolio site that closely matches the Stitch editorial design, while keeping content replaceable through data files.

## Current Phase
Phase 5

## Phases

### Phase 1: Discovery and design lock
- [x] Confirm current structure and Stitch reference
- [x] Extract required sections, data fields, and constraints
- [x] Record findings in findings.md
- **Status:** complete

### Phase 2: Data and component refactor
- [x] Replace content with data-driven sources
- [x] Create new editorial components for each requested section
- [x] Update page composition to match Stitch order
- **Status:** complete

### Phase 3: Visual system and layout polish
- [x] Rewrite global styles for the white editorial palette
- [x] Tune typography, spacing, and responsive behavior
- [x] Keep image treatment local and placeholder-based
- **Status:** complete

### Phase 4: Verification
- [x] Run lint
- [x] Run build
- [x] Fix any issues discovered
- **Status:** complete

### Phase 5: Delivery
- [x] Summarize modified and new files
- [x] Explain where content should be replaced later
- [x] Provide run/preview steps
- **Status:** complete

## Key Questions
1. Which parts of the Stitch page should be faithful in structure vs. only faithful in mood?
2. Which content should be editable from data files only?

## Decisions Made
| Decision | Rationale |
|----------|-----------|
| Keep Next.js App Router | Existing repo already uses it and it is sufficient for a single-page portfolio. |
| Add new section components instead of overloading old ones | Clearer ownership and closer match to requested component names. |
| Use local CSS gradients and abstract placeholders instead of remote images | Avoids extra config and keeps the page self-contained. |
| Move replacement content into data files | Makes future swaps faster and reduces hardcoded text in components. |

## Errors Encountered
| Error | Attempt | Resolution |
|-------|---------|------------|
| session-catchup command returned no report | 1 | Continued with direct repository inspection; no prior unsynced session state was surfaced. |
| Old contact section label map mismatched the new data labels | 1 | Rewrote `src/sections/contact.tsx` for compatibility. |

## Notes
- Preserve `package.json`, `tsconfig.json`, `next.config.ts`, and other core config files.
- Do not remove the Stitch export folder.
