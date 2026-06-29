# PF-T003 Context Bundle

Date: 2026-06-29

Ticket: `PF-T003 - M1.5 repo import/source refresh plan`

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

## Ticket Summary

PF-T003 refreshes repo navigation/status for M1.5 candidate outputs while preserving accepted source hierarchy and keeping M2 paused.

## Mission Slice

Create a source refresh plan and update `CURRENT_STATUS.md` and `SOURCE_INDEX.md` to reflect M1.5 planning outputs through GPH-T001. Do not mark draft expanded volumes as final active source.

## Active Source Docs

| Source | Use |
|---|---|
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | M1.5 entry, additive/crosswalked corpus rule, vault rule, M2 pause. |
| `docs/nullforge/CURRENT_STATUS.md` | Status file to update. |
| `docs/nullforge/SOURCE_INDEX.md` | Navigation index to update. |
| `docs/nullforge/DECISION_LEDGER.md` | Decision source to preserve; not edited by PF-T003. |
| `docs/nullforge/M1_HANDOFF.md` | M1 proof boundary and carryforward. |
| `docs/nullforge/milestones/M1.5/*` | FC-T001 through FC-T003 milestone outputs. |
| `docs/nullforge/blueprint/m1_5_full_corpus_drafts/*` | FC-T004 non-authoritative draft outputs. |
| `docs/nullforge/vault/*` | VLT-T001/T002 vault docs. |
| `docs/nullforge/graphify/GRAPHIFY_BOUNDARY_AND_REFRESH_PLAN.md` | GPH-T001 boundary doc. |
| Extracted package PF-T003 ticket/prompts | Workflow input only. |

## Current Repo State

- Branch: `docs/M1.5-full-corpus-vault-baseline`
- GPH-T001 commit: `985b2cc`
- Worktree before PF-T003: clean.
- M2 remains paused.

## Constraints And Forbidden Actions

Do not mark draft expanded volumes as final active source unless MB-T003 audit and human gate accept them. Do not change Decision Ledger. No M2 implementation, product code, Tauri/bridge/sidecar/workspace behavior, dependencies, raw/private data, fixtures, ES.zip import, external vault mutation, Graphify execution, engine/package/schema/test/CI/release changes, AI/model behavior, broker/live behavior, or public/product/trading/legal/data-license claims.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden path diff check
- text searches for M1.5, source refresh, draft non-authority, additive/crosswalked, vault/Graphify boundaries, and M2 pause

## Human Gate Triggers

Source-of-truth replacement, marking drafts final, Decision Ledger change, dependencies, permissions, filesystem/workspace access, sidecar/process expansion, raw data/fixtures, schema/CI/release changes, public claims, legal/trademark/data-license claims, or M2 implementation.

## Excluded Context

App/engine source, schemas, tests, fixtures, raw/private data, external vault folders, Graphify runtime output, dependencies, and release artifacts are excluded.

## Ready For Planner

YES.
