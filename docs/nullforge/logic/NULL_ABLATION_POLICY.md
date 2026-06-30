# Null And Ablation Policy

Date: 2026-06-30
Ticket: LF-T005
Status: LF_T005_CONTROL_POLICY_SOURCE

## Purpose

Nulls and ablations are required controls for Logic Factory interpretation. They must be declared before any future run/evidence workflow and must stay attached to the LogicCard, CompiledLogicSpec, and TestPlan objects they control.

LF-T005 defines declared-only controls. It does not run controls, execute ResearchCore Engine logic, create EvidenceCards, or prove market edge.

## Required Policy

| Requirement | Rule |
|---|---|
| Declaration timing | Required nulls and ablations must be declared before any future engine run. |
| Candidate linkage | Each control must name the parent LogicCard, CompiledLogicSpec, and TestPlan fixture. |
| No-leakage | Controls must preserve timing, split, and known-at boundaries. |
| Non-evidence | A declared control is not evidence and cannot promote a candidate. |
| No generator authority | Generated control suggestions, if later authorized, remain quarantined until human review and compiler/audit checks. |
| No execution authority | LF-T005 controls are `DECLARED_NOT_RUN`. |

## Required Control Families For M3

| Control family | Purpose | M3 fixture example |
|---|---|---|
| Direction flip null | Tests whether direction is arbitrary by inverting the candidate intent. | `null.m3.synthetic.direction_flip.v1` |
| Delayed entry null | Tests sensitivity to delaying entry by one additional synthetic bar. | `null.m3.synthetic.delayed_entry.v1` |
| Remove volume ablation | Tests whether the volume confirmation component matters to the candidate structure. | `ablation.m3.synthetic.remove_volume.v1` |

## Non-Claims

This policy does not prove or authorize market edge, profitability, financial advice, real ResearchCore Engine execution, real backtests, full ES.zip import, private-data handling, ES-derived fixture safety, bridge expansion, sidecar behavior, Tauri permission expansion, dependency changes, EvidenceCard, Visual Replay, product readiness, public release readiness, M4 package generation, or M4 implementation.
