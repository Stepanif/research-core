# LF-T004 Acceptance

- [x] Context bundle and manifest exist.
- [x] Plan exists.
- [x] Implementor prompt exists.
- [x] Dry-run CompiledLogicSpec fixture exists under `fixtures/nullforge/m3/compiled/`.
- [x] Dry-run TestPlan bridge fixture exists under `fixtures/nullforge/m3/testplans/`.
- [x] M3 dry-run documentation exists at `docs/nullforge/milestones/M3/M3_COMPILED_SPEC_AND_TESTPLAN_DRY_RUN.md`.
- [x] CompiledLogicSpec references the valid LF-T003 LogicCard and accepted M2 synthetic DCM path.
- [x] TestPlan fixture references the CompiledLogicSpec and explicitly authorizes no engine command/run.
- [x] Fixtures state dry-run, synthetic, deterministic, handwritten, non-evidence, and non-market-claiming boundaries.
- [x] No real engine run, strategy/backtest command, bridge expansion, sidecar, app/Tauri permission, generated logic, real data, ES.zip, ES-derived fixture, private data, root schema/test/CI, dependency, package metadata, public release, or M4 work is introduced.
- [x] Required checks are recorded.
- [x] Fresh audit artifacts exist.

## Forbidden-Pass Conditions

LF-T004 must not pass if it imports ES.zip/private data, commits ES-derived fixtures, creates or runs strategy behavior, executes a TestPlan, activates AI/model/generator behavior, changes engine internals, expands bridge/sidecar/Tauri permissions, adds dependencies, starts M4, or makes market/trading/financial-advice/product-readiness claims.

## Done Definition

Audit returns PASS, scoped staged-file review passes, and LF-T004 is committed before LF-T005 starts.
