# LF-T002 Acceptance

- [x] Context bundle and manifest exist.
- [x] Plan exists.
- [x] Implementor prompt exists.
- [x] Compiler validation contract exists at `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`.
- [x] Contract defines compiler purpose as gatekeeper, not profitability engine.
- [x] Contract defines compiler inputs and outputs.
- [x] Contract defines `COMPILE_PASS`, `COMPILE_HOLD`, and `COMPILE_REJECT` semantics.
- [x] Contract defines no-leakage timing rules.
- [x] Contract defines DatasetCapabilityMap dependency handling.
- [x] Contract defines validation checks and failure codes.
- [x] Contract states compile pass is legal-to-test only, not evidence or market edge.
- [x] No fixtures, runtime code, root schemas, tests, app/Tauri permissions, bridge, sidecar, dependency, package metadata, public release, or M4 work is introduced.
- [x] Required checks are recorded.
- [x] Fresh audit artifacts exist.

## Forbidden-Pass Conditions

LF-T002 must not pass if it imports ES.zip/private data, commits ES-derived fixtures, creates runnable strategy behavior, activates AI/model/generator behavior, changes engine internals, expands bridge/sidecar/Tauri permissions, adds dependencies, starts M4, or makes market/trading/financial-advice/product-readiness claims.

## Done Definition

Audit returns PASS, scoped staged-file review passes, and LF-T002 is committed before LF-T003 starts.
