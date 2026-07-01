# PKG-T005 Plan

Date: 2026-07-01
Ticket: PKG-T005 - Sidecar/process packaging decision record and no-expansion boundary

## Objective

Create a sidecar/process packaging decision record that confirms M6 does not package Python, add a sidecar, or expand process behavior.

## Steps

1. Create `docs/nullforge/packaging/SIDECAR_PROCESS_PACKAGING_DECISION.md`.
2. Record current fixed process invocation and its non-proof limits.
3. Record stop conditions for sidecar/process expansion.
4. Audit for no Rust/app/Tauri/dependency changes.

## Constraints

- No bridge command changes.
- No sidecar or process expansion.
- No dependency/package-manager changes.
- No Tauri config/capability/permission changes.
- No package/build/installer/signing/updater/release work.
- No generated outputs committed.
- No M7/MVP integration.

Planner verdict: READY_FOR_IMPLEMENTOR
