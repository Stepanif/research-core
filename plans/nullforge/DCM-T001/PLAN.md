# DCM-T001 Plan

## Purpose

Define the DatasetCapabilityMap contract and docs-local JSON schema for the narrow M2 proof.

## Scope

Allowed changes:

- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_CONTRACT.md`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_SCHEMA.json`
- `plans/nullforge/DCM-T001/**`
- `reports/nullforge/DCM-T001/**`
- `audits/nullforge/DCM-T001/**`

## Forbidden Actions

No runtime output generation, ES.zip, private data, root schema changes, app/runtime change, Tauri permission, bridge/sidecar, dependency, CI/release, or M3 work.

## Steps

1. Write the status/capability contract.
2. Write docs-local JSON schema.
3. Create reports and auditor prompt.
4. Run docs/schema checks.
5. Audit and commit after PASS.

## Tests/Checks Required

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- JSON parse check for schema
- `rg` scan for status vocabulary and non-claim boundaries

## Security, Privacy, And Data Considerations

The contract must force quarantine for unsafe provenance and prevent capability overclaims.

## Rollback/Repair Route

Repair is limited to DCM-T001 docs/artifacts. Any root schema/runtime/dependency need triggers a human gate.

## Human Gate Triggers

Real/private data, ES.zip import, ES-derived fixture commit, root schema change, Tauri permission expansion, bridge/sidecar expansion, new dependency, source-truth replacement, or M3 work.
