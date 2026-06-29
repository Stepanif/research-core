# DS-T002 Plan

## Purpose

Create a docs-only policy excluding raw/full ES.zip, ES-derived data, private data, and external workspace data from M2.

## Scope

Allowed changes:

- `docs/nullforge/milestones/M2/M2_RAW_DATA_EXCLUSION_AND_SYNTHETIC_FIXTURE_POLICY.md`
- `plans/nullforge/DS-T002/**`
- `reports/nullforge/DS-T002/**`
- `audits/nullforge/DS-T002/**`

## Forbidden Actions

No fixture creation, ES.zip, private data, ES-derived rows, app/runtime change, Tauri permission, bridge/sidecar, dependency, CI/release, or M3 work.

## Steps

1. Write the exclusion and synthetic fixture policy.
2. Record reports and auditor prompt.
3. Run docs/scope checks.
4. Run fresh audit and commit only after PASS.

## Tests/Checks Required

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- `rg` scans for ES.zip/private/synthetic/quarantine boundary language

## Security, Privacy, And Data Considerations

This policy is a privacy gate. It requires synthetic-only fixture provenance and quarantine if provenance is ambiguous.

## Rollback/Repair Route

Repair must remain docs/artifact-only inside DS-T002 scope. Any need for real/private data or implementation expansion triggers a human gate.

## Human Gate Triggers

Real/private data, ES.zip import, ES-derived fixture commit, Tauri permission expansion, bridge/sidecar expansion, new dependency, source-truth replacement, or M3 work.
