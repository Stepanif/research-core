# FC-T003 Plan

Date: 2026-06-29

## Purpose

Produce a full 15-volume destination map, generation/import order, authority header rules, and expanded volume prompt index for the M1.5 corpus draft work.

## Scope

- Add `docs/nullforge/milestones/M1.5/M1_5_FULL_CORPUS_MAP.md`.
- Add `docs/nullforge/milestones/M1.5/M1_5_EXPANDED_VOLUME_PROMPT_INDEX.md`.
- Add FC-T003 plan/report/audit artifacts.
- Keep prompts as drafting guidance only, not source truth.

## Out Of Scope

No FC-T004 draft volume generation, product implementation, M2 start, source replacement, app/engine/Tauri/bridge/sidecar/workspace behavior, dependencies, data/fixtures, external vault mutation, Graphify execution, schema/test/CI/release changes, AI/model, broker/live, or product/release/trading/legal claims.

## Allowed Files/Folders

- `docs/nullforge/milestones/M1.5/`
- `plans/nullforge/FC-T003/`
- `reports/nullforge/FC-T003/`
- `audits/nullforge/FC-T003/`

## Steps

1. Use FC-T002 crosswalk as destination structure.
2. Define 15 volume IDs, topic names, source mappings, authority headers, and generation order.
3. Define prompt index entries as non-authoritative drafting prompts.
4. Record source boundary and non-implementation statements.
5. Run docs/evidence checks.
6. Audit and commit after PASS.

## Checks

Run the FC-T003 required docs/evidence checks only.

## Repair Route

Only artifact-only repairs inside FC-T003 allowed paths are permitted. Any implementation or source-authority change triggers HOLD.

## Human Gate Triggers

Dependencies, permissions, filesystem/workspace access, sidecar/process expansion, raw data/fixtures, schema/CI/release changes, source replacement, public claims, legal/trademark/data-license claims, or M2 implementation.
