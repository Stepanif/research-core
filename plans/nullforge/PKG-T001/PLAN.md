# PKG-T001 Plan

Date: 2026-07-01
Ticket: PKG-T001 - Windows packaging boundary, threat model, and non-release claims

## Objective

Create a repo-local M6 Windows packaging boundary and threat-model note that defines what the M6 packaging spike may and may not prove.

## Steps

1. Create `docs/nullforge/packaging/WINDOWS_PACKAGING_BOUNDARY.md` with allowed scope, forbidden scope, threat model, non-release claims, and M7 hold language.
2. Create the required implementation report, changed-files record, test-results record, and auditor prompt.
3. Run read-only/safe checks: git status, git diff name-only, git diff check, forbidden-path diff scan, and required text scans.
4. Create fresh audit outputs and pass only if forbidden paths remain untouched and M7 remains paused.

## Constraints

- No dependency changes.
- No package-manager changes.
- No Tauri permission, capability, or config changes.
- No bridge command changes.
- No sidecar or process expansion.
- No installer, signing, updater, public release, push, merge, or tag work.
- No generated build outputs staged or committed.
- No private/raw data, ES.zip, or ES-derived fixtures.
- No M7/MVP integration.

Planner verdict: READY_FOR_IMPLEMENTOR
