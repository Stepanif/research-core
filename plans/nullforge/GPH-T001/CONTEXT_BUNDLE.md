# GPH-T001 Context Bundle

Date: 2026-06-29

Ticket: `GPH-T001 - Graphify navigation boundary and refresh plan`

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

## Ticket Summary

GPH-T001 documents how Graphify may be used later as context/navigation only, with no authority over repo truth, vault notes, tickets, audits, current status, or implementation.

## Mission Slice

Create a repo-local Graphify boundary and refresh plan. Do not run Graphify, install tools, add dependencies, mutate external folders, or create generated graph output.

## Active Source Docs

| Source | Use |
|---|---|
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | M1.5 entry, vault/navigation boundary, M2 pause. |
| `docs/nullforge/CURRENT_STATUS.md` | Current status authority. |
| `docs/nullforge/SOURCE_INDEX.md` | Repo navigation authority. |
| `docs/nullforge/DECISION_LEDGER.md` | Accepted decisions. |
| `docs/nullforge/M1_HANDOFF.md` | M1 proof limits. |
| `docs/nullforge/vault/VAULT_AUTHORITY_BOUNDARY.md` | Vault/Graphify authority separation. |
| `docs/nullforge/vault/VAULT_ARCHITECTURE.md` | Graphify as navigation area. |
| `docs/nullforge/vault/REPO_TO_VAULT_LINK_MAP.md` | Repo/vault link rules. |
| `docs/nullforge/milestones/M1.5/M1_5_FULL_CORPUS_MAP.md` | Candidate Graphify destination context. |
| Extracted package GPH-T001 ticket/prompts | Workflow input only. |

## Current Repo State

- Branch: `docs/M1.5-full-corpus-vault-baseline`
- VLT-T002 commit: `6e1bf5c`
- Worktree before GPH-T001: clean.
- M2 remains paused.

## Constraints And Forbidden Actions

No Graphify execution, tool install, dependency addition, generated graph output, external folder mutation, source-truth replacement, M2 implementation, product code, Tauri/bridge/sidecar/workspace behavior, raw data/fixtures, schema/test/CI/release changes, AI/model behavior, broker/live behavior, or public/product/trading/legal/data-license claims.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden path diff check
- text searches for Graphify navigation-only, no source truth, no execution/install/dependency, M2 pause, and non-implementation boundaries

## Human Gate Triggers

Any need to run Graphify, install tools, add dependencies, access or mutate filesystem/workspace/external folders, import data/fixtures, change schemas/CI/release, replace source truth, or start M2.

## Excluded Context

Graphify runtime output, external graph folders, app/engine files, raw data, schemas, tests, dependencies, and release artifacts are excluded.

## Ready For Planner

YES.
