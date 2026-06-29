# FC-T002 Plan

Date: 2026-06-29

## Purpose

Create a bounded crosswalk from imported NullForge Volumes 00-07 into a candidate full 15-volume destination pattern, preserving existing repo truth and making future expansion work additive and crosswalked.

## Source Context Used

- MB-T002 human gate decision.
- Current status, source index, decision ledger, and M1 handoff.
- Volume import manifest and Volume 00-07 docs.
- FC-T001 full corpus source baseline and gap audit.
- FC-T002 package ticket and prompts as workflow inputs.

## Scope

- Create `docs/nullforge/milestones/M1.5/M1_5_VOLUME_CROSSWALK.md`.
- Create FC-T002 plan/report/audit artifacts.
- Use classifications: `KEEP`, `REPAIR`, `EXPAND`, `SPLIT`, `MERGE`, `DEFER`, `SUPERSEDE_WITH_LINK`.
- State that no existing Volume 00-07 source is deleted, renamed, or silently superseded.

## Out Of Scope

No full volume draft generation, source replacement, M2 implementation, app/engine changes, Tauri/bridge/sidecar/workspace behavior, dependency changes, raw data or fixture import, external vault mutation, Graphify execution, schema/test/CI/release work, AI/model behavior, broker/live behavior, or public/product/trading/legal claims.

## Allowed Files/Folders

- `docs/nullforge/milestones/M1.5/`
- `plans/nullforge/FC-T002/`
- `reports/nullforge/FC-T002/`
- `audits/nullforge/FC-T002/`

## Steps

1. Confirm FC-T001 PASS and clean start state.
2. Build a candidate 15-volume destination pattern from FC-T001 gap categories.
3. Crosswalk each existing Volume 00-07 into one or more destination volumes.
4. Mark each destination with classification and authority status.
5. Record forbidden-action and source-boundary statements.
6. Run docs/evidence checks.
7. Audit FC-T002 independently and commit only after PASS.

## Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden path diff check
- text searches for M1.5, M2 pause, planning/context, additive/crosswalk, non-authority, and non-implementation boundaries

## Repair Route

Only artifact-only repairs inside FC-T002 allowed paths may be performed. Any required implementation or source-replacement repair triggers HOLD.

## Human Gate Triggers

Dependencies, permissions, filesystem/workspace access, sidecar/process expansion, raw data/fixtures, schema/CI/release changes, source-of-truth replacement, public claims, legal/trademark/data-license claims, or M2 implementation.
