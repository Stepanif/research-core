# LF-T005 Acceptance

- [x] Context bundle and manifest exist.
- [x] Plan exists.
- [x] Implementor prompt exists.
- [x] Null/ablation policy exists at `docs/nullforge/logic/NULL_ABLATION_POLICY.md`.
- [x] Required-controls fixture exists under `fixtures/nullforge/m3/controls/`.
- [x] M3 controls documentation exists at `docs/nullforge/milestones/M3/M3_NULL_ABLATION_CONTROLS.md`.
- [x] Controls link the valid LogicCard, CompiledLogicSpec, and TestPlan dry-run IDs.
- [x] Controls are declared-only and not run.
- [x] Controls are explicit first-class requirements before any future evidence claim.
- [x] No real engine run, strategy/backtest command, bridge expansion, sidecar, app/Tauri permission, generated logic, real data, ES.zip, ES-derived fixture, private data, root schema/test/CI, dependency, package metadata, public release, or M4 work is introduced.
- [x] Required checks are recorded.
- [x] Fresh audit artifacts exist.

## Forbidden-Pass Conditions

LF-T005 must not pass if it imports ES.zip/private data, commits ES-derived fixtures, creates or runs strategy behavior, executes controls, activates AI/model/generator behavior, changes engine internals, expands bridge/sidecar/Tauri permissions, adds dependencies, starts M4, or makes market/trading/financial-advice/product-readiness claims.

## Done Definition

Audit returns PASS, scoped staged-file review passes, and LF-T005 is committed before WB-T003 starts.
