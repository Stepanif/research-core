# VLT-T001 Context Bundle

Date: 2026-06-29

Ticket: `VLT-T001 - Obsidian vault authority boundary and architecture`

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

## Ticket Summary

VLT-T001 defines the NullForge vault as design memory/navigation only and documents boundaries between repo truth, vault notes, Graphify navigation, workspace behavior, and package inputs.

## Mission Slice

Create repo-local vault boundary and architecture docs. Do not create or mutate an external Obsidian vault folder.

## Active Source Docs

| Source | Use |
|---|---|
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | Human confirmation that vault is design memory/navigation only and M2 remains paused. |
| `docs/nullforge/CURRENT_STATUS.md` | Current status remains repo truth. |
| `docs/nullforge/SOURCE_INDEX.md` | Source navigation remains repo-managed. |
| `docs/nullforge/DECISION_LEDGER.md` | Accepted source-boundary decisions. |
| `docs/nullforge/M1_HANDOFF.md` | M1 non-proofs and carryforward boundaries. |
| `docs/nullforge/milestones/M1.5/FC_T001_FULL_CORPUS_GAP_AUDIT.md` | Vault gap category. |
| `docs/nullforge/milestones/M1.5/M1_5_VOLUME_CROSSWALK.md` | Vault destination mapping. |
| `docs/nullforge/milestones/M1.5/M1_5_FULL_CORPUS_MAP.md` | Candidate volume 13 vault baseline. |
| `docs/nullforge/blueprint/m1_5_full_corpus_drafts/README.md` and Volume 03/14 drafts | Non-authoritative draft vault/Graphify context. |
| Extracted package VLT-T001 ticket/prompts | Workflow input only. |

## Current Repo State

- Branch: `docs/M1.5-full-corpus-vault-baseline`
- FC-T004 commit: `c28af12`
- Worktree before VLT-T001: clean.
- M2 remains paused.

## Constraints And Forbidden Actions

No external vault mutation, raw data, secrets, current-status authority in vault docs, source-of-truth replacement, M2 implementation, product code, Tauri/bridge/sidecar/workspace behavior, dependencies, fixtures, ES.zip import, Graphify execution, engine/package/schema/test/CI/release changes, AI/model behavior, broker/live behavior, or public/product/trading/legal/data-license claims.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden path diff check
- text searches for vault authority, repo truth, design memory/navigation, no raw data/secrets, M2 pause, and non-implementation boundaries

## Human Gate Triggers

Any need to create or mutate an external vault, change repo truth/current status authority, add dependencies or permissions, access filesystem/workspace content, run Graphify, import raw data/fixtures, change schemas/CI/release, or start M2.

## Excluded Context

External vault folders, app/engine source, schemas, tests, raw data, and Graphify runtime output are excluded because VLT-T001 is docs/source-alignment only.

## Ready For Planner

YES.
