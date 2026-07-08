# FC-T003 Context Bundle

Date: 2026-06-29

Ticket: `FC-T003 - Full 15-volume map, generation order, and prompt index`

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

## Ticket Summary

FC-T003 converts the FC-T002 candidate crosswalk into a destination 15-volume map, generation/import order, authority-header rules, and expanded volume prompt index. This remains planning/context/source-alignment work only.

## Mission Slice

Define the target map and drafting sequence for FC-T004 without generating product implementation code, changing source authority, or promoting prompts as repo truth.

## Active Source Docs

| Source | Use |
|---|---|
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | M1.5 entry and M2 pause. |
| `docs/nullforge/CURRENT_STATUS.md` | Current repo state. |
| `docs/nullforge/SOURCE_INDEX.md` | Source navigation. |
| `docs/nullforge/DECISION_LEDGER.md` | Accepted decisions and local-first boundary. |
| `docs/nullforge/M1_HANDOFF.md` | M1 proof/non-proof limits. |
| `docs/nullforge/blueprint/volumes/VOLUME_IMPORT_MANIFEST.md` | Imported Volume 00-07 authority. |
| `docs/nullforge/milestones/M1.5/FC_T001_FULL_CORPUS_GAP_AUDIT.md` | Gap categories. |
| `docs/nullforge/milestones/M1.5/M1_5_VOLUME_CROSSWALK.md` | FC-T002 dependency and candidate 15-volume pattern. |
| Extracted package FC-T003 ticket/prompts | Workflow input only. |

## Current Repo State

- Branch: `docs/M1.5-full-corpus-vault-baseline`
- FC-T002 commit: `961f9bf`
- Worktree before FC-T003: clean.
- M2 remains paused.

## Constraints And Forbidden Actions

No M2 implementation, product code, Tauri/bridge/sidecar/workspace behavior, dependencies, raw/private data, fixtures, ES.zip import, external vault mutation, Graphify execution, engine/package/schema/test/CI/release changes, AI/model behavior, broker/live behavior, claim promotion, or source-of-truth replacement.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden path diff check
- text searches for M1.5, M2 pause, planning/context, prompt non-authority, additive/crosswalk, and non-implementation boundaries

## Human Gate Triggers

Any need for source replacement, dependencies, permissions, filesystem/workspace behavior, sidecar/process expansion, raw data/fixtures, schema/CI/release changes, legal/trademark/data-license claims, public claims, or M2 implementation.

## Excluded Context

App, engine, schemas, tests, fixtures, external vault storage, Graphify runtime output, raw data, and release/legal materials are excluded because FC-T003 is planning/source-alignment only.

## Ready For Planner

YES.
