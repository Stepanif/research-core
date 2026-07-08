# M3 Null And Ablation Controls

Date: 2026-06-30
Ticket: LF-T005
Status: LF_T005_DECLARED_CONTROLS_SOURCE

## Purpose

LF-T005 attaches required controls to the valid M3 LogicCard, CompiledLogicSpec, and TestPlan dry-run fixtures.

| Artifact | Path | Status |
|---|---|---|
| Null/ablation policy | `docs/nullforge/logic/NULL_ABLATION_POLICY.md` | Policy source |
| Required-controls fixture | `fixtures/nullforge/m3/controls/required_controls_valid_breakout.json` | `DECLARED_NOT_RUN` |

## Control Coverage

| Control | Type | Status |
|---|---|---|
| `null.m3.synthetic.direction_flip.v1` | Null | Declared, not run |
| `null.m3.synthetic.delayed_entry.v1` | Null | Declared, not run |
| `ablation.m3.synthetic.remove_volume.v1` | Ablation | Declared, not run |

## Boundary

The controls are first-class requirements before future evidence interpretation. They do not produce evidence by declaration alone and they are not run by LF-T005.

The required-controls fixture declares:

- `controls_run_status: NOT_RUN`
- `engine_run_status: NOT_RUN`
- `bridge_command_id: NONE`
- `bridge_expansion_authorized: false`
- `sidecar_expansion_authorized: false`
- `tauri_permission_expansion_authorized: false`
- `execution_authority: NONE_IN_M3`

## Non-Claims

LF-T005 does not run ResearchCore Engine, execute controls, execute a strategy, execute a backtest, create bridge commands, expand Tauri permissions, add sidecar behavior, add dependencies, activate AI/model/generator behavior, import full ES.zip, use private data, commit ES-derived fixtures, create EvidenceCard, create Visual Replay, start M4, generate an M4 package, or prove market edge, profitability, financial advice safety, product readiness, or public release readiness.
