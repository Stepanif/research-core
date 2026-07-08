# M8 Evidence-Capture Receipt

Date: 2026-07-04
Ticket: MVP-T008
Milestone: M8 Owner Validation Protocol
Status: Receipt template

## Purpose

This receipt defines how a later owner-provided observation package can be acknowledged. It is a template only. Codex must not fill it, infer owner evidence, or record owner validation without a separate explicit human authorization.

## Receipt Preconditions

Before this receipt can be completed in a later run:

- Filip must supply the owner-trial evidence explicitly.
- The evidence must identify the branch, commit, artifacts inspected, and observation date.
- The authorization must explicitly allow recording the supplied evidence.
- The evidence must not contain private/raw data, ES.zip content, secrets, broker/live credentials, or ES-derived fixtures.

## Blank Receipt Fields

```text
Receipt ID:
Owner/reviewer:
Date supplied:
Branch/commit inspected:
Artifacts inspected:
Observation log path or supplied text:
Decision rubric path:
Authorization block reference:
Private-data check:
ES.zip / ES-derived fixture check:
Forbidden-claim check:
```

## Evidence Boundary

A completed receipt may prove only that owner observations were supplied and recorded under an accepted protocol. It does not by itself prove product validation, market edge, trading validity, financial-advice safety, private-alpha readiness, release readiness, real ResearchCore Engine execution, real dataset import, or public distribution readiness.

## Required Receipt Statements

Any later completed receipt must state:

- Whether evidence is complete or partial.
- Whether any observation is subjective.
- Whether any owner request implies future repair, continue-testing, or hold.
- Whether claim language must be reduced because evidence is insufficient.
- Whether any stop gate was triggered.

## Stop Gates

Do not record evidence if it requires forbidden private data, ES.zip, ES-derived fixture commits, real engine runs, dependency changes, Tauri permission/config changes, bridge/sidecar/workspace expansion, release work, AI/model activation, broker/live behavior, market-edge claims, trading-validity claims, financial-advice claims, product-validation claims, or private-alpha authorization.
