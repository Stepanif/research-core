# FC-T002 Context Bundle

Date: 2026-06-29

Ticket: `FC-T002 - Volumes 00-07 to full 15-volume crosswalk`

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

## Ticket Summary

FC-T002 creates a repo-local crosswalk from the inherited NullForge Volume 00-07 planning corpus into a candidate 15-volume destination pattern. The work is source-alignment only. It does not delete, rename, supersede, or activate replacement source for the existing Volume 00-07 files.

## Mission Slice

The mission slice is to identify how existing source material should be preserved, split, merged, expanded, deferred, or linked into the full corpus plan. FC-T002 does not generate the expanded volume drafts; FC-T004 owns draft candidates after FC-T003 defines the map and prompt index.

## Active Source Docs

| Source | Use in FC-T002 |
|---|---|
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | Confirms M1 was closed narrowly, M1.5 approved with carryforward, and M2 paused. |
| `docs/nullforge/CURRENT_STATUS.md` | Current repo status and active boundary. |
| `docs/nullforge/SOURCE_INDEX.md` | Navigation to accepted repo truth. |
| `docs/nullforge/DECISION_LEDGER.md` | Accepted local-first and source-boundary decisions. |
| `docs/nullforge/M1_HANDOFF.md` | M1 proof limits and carryforward non-proofs. |
| `docs/nullforge/blueprint/volumes/VOLUME_IMPORT_MANIFEST.md` | Imported Volume 00-07 authority and paths. |
| `docs/nullforge/blueprint/volumes/NullForge_Volume_00_*.md` through `NullForge_Volume_07_*.md` | Existing inherited planning corpus to crosswalk. |
| `docs/nullforge/milestones/M1.5/FC_T001_FULL_CORPUS_GAP_AUDIT.md` | Dependency PASS artifact and gap categories. |
| Extracted package `TICKETS/FC-T002_*.md` and prompts | Workflow input only; not repo truth until promoted. |

## Current Repo State

- Branch: `docs/M1.5-full-corpus-vault-baseline`
- FC-T001 commit: `332164d`
- Worktree before FC-T002: clean.
- M2 remains paused.

## Constraints

- Preserve existing Volume 00-07 as repo-managed planning source.
- Do not claim the 15-volume map or future drafts are active source until audited and human accepted.
- M1.5 remains planning/context/source-alignment only.
- The Obsidian vault is design memory/navigation only, not repo truth.
- Graphify is navigation/context only, not source authority.

## Forbidden Actions

No M2 implementation, Tauri/bridge/sidecar/workspace behavior changes, dependencies, raw/private data, fixtures, ES.zip import, schema/CI/release changes, external vault mutation, Graphify execution, AI/model behavior, broker/live behavior, product/release/trading/legal claims, or source-of-truth replacement.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden path diff check for app/engine/data/package/dependency/CI/release paths
- required text searches for M1.5 non-implementation and source-boundary language

## Human Gate Triggers

Any need for implementation work, dependencies, permissions, filesystem/workspace behavior, sidecar/process expansion, raw data/fixtures, schema/CI/release work, source-of-truth replacement, public claims, legal/trademark/data-license assertions, or M2 start.

## Excluded Context

- App, engine, schemas, tests, fixtures, and Tauri files are excluded because FC-T002 is docs/source-alignment only.
- External vault folders are excluded because M1.5 may define boundaries but must not mutate vault storage.
- ES.zip and raw/private data are excluded because data import and derived fixtures are forbidden.

## Ready For Planner

YES.
