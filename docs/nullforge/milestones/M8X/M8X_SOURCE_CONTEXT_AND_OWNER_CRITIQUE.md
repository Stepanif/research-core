# M8X Source Context And Owner Critique

Date: 2026-07-07

## Owner Problem

M8W was closer, but the NullForge logo was missing or weak and the app still exposed too much at once.

## Available Source Pack

The M8X prompt named these expected paths:

- `docs/M8X_OWNER_FEEDBACK_RECORD.md`
- `docs/M8X_DESIGN_BRIEF.md`
- `docs/M8X_PROGRESSIVE_DISCLOSURE_CONTRACT.md`
- `docs/M8X_LOGO_AND_BRAND_RESTORE_SPEC.md`
- `docs/M8X_PAGE_DENSITY_SPEC.md`
- `docs/M8X_SCOPE_AND_TICKET_QUEUE.md`
- `docs/M8X_RETURN_HANDOFF_TEMPLATE.md`
- `assets/current_m8w_screenshots/*.png`
- `assets/design_reference/*.png`

Repo discovery found no `*M8X*` files and no `assets/` directory on the accepted local M8W branch. The user prompt is therefore recorded as the available M8X source pack for this execution. This is not a source conflict because preflight matched the required branch, head, and clean status.

## Baseline Used

- Branch: `task/M8W-visual-system-page-surfaces`
- Head: `726871f feat(nullforge): add M8W visual system page surfaces`
- Working tree before branch creation: clean
- Concrete UI baseline: `apps/nullforge-desktop/src/App.tsx` and `apps/nullforge-desktop/src/styles.css`
- Carryforward design source: `docs/nullforge/milestones/M8W/*` and `reports/nullforge/MB-T016/*`

## Critique Imported

- Brand needed a visible, recognizable NullForge mark and wordmark in the left rail.
- The first screen needed to be calmer and focused on one next action.
- Capability should not be deleted; detail should move to secondary or tertiary layers.
- Diagnostics and developer details should be collapsed by default.
- No preview dashboards, fake data counts, provider names, model inventories, or claim language should be introduced.
