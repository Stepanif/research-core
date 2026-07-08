# FC-T001 Plan - Full Corpus Source Baseline And Gap Audit

Date: 2026-06-29

Plan status: `READY_FOR_IMPLEMENTOR`

## Purpose

Create a repo-local M1.5 source baseline and gap audit that identifies what exists after MB-T002, what the inherited Volume 00-07 corpus covers, and what must be crosswalked or drafted before any M2 work.

## Source Context Used

- `plans/nullforge/FC-T001/CONTEXT_BUNDLE.md`
- `plans/nullforge/FC-T001/CONTEXT_BUNDLE_MANIFEST.md`
- `TICKETS/FC-T001_Full_corpus_source_baseline_and_gap_audit.md`
- Repo-local MB-T002 human gate and NullForge status/source docs.
- Existing imported Volume 00-07 corpus.

## Scope

Create:

- `docs/nullforge/milestones/M1.5/FC_T001_FULL_CORPUS_GAP_AUDIT.md`
- `reports/nullforge/FC-T001/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/FC-T001/CHANGED_FILES.md`
- `reports/nullforge/FC-T001/TEST_RESULTS.md`
- `reports/nullforge/FC-T001/AUDITOR_PROMPT.md`

Then perform a fresh audit and create:

- `audits/nullforge/FC-T001/AUDIT_REPORT.md`
- `audits/nullforge/FC-T001/FINDINGS.md`
- `audits/nullforge/FC-T001/REPAIR_PROMPT.md`

## Out Of Scope

No M2 implementation, Dataset Studio implementation, Tauri/bridge/sidecar/workspace behavior, dependencies, raw/private data, ES.zip, fixtures, external vault mutation, Graphify execution, engine/package/schema/test/CI/release changes, AI/model behavior, broker/live behavior, or public/product/trading/legal claims.

## Allowed Files/Folders

- `docs/nullforge/milestones/M1.5/`
- `plans/nullforge/FC-T001/`
- `reports/nullforge/FC-T001/`
- `audits/nullforge/FC-T001/`

## Steps

1. Record the current MB-T002 human-gated source state.
2. Inventory the existing imported Volume 00-07 corpus.
3. Define target 15-volume destination gaps at a category level.
4. Classify gaps as `KEEP`, `CROSSWALK`, `EXPAND`, `SPLIT`, `DEFER`, or `GATED`.
5. Explicitly preserve M2 pause and non-implementation boundaries.
6. Run docs/evidence checks only.
7. Audit against FC-T001 scope and acceptance.

## Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- required text searches for `M1.5`, `M2 remains paused`, `planning/context`, `additive`, `crosswalk`, `not repo truth`, and non-implementation language.

## Source/Security/Data/Vault/Graphify Considerations

- Repo-local docs remain source of truth.
- Package text is workflow input only until promoted.
- Draft corpus work is non-authoritative until audited import.
- Vault remains design memory/navigation only.
- Graphify remains navigation only and is not executed by FC-T001.
- No data or fixtures are imported.

## Rollback/Repair Route

If the audit finds missing language or a documentation gap, perform at most one docs-only repair inside FC-T001 allowed paths. If repair requires forbidden behavior or source replacement, stop for human gate.

## Human Gate Triggers

Any dependency, permission, filesystem/workspace implementation, sidecar/process expansion, raw data/fixture, schema/CI/release, source-of-truth replacement, claim promotion, or M2 implementation need.
