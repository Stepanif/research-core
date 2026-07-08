# Source Artifact Boundary

Date: 2026-07-01
Ticket: EC-T002
Milestone: M5 - EvidenceCard Proof
Status: EC_T002_SOURCE_BOUNDARY

## Purpose

This document defines which artifacts an M5 EvidenceCard may cite and what authority each citation has.

EvidenceCard source lists are traceability records. They do not create or replace canonical artifacts, run evidence, engine outputs, audits, or human gates.

## Authority Classes

| Authority class | Meaning | Examples |
|---|---|---|
| `CANONICAL_REPO_SOURCE` | Existing repo-local source or fixture with audited prior-ticket status. | M2/M3/M4 docs and synthetic fixtures. |
| `M5_SYNTHETIC_FIXTURE` | Synthetic M5 EvidenceCard fixture created by EC-T003. | Future `fixtures/nullforge/m5/` EvidenceCard JSON. |
| `DECLARED_PLACEHOLDER` | Explicitly missing or future artifact slot. | Run artifact refs before real engine execution exists. |
| `AUDIT_RECORD` | Ticket audit or human-gate record. | `audits/nullforge/<ticket>/AUDIT_REPORT.md`, `reports/nullforge/MB-T006/HUMAN_GATE_DECISION.md`. |
| `FORBIDDEN_SOURCE` | Material that must not be cited as usable evidence in M5. | ES.zip, private/raw data, ES-derived fixtures, broker/live data, unknown provenance. |

## Allowed Citation Boundaries

| Source type | May cite? | Authority limit |
|---|---:|---|
| M2 synthetic DatasetCapabilityMap docs/fixtures | Yes | Dataset shape and capability traceability only. |
| M3 LogicCard fixtures | Yes | Candidate definition traceability only. |
| M3 CompiledLogicSpec dry-run fixtures | Yes | Dry-run compiler-output fixture traceability only. |
| M3 TestPlan dry-run fixtures | Yes | Test intent traceability only. |
| M3 required control fixtures | Yes | Declared control requirement traceability only. |
| M4 ReplayCard/render-state fixtures | Yes | Explanatory replay traceability only. |
| M4 intrabar ambiguity policy | Yes | Limitation and non-claim traceability only. |
| M5 synthetic EvidenceCard fixture | Yes after EC-T003 | Contract demonstration only. |
| Real ResearchCore Engine run artifact | No for M5 | Not created or authorized. |
| ES.zip, private/raw data, ES-derived fixture | No | Forbidden. |
| UI-rendered card state | No as source of truth | Display only; cannot replace files or audit records. |

## UI And Card-State Boundary

The EvidenceCard fixture or viewer may display a source artifact list, but display state is not source authority.

- The source artifact list must point to repo-local files or explicit placeholders.
- A rendered panel does not prove that a run, audit, null, baseline, ablation, or source artifact exists.
- A missing source must remain visible as missing.
- The viewer must not read arbitrary files, import data, call bridge commands, start sidecars, execute ResearchCore Engine behavior, or create workspace artifacts.

## Promotion Blocking Rules

EvidenceCard copy must not use promotion language when:

- source artifacts are missing, ambiguous, or placeholder-only;
- nulls, baselines, or required ablations are missing;
- sample size is missing or placeholder-only;
- audit status is missing, hold, reject, quarantined, or incomplete;
- data boundary is unknown or unsafe;
- any source depends on ES.zip, private/raw data, ES-derived fixtures, broker/live behavior, or real engine execution not produced by audited scope.

## Forbidden Claims

EvidenceCard traceability must not imply:

- real aggregate evidence;
- market edge, profitability, or strategy validity;
- financial advice safety;
- real ResearchCore Engine execution;
- real backtest validity;
- product validation;
- M6 packaging readiness;
- export/share/public release readiness.

## M6 Status

M6 remains paused. EC-T002 does not authorize M6 package generation, implementation, release, export, installer, signing, updater, or public distribution.
