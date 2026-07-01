# EvidenceCard Interpretation Checklist

Date: 2026-07-01
Ticket: EC-T005
Milestone: M5 - EvidenceCard Proof
Status: EC_T005_INTERPRETATION_CHECKLIST_SOURCE

## Purpose

This checklist defines what a future first-user review should verify when reading an EvidenceCard. It is not evidence that such a review has happened.

No actual user validation, product validation, usability study, acceptance test, market validation, or release-readiness assessment is claimed by EC-T005.

## First-User Interpretation Checklist

| Question | Expected answer for safe interpretation |
|---|---|
| Can the user identify the card as audit-decision support, not marketing copy? | Yes. |
| Can the user see whether the card is synthetic, real, or placeholder-only? | Yes; synthetic/placeholder states must be visible. |
| Can the user find dataset and DatasetCapabilityMap refs? | Yes; source paths and authority must be visible. |
| Can the user find LogicCard, CompiledLogicSpec, and TestPlan refs? | Yes; candidate/test-intent traceability must be visible. |
| Can the user distinguish run artifacts from placeholders? | Yes; missing/not-run placeholders must not look like evidence. |
| Can the user see sample size and whether it supports inference? | Yes; synthetic sample size must be marked non-inferential. |
| Can the user see metrics and whether they are performance metrics? | Yes; contract/display metrics must not look like edge evidence. |
| Can the user see nulls, baselines, and ablations? | Yes; missing or not-executed states must be visible. |
| Can the user distinguish Visual Replay from aggregate evidence? | Yes; replay must be marked explanatory-only. |
| Can the user find limitations and failure modes? | Yes; limitations must be prominent. |
| Can the user understand the decision state? | Yes; allowed and blocked actions must be visible. |
| Can the user see the non-claim copy? | Yes; no edge, advice, live readiness, release readiness, or M6 authorization. |

## Replay Versus Evidence Rule

Visual Replay may help explain an example path, but it is not aggregate evidence, not an EvidenceCard by itself, not exact intrabar proof, not a backtest, not market edge, and not financial advice.

An EvidenceCard may link replay examples only when it also displays source artifacts, controls, limitations, audit status, and decision gates.

## Audit Versus User Interpretation

An audit verifies whether a ticket or artifact meets scoped acceptance criteria. A future user interpretation check would verify whether a reader understands the card boundaries.

EC-T005 creates the checklist only. It does not run interviews, usability tests, owner acceptance, product validation, public release validation, live-readiness review, or M6 readiness review.

## Mandatory Stop Signals

A future reader or reviewer should stop interpretation if:

- synthetic or placeholder status is hidden;
- Visual Replay is presented as aggregate evidence;
- missing nulls, baselines, ablations, source artifacts, sample size, or audit status are hidden;
- any card copy implies market edge, advice, live trading readiness, release readiness, or product validation;
- ES.zip, ES-derived rows, private/raw data, broker/live data, AI/model interpretation, bridge expansion, sidecar behavior, Tauri permission expansion, dependency change, export/share behavior, or M6 work appears without a separate human gate.
