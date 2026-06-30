# M3 Read-Only Logic Factory Viewer

Date: 2026-06-30
Ticket: WB-T003
Status: WB_T003_STATIC_VIEWER_SOURCE

## Purpose

WB-T003 adds a static read-only Logic Factory proof viewer to the existing desktop shell.

## Displayed M3 Proof Metadata

The viewer displays:

- valid LogicCard expected `COMPILE_PASS`;
- ambiguous intrabar LogicCard expected `COMPILE_HOLD`;
- future-leakage LogicCard expected `COMPILE_REJECT`;
- dry-run CompiledLogicSpec status;
- dry-run TestPlan status;
- declared-not-run null/ablation controls;
- read-only fixture references and M3 non-claims.

## Implementation Boundary

The viewer is static React UI in:

- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`

It does not read fixture files at runtime, import datasets, execute compiler logic, execute TestPlans, call a new bridge command, request Tauri filesystem or process permissions, add sidecar behavior, add dependencies, or generate runtime proof artifacts.

The existing `engine.cli_help_smoke` bridge remains unchanged and is still the only implemented bridge command.

## Non-Claims

WB-T003 does not prove generated logic usefulness, market edge, profitability, strategy validity, financial advice safety, real ResearchCore Engine execution, real backtest behavior, full ES.zip support, private-data handling, ES-derived fixture safety, product readiness, public release readiness, EvidenceCard, Visual Replay, M4 package generation, or M4 implementation.
