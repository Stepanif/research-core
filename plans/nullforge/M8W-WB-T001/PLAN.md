# M8W-WB-T001 Plan

Ticket: Design asset/context import and app-source preflight

## Context Curator

M8W resumes from verified M8V state `027a240` on `task/M8V-customer-facing-product-shell`. The extracted design pack is direction memory; written specs govern implementation. Preview images contain fake operational content and must not be copied literally.

## Planner

- Keep changes bounded to `apps/nullforge-desktop/src/App.tsx`, `styles.css`, and M8W docs/reports/audits/source-of-truth files.
- Preserve React state navigation, theme persistence, and the existing `engine.cli_help_smoke` bridge action only.
- Use honest empty states and readiness language instead of fake data, fake integrations, or internal milestone surface copy.

## Implementor Scope

Verified the resume ZIP extraction, inner bundle SHA-256, required design docs, preview assets, local M8V base, and current M8V app source before implementation.

## Auditor Plan

Check app-source copy scans, forbidden-claim scans, diff scope, and `pnpm --dir apps/nullforge-desktop build`.
