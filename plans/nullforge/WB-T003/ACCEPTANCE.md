# WB-T003 Acceptance

- [x] Context bundle and manifest exist.
- [x] Plan exists.
- [x] Implementor prompt exists.
- [x] Existing `apps/nullforge-desktop/src/App.tsx` displays M3 Logic Factory proof metadata.
- [x] Existing `apps/nullforge-desktop/src/styles.css` styles the new read-only proof section.
- [x] Viewer displays valid/HOLD/REJECT LogicCard expectations.
- [x] Viewer displays dry-run CompiledLogicSpec/TestPlan/control status.
- [x] Viewer states static/read-only and non-claim boundaries.
- [x] Viewer does not read fixture files at runtime, call a new bridge command, execute compiler/TestPlan logic, add Tauri permissions, add sidecars, or add dependencies.
- [x] M3 viewer documentation exists at `docs/nullforge/milestones/M3/M3_READ_ONLY_LOGIC_FACTORY_VIEWER.md`.
- [x] Required checks are recorded, including app build.
- [x] Fresh audit artifacts exist.

## Forbidden-Pass Conditions

WB-T003 must not pass if it changes package metadata, adds dependencies, expands Tauri permissions, adds bridge commands, adds sidecar behavior, reads fixture files at runtime, executes compiler/TestPlan logic, imports ES.zip/private data, creates ES-derived fixtures, starts M4, or makes market/trading/financial-advice/product-readiness claims.

## Done Definition

Audit returns PASS, scoped staged-file review passes, and WB-T003 is committed before MB-T005 starts.
