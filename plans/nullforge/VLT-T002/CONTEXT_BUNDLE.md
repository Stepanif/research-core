# VLT-T002 Context Bundle

Date: 2026-06-29

Ticket: `VLT-T002 - Vault baseline scaffold plan and note templates`

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

## Ticket Summary

VLT-T002 creates repo-side planning docs for a future local Obsidian vault baseline scaffold and note templates. It does not create or mutate an external vault folder.

## Mission Slice

Document the scaffold plan, note templates, and repo-to-vault link map while preserving the VLT-T001 rule that vault material is design memory/navigation only, not repo truth.

## Active Source Docs

| Source | Use |
|---|---|
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | Vault rule and M2 pause. |
| `docs/nullforge/CURRENT_STATUS.md` | Current status remains repo truth. |
| `docs/nullforge/SOURCE_INDEX.md` | Repo navigation authority. |
| `docs/nullforge/DECISION_LEDGER.md` | Accepted decisions. |
| `docs/nullforge/M1_HANDOFF.md` | M1 non-proof boundaries. |
| `docs/nullforge/vault/VAULT_AUTHORITY_BOUNDARY.md` | Direct dependency. |
| `docs/nullforge/vault/VAULT_ARCHITECTURE.md` | Direct dependency. |
| `docs/nullforge/milestones/M1.5/M1_5_FULL_CORPUS_MAP.md` | Candidate volume 13 source. |
| Extracted package VLT-T002 ticket/prompts | Workflow input only. |

## Current Repo State

- Branch: `docs/M1.5-full-corpus-vault-baseline`
- VLT-T001 commit: `c8d18c7`
- Worktree before VLT-T002: clean.
- M2 remains paused.

## Constraints And Forbidden Actions

No external folder creation, external vault mutation, raw/private datasets, secrets, active source replacement, M2 implementation, product code, Tauri/bridge/sidecar/workspace behavior, dependencies, fixtures, ES.zip import, Graphify execution, engine/package/schema/test/CI/release changes, AI/model behavior, broker/live behavior, or public/product/trading/legal/data-license claims.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden path diff check
- text searches for scaffold plan, note templates, repo-to-vault link map, design memory/navigation, no external mutation, no raw data/secrets, and M2 pause

## Human Gate Triggers

External vault creation/mutation, active source replacement, dependencies, permissions, filesystem/workspace access, sidecar/process expansion, raw data/fixtures, schema/CI/release changes, public claims, legal/trademark/data-license claims, or M2 implementation.

## Excluded Context

External vault folders, raw/private data, app/engine files, schemas, tests, Graphify runtime output, and release artifacts are excluded.

## Ready For Planner

YES.
