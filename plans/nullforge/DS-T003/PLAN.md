# DS-T003 Plan

## Purpose

Create a deterministic synthetic OHLCV tiny fixture and manifest for M2.

## Scope

Allowed changes:

- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.csv`
- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_RECORD.md`
- `plans/nullforge/DS-T003/**`
- `reports/nullforge/DS-T003/**`
- `audits/nullforge/DS-T003/**`

## Forbidden Actions

No ES.zip, ES-derived rows, private/local data, app/runtime change, Tauri permission, bridge/sidecar, dependency, CI/release, or M3 work.

## Steps

1. Create tiny fabricated OHLCV CSV.
2. Create manifest matching DS-T001 contract fields.
3. Create fixture record and ticket artifacts.
4. Run fixture/provenance and scope checks.
5. Run fresh audit and commit after PASS.

## Tests/Checks Required

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- CSV row-count/header check
- manifest provenance check
- scans for ES.zip/private/local path and forbidden expansion terms

## Security, Privacy, And Data Considerations

All rows are fabricated constants. The manifest must state no ES.zip, ES-derived, private, broker, workspace, or local-user data was used.

## Rollback/Repair Route

Repair is limited to DS-T003 fixture/docs/artifacts. If provenance is ambiguous, quarantine and stop for a human gate.

## Human Gate Triggers

Any real/private data, ES.zip import, ES-derived fixture commit, Tauri permission expansion, bridge/sidecar expansion, new dependency, source-truth replacement, or M3 work.
