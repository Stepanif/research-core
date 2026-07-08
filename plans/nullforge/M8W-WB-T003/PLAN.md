# M8W-WB-T003 Plan

Ticket: Shared shell and Research Profile refinement

## Context Curator

M8W resumes from verified M8V state `027a240` on `task/M8V-customer-facing-product-shell`. The extracted design pack is direction memory; written specs govern implementation. Preview images contain fake operational content and must not be copied literally.

## Planner

- Keep changes bounded to `apps/nullforge-desktop/src/App.tsx`, `styles.css`, and M8W docs/reports/audits/source-of-truth files.
- Preserve React state navigation, theme persistence, and the existing `engine.cli_help_smoke` bridge action only.
- Use honest empty states and readiness language instead of fake data, fake integrations, or internal milestone surface copy.

## Implementor Scope

Refined the left rail, top command affordance, active navigation, theme panel, and honest Research Profile rows.

## Auditor Plan

Check app-source copy scans, forbidden-claim scans, diff scope, and `pnpm --dir apps/nullforge-desktop build`.
