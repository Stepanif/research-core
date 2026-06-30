# M3 Compiled Spec And TestPlan Dry Run

Date: 2026-06-30
Ticket: LF-T004
Status: LF_T004_DRY_RUN_FIXTURE_SOURCE

## Purpose

LF-T004 creates deterministic dry-run fixtures for the valid LF-T003 LogicCard:

| Artifact | Path | Status |
|---|---|---|
| CompiledLogicSpec dry-run | `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json` | `COMPILE_PASS`; dry-run only |
| TestPlan bridge dry-run | `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json` | `DRY_RUN_ONLY_NOT_EXECUTABLE` |

## Boundary

The CompiledLogicSpec is a hand-authored dry-run representation of a compiler pass for the valid synthetic LogicCard. It is not a runtime compiler output and not evidence.

The TestPlan bridge fixture is a dry-run planning object. It declares:

- `engine_run_status: NOT_RUN`
- `bridge_command_id: NONE`
- `bridge_expansion_authorized: false`
- `sidecar_expansion_authorized: false`
- `tauri_permission_expansion_authorized: false`
- `execution_authority: NONE_IN_M3`

## Source References

- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json`
- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`
- `docs/nullforge/architecture/ENGINE_BRIDGE_CONTRACT.md`

## Non-Claims

LF-T004 does not run ResearchCore Engine, execute a backtest, execute a strategy, create bridge commands, expand Tauri permissions, add sidecar behavior, add dependencies, activate AI/model/generator behavior, import full ES.zip, use private data, commit ES-derived fixtures, create EvidenceCard, create Visual Replay, start M4, generate an M4 package, or prove market edge, profitability, financial advice safety, product readiness, or public release readiness.
