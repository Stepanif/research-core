# FC-T001 Context Bundle - Full Corpus Source Baseline And Gap Audit

Date: 2026-06-29

Ticket: `FC-T001`

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

Context curator status: `READY_FOR_PLANNER`

## Ticket Summary

FC-T001 verifies the local post-MB-T002 source state and records a bounded gap audit for moving from the inherited Volume 00-07 corpus toward a full 15-volume destination pattern. This is planning/context/source-alignment work only.

## Mission Slice

The mission slice is to establish the source baseline and gap categories that later M1.5 tickets can crosswalk, map, and draft against. FC-T001 does not create the full 15-volume map, generate volume drafts, create vault templates, run Graphify, import raw data, or start M2.

## Active Source Docs

| Source | Relevance |
|---|---|
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | Human accepted MB-T002 audit `PASS`, closed M1 narrowly, approved M1.5 with carryforward, and kept M2 paused. |
| `docs/nullforge/CURRENT_STATUS.md` | Current source-of-truth status after MB-T002 human gate. |
| `docs/nullforge/SOURCE_INDEX.md` | Repo-local NullForge source navigation and current imported volume list. |
| `docs/nullforge/DECISION_LEDGER.md` | Accepted decisions for source import, name/platform/stack, local-first boundary, and source authority. |
| `docs/nullforge/M1_HANDOFF.md` | M1 closeout boundary and carryforward non-proofs. |
| `docs/nullforge/blueprint/volumes/README.md` | Imported volume folder authority and list. |
| `docs/nullforge/blueprint/volumes/VOLUME_IMPORT_MANIFEST.md` | Imported Volume 00-07 provenance. |
| `docs/nullforge/blueprint/volumes/NullForge_Volume_00...07_*.md` | Current inherited 8-volume planning corpus. |
| `MILESTONE/MILESTONE_BRIEF.md` from package | External workflow input for M1.5 target result; not repo truth until promoted. |
| `MILESTONE/TICKET_QUEUE.md` from package | External workflow sequencing input; not repo truth until promoted. |
| `TICKETS/FC-T001_*.md` from package | External ticket input for this scoped repo-local output. |

## Current Repo State Summary

- Start branch: `docs/M1.5-full-corpus-vault-baseline`, created from accepted MB-T002 commit `e3f4975`.
- Worktree was clean at launcher and FC-T001 start.
- MB-T002 human gate is visible locally.
- M1 is closed only as a narrow desktop bridge proof.
- M1.5 is approved with carryforward as planning/context/source-alignment work only.
- M2 remains paused.

## Relevant Repo Files/Folders

- Existing source: `docs/nullforge/`
- Imported volumes: `docs/nullforge/blueprint/volumes/`
- FC-T001 plan artifacts: `plans/nullforge/FC-T001/`
- FC-T001 report artifacts: `reports/nullforge/FC-T001/`
- FC-T001 audit artifacts: `audits/nullforge/FC-T001/`
- FC-T001 output: `docs/nullforge/milestones/M1.5/FC_T001_FULL_CORPUS_GAP_AUDIT.md`

## Constraints And Forbidden Actions

Do not implement product behavior, M2, Dataset Studio, Tauri expansion, bridge expansion, sidecar/process behavior, dependencies, Tauri permissions, external vault mutation, raw/private data import, ES.zip import, fixtures, engine/package/schema/test changes, Graphify execution, AI/model behavior, broker/live behavior, installer/signing/updater work, public/name/legal/product/trading claims, push, merge, or release.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- scoped path review
- forbidden-path diff check for app/engine/data/package/dependency/CI/release paths
- required text searches for M1.5 non-implementation and source-boundary language

## Human Gate Triggers

Stop if FC-T001 requires dependencies, permissions, filesystem/workspace access implementation, sidecar/process expansion, environment mutation, raw/private data, fixtures, schemas, CI/CD/deployment, secrets, auth/billing, AI/model activation, broker/live behavior, source-of-truth replacement, claim promotion, or M2 implementation.

## Excluded Context

- Raw/private data and ES.zip: forbidden and unnecessary for a gap audit.
- App/runtime/build evidence reruns: outside FC-T001 scope.
- Full reference corpus under package `REFERENCE/`: not needed beyond milestone/ticket prompts and accepted MB-T002 extracted context.
- External vault filesystem: must not be mutated in M1.5 planning.
- Graphify execution output: not run in FC-T001.

## Open Questions

None blocking. FC-T001 can proceed as a repo-local planning/context artifact.

Ready for planner: YES
