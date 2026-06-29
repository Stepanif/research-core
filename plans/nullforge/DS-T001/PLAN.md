# DS-T001 Plan

## Purpose

Create a docs-only Dataset Studio manifest/object contract for the narrow M2 proof.

## Source Context Used

M1.5 human gate artifacts, current status/source index, M2 milestone brief, M2 ticket queue, M2 human gate triggers, and the DS-T001 ticket.

## Scope

Allowed changes:

- `docs/nullforge/milestones/M2/M2_DATASET_STUDIO_MANIFEST_CONTRACT.md`
- `plans/nullforge/DS-T001/**`
- `reports/nullforge/DS-T001/**`
- `audits/nullforge/DS-T001/**`

## Forbidden Actions

No data import, ES.zip, ES-derived fixture, private data, app behavior, Tauri permission, bridge/sidecar, dependency, schema, CI, release, public claim, or M3 work.

## Steps

1. Write the Dataset Studio manifest/object contract.
2. Create implementation reports and auditor prompt.
3. Run docs and scope checks.
4. Run fresh audit and record PASS/HOLD/REJECT.
5. Commit only DS-T001 scoped files after PASS.

## Tests/Checks Required

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- scope-specific `rg` scans for contract terms and forbidden boundaries

## Security, Privacy, And Data Considerations

The contract must explicitly require synthetic-only provenance for M2 and must not imply authorization to use private data or ES.zip.

## Rollback/Repair Route

Repair is limited to DS-T001 docs/artifacts. Any implementation, dependency, data, permission, bridge, sidecar, or M3 need triggers a human gate.

## Human Gate Triggers

Any requirement for real/private data, ES.zip import, ES-derived fixture commit, Tauri permission expansion, bridge/sidecar expansion, new dependency, source-truth replacement, or M3 work.
