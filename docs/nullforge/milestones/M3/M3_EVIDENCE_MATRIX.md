# M3 Evidence Matrix

Date: 2026-06-30
Milestone: M3 - Logic Factory Compiler Proof

| Claim | Evidence | Verdict | Non-claim |
|---|---|---|---|
| LogicCard contract exists | `docs/nullforge/logic/LOGICCARD_CONTRACT.md`; LF-T001 audit | PASS | Not runnable strategy behavior. |
| Compiler validation/no-leakage contract exists | `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`; LF-T002 audit | PASS | Not a runtime compiler. |
| Handwritten valid/HOLD/REJECT LogicCard fixtures exist | `fixtures/nullforge/m3/logiccards/`; LF-T003 audit | PASS | Not generated logic, not evidence. |
| Dry-run CompiledLogicSpec exists | `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json`; LF-T004 audit | PASS | Not engine output or market evidence. |
| Dry-run TestPlan bridge fixture exists | `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json`; LF-T004 audit | PASS | Not an engine run or bridge expansion. |
| Null/ablation required controls are visible | `docs/nullforge/logic/NULL_ABLATION_POLICY.md`; `fixtures/nullforge/m3/controls/required_controls_valid_breakout.json`; LF-T005 audit | PASS | Controls are declared, not run. |
| Static read-only Logic Factory viewer exists | `docs/nullforge/milestones/M3/M3_READ_ONLY_LOGIC_FACTORY_VIEWER.md`; `apps/nullforge-desktop/src/App.tsx`; `apps/nullforge-desktop/src/styles.css`; WB-T003 audit | PASS | No runtime file reads, compiler execution, TestPlan execution, bridge expansion, or permission expansion. |
| M3 closeout exists | `docs/nullforge/milestones/M3/M3_HANDOFF.md`; MB-T005 audit | PASS | Human acceptance remains pending; M4 remains paused. |

## Check Evidence

- LF-T003, LF-T004, and LF-T005 JSON parse checks passed.
- WB-T003 app-local build passed with `pnpm --dir apps/nullforge-desktop build`.
- MB-T005 docs/diff/scope/boundary checks passed.

## Residual Evidence Gaps

- No runtime compiler proof.
- No generated-logic proof.
- No real ResearchCore Engine run.
- No real backtest.
- No full TestPlan execution.
- No Visual Replay.
- No EvidenceCard.
- No full ES.zip support.
- No private-data handling.
- No ES-derived fixture safety proof.
- No bridge expansion, sidecar expansion, or Tauri permission expansion.
- No market edge, trading validity, financial advice, legal, trademark, data-license, product readiness, public release, M4 package generation, or M4 implementation proof.
