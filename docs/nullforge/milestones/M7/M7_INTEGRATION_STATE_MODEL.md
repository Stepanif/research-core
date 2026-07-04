# M7 Integration State Model

Date: 2026-07-04
Ticket: MVP-T003
Milestone: M7 Narrow MVP Integration
Status: State model contract

## State Sequence

```text
M6_HUMAN_GATE_RECORDED
-> M7_EXECUTION_AUTHORIZED
-> M7_BOUNDARY_DEFINED
-> M7_SYNTHETIC_TRACE_READY
-> M7_STATE_MODEL_READY
-> M7_TRACEABILITY_RECEIPT_READY
-> M7_READ_ONLY_VIEWER_READY
-> M7_OWNER_TRIAL_READINESS_DRAFTED
-> M7_AUDIT_PASS_HUMAN_GATE_PENDING
-> M8_PAUSED_PENDING_HUMAN_REVIEW_AND_SEPARATE_AUTHORIZATION
```

## State Definitions

| State | Meaning | Required evidence |
|---|---|---|
| `M6_HUMAN_GATE_RECORDED` | Accepted M6 packaging/readiness boundary exists. | `reports/nullforge/MB-T008/HUMAN_GATE_DECISION.md` |
| `M7_EXECUTION_AUTHORIZED` | Human supplied explicit M7 execution authorization block. | Current execution prompt and package-review PASS record. |
| `M7_BOUNDARY_DEFINED` | MVP-T001 boundary and user-flow contract exist. | `docs/nullforge/milestones/M7/M7_NARROW_MVP_INTEGRATION_BOUNDARY.md` |
| `M7_SYNTHETIC_TRACE_READY` | MVP-T002 trace manifest exists. | `fixtures/nullforge/m7/mvp_trace/m7_synthetic_end_to_end_trace_manifest.json` |
| `M7_STATE_MODEL_READY` | This state model and transition contract exist. | MVP-T003 audit PASS. |
| `M7_TRACEABILITY_RECEIPT_READY` | MVP-T004 receipt/no-claim copy exists. | MVP-T004 audit PASS. |
| `M7_READ_ONLY_VIEWER_READY` | WB-T006 static integrated flow viewer exists. | WB-T006 audit PASS. |
| `M7_OWNER_TRIAL_READINESS_DRAFTED` | MVP-T005 owner-readiness checklist and M8 hold exist. | MVP-T005 audit PASS. |
| `M7_AUDIT_PASS_HUMAN_GATE_PENDING` | MB-T009 audit PASS and closeout are recorded. | MB-T009 audit PASS; no human acceptance yet. |
| `M8_PAUSED_PENDING_HUMAN_REVIEW_AND_SEPARATE_AUTHORIZATION` | M8 remains blocked until later human decision. | M7 closeout and final return block. |

## Invalid Transitions

- M7 states must not transition directly to owner validation.
- M7 states must not authorize M8 implementation or validation.
- M7 states must not move to release, installer, signing, updater, public distribution, broker/live, AI/model, or claim-promotion states.
- Any need for real engine execution, private/raw data, ES.zip, bridge expansion, sidecar/process expansion, workspace/filesystem expansion, or dependency changes must transition to a human stop state outside M7.
