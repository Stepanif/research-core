# M5 EvidenceCard Contract

Date: 2026-07-01
Ticket: EC-T001
Status: EC_T001_CONTRACT_SOURCE

## Summary

EC-T001 adds the repo-local EvidenceCard contract for the M5 proof. The authoritative contract is `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md`.

M5 EvidenceCards are audit cards. They summarize synthetic traceability, visible controls, limitations, and allowed decision state. They are not marketing cards, market-edge proof, trading recommendations, financial advice, real ResearchCore Engine runs, real backtests, product validation, release readiness, or M6 authorization.

## Required Groups

The contract requires field groups for:

- identity;
- candidate;
- dataset;
- test;
- metrics;
- nulls and baselines;
- ablations;
- replay links;
- failures and limitations;
- audit and decision;
- source artifacts.

## Prior Artifact Boundary

M5 may reference:

- M2 synthetic DatasetCapabilityMap artifacts for dataset-shape traceability only;
- M3 LogicCard, CompiledLogicSpec, TestPlan, and required-control fixtures for candidate/test-intent traceability only;
- M4 Visual Replay artifacts for explanatory replay traceability only.

These references do not prove real engine execution, aggregate evidence, market edge, backtest validity, product readiness, release readiness, or financial advice safety.

## Decision Boundary

Allowed decision states are:

```text
CONTINUE_TESTING
PROMOTE_FOR_NEXT_TEST
REPAIR_REQUIRED
ARCHIVE
QUARANTINE
KILL
```

Promotion to the next test is blocked when nulls, baselines, ablations, sample size, source artifacts, audit status, or data boundary are missing, unsafe, or placeholder-only.

## Downstream Status

EC-T001 does not create fixtures, validation outputs, frontend changes, engine behavior, bridge behavior, sidecar behavior, dependencies, package changes, release artifacts, or M6 work.
