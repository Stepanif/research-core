# EvidenceCard Validation Dry Run

Date: 2026-07-01
Ticket: EC-T005
Milestone: M5 - EvidenceCard Proof
Status: EC_T005_VALIDATION_DRY_RUN_SOURCE

## Purpose

This document records a documentation-level validation dry-run for the synthetic EvidenceCard fixture:

```text
fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json
```

The dry-run checks structure and interpretation boundaries only. It is not a runtime validator, not a ResearchCore Engine run, not a real backtest, not aggregate evidence, not user validation, not product validation, and not M6 authorization.

## Dry-Run Checklist

| Check | Expected state | Synthetic fixture result |
|---|---|---|
| Required identity fields present | EvidenceCard id, schema version, title, date, milestone, ticket ref. | PASS |
| Candidate traceability present | LogicCard, CompiledLogicSpec, and TestPlan refs. | PASS |
| Dataset traceability present | Dataset manifest and DatasetCapabilityMap refs. | PASS |
| Source artifacts visible | Repo-local synthetic M2/M3/M4 refs plus placeholders. | PASS |
| Run artifact status visible | Missing/not-run placeholder is explicit. | PASS |
| Sample size visible | Synthetic replay-bar count and zero real trades/runs. | PASS |
| Metrics visible | Contract/display metrics only; no performance metrics. | PASS |
| Null/baseline status visible | Declared/not executed or placeholder status shown. | PASS |
| Ablation status visible | Declared/not executed status shown. | PASS |
| Replay links visible | ReplayCard and render-state refs are explanatory-only. | PASS |
| Limitations visible | Missing real run, controls, metrics, and synthetic-only data are listed. | PASS |
| Decision gate coherent | `CONTINUE_TESTING` matches missing execution/control evidence. | PASS |
| Promotion blocked | `PROMOTE_FOR_NEXT_TEST` listed in blocked actions. | PASS |
| Non-claim copy present | No edge, advice, real engine, backtest, release, or M6 claim. | PASS |
| Forbidden data absent | No ES.zip, ES-derived rows, private/raw, broker/live data. | PASS |

## Dry-Run Result

Result: PASS for synthetic contract validation.

The fixture is internally coherent as a synthetic EvidenceCard demonstration. It should remain in `CONTINUE_TESTING` until later scoped work creates and audits real run artifacts, executed controls, aggregate metrics, and any additional gates required by then-active source.

## Explicit Non-Claims

This dry-run does not prove:

- real ResearchCore Engine execution;
- real aggregate evidence;
- real backtest validity;
- market edge;
- financial advice safety;
- live readiness;
- product validation;
- user validation;
- release readiness;
- export/share readiness;
- M6 packaging readiness.

## M6 Status

M6 remains paused. EC-T005 does not authorize M6 package generation, implementation, export, release, signing, installer, updater, public distribution, or live behavior.
