# M7 End-To-End User Flow Contract

Date: 2026-07-04
Ticket: MVP-T001
Milestone: M7 Narrow MVP Integration
Status: User-flow contract for synthetic integration only

## Flow Spine

```text
M2 synthetic DatasetCapabilityMap
-> M3 handwritten LogicCard and dry-run TestPlan
-> M4 synthetic Visual Replay
-> M5 synthetic EvidenceCard
-> WB-T006 read-only integrated MVP flow viewer
-> MVP-T005 owner-trial readiness checklist and M8 hold
```

## Step Contract

| Step | Source | User-facing meaning | Non-claim |
|---|---|---|---|
| Dataset capability | `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json` | Shows what the tiny synthetic OHLCV fixture can and cannot support. | Not real data import, ES.zip support, license clearance, or trading validity. |
| Logic/TestPlan | `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json`; `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json`; `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json` | Shows a causally ordered handwritten candidate and dry-run test-plan reference. | Not generated logic, not an executable strategy, not a ResearchCore Engine run. |
| Controls | `fixtures/nullforge/m3/controls/required_controls_valid_breakout.json` | Shows required nulls and ablation before promotion. | Controls are declared, not executed. |
| Replay | `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json`; `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json` | Shows one synthetic explanatory replay episode. | Not aggregate evidence, not exact OHLC intrabar truth, not market edge. |
| EvidenceCard | `fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json` | Shows a synthetic audit-card summary with missing real evidence visible. | Not real evidence, not product validation, not release readiness. |
| Integrated viewer | `apps/nullforge-desktop/src/App.tsx`; `apps/nullforge-desktop/src/styles.css` | Shows the above sequence as one static read-only flow. | No runtime file reads, bridge expansion, workspace access, or new execution. |
| Owner-trial hold | `docs/nullforge/milestones/M7/M7_OWNER_TRIAL_READINESS_CHECKLIST.md` | Prepares what would need review before M8. | Does not start owner validation. |

## Required User Copy Posture

- Use "synthetic", "read-only", "trace", "fixture", "dry-run", and "not run" language.
- Do not use "validated", "ready for users", "release ready", "edge", "profitable", "advice", or "proven" language.
- Keep technical integration separate from owner validation.

## Stop Rule

If completing this flow requires real execution, imported/private data, new Tauri authority, new bridge/sidecar behavior, or dependency changes, M7 must stop for a separate human decision.
