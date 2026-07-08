# DCM-T002 Plan

## Purpose

Produce deterministic DatasetCapabilityMap output for the DS-T003 synthetic fixture.

## Scope

Allowed changes:

- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_DRY_RUN.md`
- `plans/nullforge/DCM-T002/**`
- `reports/nullforge/DCM-T002/**`
- `audits/nullforge/DCM-T002/**`

## Forbidden Actions

No runtime code, tests requiring dependencies, ES.zip, private data, root schemas, app behavior, Tauri permission, bridge/sidecar, dependency, CI/release, or M3 work.

## Steps

1. Create map output with evidence-bounded statuses.
2. Create dry-run record.
3. Run JSON and status checks.
4. Run fresh audit and commit after PASS.

## Tests/Checks Required

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- JSON parse and capability count/status checks
- scans for unsupported capabilities and non-claims

## Security, Privacy, And Data Considerations

The output must preserve synthetic-only provenance and avoid trading, data-license, or product-readiness claims.

## Rollback/Repair Route

Repair is limited to DCM-T002 docs/artifacts. Any runtime/dependency/data/permission need triggers a human gate.

## Human Gate Triggers

Real/private data, ES.zip import, ES-derived fixture commit, root schema/runtime change, Tauri permission expansion, bridge/sidecar expansion, new dependency, source-truth replacement, or M3 work.
