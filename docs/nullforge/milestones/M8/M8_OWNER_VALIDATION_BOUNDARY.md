# M8 Owner-Validation Boundary

Date: 2026-07-04
Ticket: MVP-T006
Milestone: M8 Owner Validation Protocol
Status: Protocol boundary

## Purpose

M8 prepares a protocol Filip can use later to inspect the current narrow synthetic MVP integration proof. This document defines the boundary for that later owner validation. It does not record owner results and does not start M9 or private alpha.

## Protocol Scope

The owner-validation protocol may ask Filip to inspect only the repo-approved M7 synthetic flow and M8 protocol artifacts:

- M7 integration boundary and user-flow contract.
- M7 synthetic trace manifest linking accepted M2-M5 proof slices.
- M7 integration state model and handoff statuses.
- M7 traceability receipt and no-claim copy policy.
- M7 static read-only integrated MVP flow viewer.
- M8 owner task script, observation log, evidence receipt, decision rubric, and private-alpha hold docs.

## Evidence Classes

| Evidence class | Meaning | M8 handling |
|---|---|---|
| Synthetic technical proof | Repo-local artifacts created by accepted M2-M7 tickets. | May be referenced as synthetic proof only. |
| Owner observation | Filip's later structured observations while following the M8 protocol. | May be recorded only after human-provided evidence is explicitly supplied and authorized. |
| Owner decision | A later human decision to accept, hold, reject, repair, or continue testing. | Requires a separate human gate. |
| Non-evidence | Assumptions, inferred satisfaction, market value, trading performance, product readiness, or release readiness. | Must not be promoted as proof. |

## Synthetic-Vs-Real Rules

- Synthetic artifacts can demonstrate that a bounded workflow is documented and traceable.
- Synthetic artifacts do not demonstrate real ResearchCore Engine execution, real evidence, real dataset import, real workspace behavior, real owner success, product validation, market edge, trading validity, financial-advice safety, release readiness, or private-alpha readiness.
- Owner observations are not complete until Filip supplies the completed observation material and explicitly authorizes its recording.
- Owner preference, confusion, or friction may become a protocol signal, but it must not be broadened into a product-validation claim without a later human gate.

## Forbidden During M8 Protocol Setup

M8 protocol setup must not perform real engine runs, import ES.zip, use private/raw data, commit ES-derived fixtures, expand Tauri permissions or configuration, expand bridge or sidecar behavior, add dependencies, change workspace/filesystem behavior, activate AI/model behavior, activate broker/live behavior, build release artifacts, sign installers, push, merge, tag, publish, release, start private alpha, or start M9.

## Stop Gates

Stop and return a hold if M8 needs any forbidden scope, if owner-trial evidence is required but not supplied, or if any document pressures a product-validation, market-edge, release, private-alpha, trading-validity, or financial-advice claim.

## Current Verdict

M8 may prepare an owner-validation protocol only. Owner-result completion, product validation, M9 package generation, and private alpha remain paused.
