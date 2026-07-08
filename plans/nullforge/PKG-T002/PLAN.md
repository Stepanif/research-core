# PKG-T002 Plan

Date: 2026-07-01
Ticket: PKG-T002 - App/engine packaging inventory and build-output exclusion policy

## Objective

Record the current app/engine packaging inventory and the policy for excluding generated packaging/build outputs from repo commits.

## Steps

1. Create `docs/nullforge/packaging/APP_ENGINE_PACKAGING_INVENTORY.md` from read-only inspection.
2. Create `docs/nullforge/packaging/GENERATED_OUTPUT_EXCLUSION_POLICY.md` for `node_modules/`, `dist/`, `src-tauri/target/`, `src-tauri/gen/`, installer outputs, temp outputs, and Desktop return ZIPs.
3. Parse existing app-local JSON config files read-only to confirm they are valid JSON.
4. Record exact checks in `reports/nullforge/PKG-T002/TEST_RESULTS.md`.
5. Audit for docs-only scope and forbidden-path non-modification.

## Constraints

No dependency, package-manager, Tauri config/capability, bridge, sidecar, installer, signing, updater, generated-output commit, or M7 work.

Planner verdict: READY_FOR_IMPLEMENTOR
