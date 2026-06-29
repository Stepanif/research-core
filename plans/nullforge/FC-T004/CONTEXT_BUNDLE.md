# FC-T004 Context Bundle

Date: 2026-06-29

Ticket: `FC-T004 - Draft expanded full-corpus candidate volume set`

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

## Ticket Summary

FC-T004 creates the draft expanded full-corpus candidate volume files under `docs/nullforge/blueprint/m1_5_full_corpus_drafts/`. These files are additive, crosswalked, and explicitly non-authoritative.

## Mission Slice

Create the required draft candidate files with authority headers, source links, and non-implementation boundaries. Do not replace `docs/nullforge/blueprint/volumes/` and do not promote drafts as active source truth.

## Active Source Docs

| Source | Use |
|---|---|
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | Human gate, M1 closeout, M1.5 approval, M2 pause. |
| `docs/nullforge/CURRENT_STATUS.md` | Current status. |
| `docs/nullforge/SOURCE_INDEX.md` | Source navigation. |
| `docs/nullforge/DECISION_LEDGER.md` | Accepted decisions. |
| `docs/nullforge/M1_HANDOFF.md` | M1 proof and non-proof limits. |
| `docs/nullforge/blueprint/volumes/VOLUME_IMPORT_MANIFEST.md` | Imported Volume 00-07 authority. |
| `docs/nullforge/milestones/M1.5/FC_T001_FULL_CORPUS_GAP_AUDIT.md` | Source baseline and gap audit. |
| `docs/nullforge/milestones/M1.5/M1_5_VOLUME_CROSSWALK.md` | Crosswalk dependency. |
| `docs/nullforge/milestones/M1.5/M1_5_FULL_CORPUS_MAP.md` | Candidate map and generation order. |
| `docs/nullforge/milestones/M1.5/M1_5_EXPANDED_VOLUME_PROMPT_INDEX.md` | Non-authoritative drafting prompt index. |
| Extracted package FC-T004 ticket/prompts | Workflow input only. |

## Current Repo State

- Branch: `docs/M1.5-full-corpus-vault-baseline`
- FC-T003 commit: `99afeca`
- Worktree before FC-T004: clean.
- M2 remains paused.

## Constraints

- Drafts must include `DRAFT_M1_5_EXPANSION_CANDIDATE`.
- Drafts must include `NOT_ACTIVE_SOURCE_UNTIL_AUDIT_AND_HUMAN_GATE`.
- Drafts must preserve links back to imported Volumes 00-07 and accepted repo decisions.
- Drafts must not replace repo truth.

## Forbidden Actions

No M2 implementation, product code, Tauri/bridge/sidecar/workspace behavior, dependencies, raw/private data, fixtures, ES.zip import, external vault mutation, Graphify execution, engine/package/schema/test/CI/release changes, AI/model behavior, broker/live behavior, claim promotion, or source-of-truth replacement.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden path diff check
- text searches for required draft markers, M1.5 non-implementation, source-boundary language, and M2 pause

## Human Gate Triggers

Any need for source replacement, dependencies, permissions, filesystem/workspace behavior, sidecar/process expansion, raw data/fixtures, schema/CI/release changes, legal/trademark/data-license claims, public claims, or M2 implementation.

## Excluded Context

Implementation paths, raw/private data, external vault storage, Graphify runtime output, release/legal artifacts, and app/engine files are excluded because FC-T004 creates draft docs only.

## Ready For Planner

YES.
