# DS-T003 Context Bundle

Date: 2026-06-29
Ticket: DS-T003
Branch: task/M2-dataset-studio-fixture-capability-proof

## Ticket Summary

DS-T003 creates a deterministic synthetic OHLCV tiny fixture and fixture manifest.

## Mission Slice

Create only synthetic fixture artifacts and a short repo-local record. Do not use ES.zip, ES-derived rows, private/local data, app/runtime code, dependencies, permissions, bridge/sidecar behavior, or M3 work.

## Active Source Docs

- `docs/nullforge/milestones/M2/M2_DATASET_STUDIO_MANIFEST_CONTRACT.md`: manifest field contract.
- `docs/nullforge/milestones/M2/M2_RAW_DATA_EXCLUSION_AND_SYNTHETIC_FIXTURE_POLICY.md`: synthetic-only policy and quarantine rule.
- M2 package `M2_MILESTONE_BRIEF.md`, `TICKET_QUEUE.md`, and `HUMAN_GATE_TRIGGERS.md`.
- Package `TICKETS/DS-T003_SYNTHETIC_OHLCV_TINY_FIXTURE_AND_FIXTURE_MANIFEST.md`.
- Current human authorization prompt confirms synthetic fixture only and no ES.zip/private data.

## Relevant Repo Files/Folders

- `fixtures/nullforge/m2/`: DS-T003 synthetic fixture path.
- `docs/nullforge/milestones/M2/`: fixture record.
- `plans/nullforge/DS-T003/`, `reports/nullforge/DS-T003/`, `audits/nullforge/DS-T003/`.

## Current Repo State Summary

DS-T001 and DS-T002 are committed with audit PASS. Repo was clean before DS-T003 work began.

## M2 Boundary Constraints

Fixture data must be tiny, deterministic, and synthetic-only. It must not contain local absolute paths or market-validity claims.

## Forbidden Actions

ES.zip import, ES-derived fixture commit, private/local data use, app/runtime work, Tauri permission changes, bridge/sidecar expansion, dependencies, CI/release, and M3 work.

## Required Checks

Git status/diff checks, fixture row-count check, manifest provenance check, ES.zip/private path scans, and forbidden-path diff checks.

## Human Gate Triggers

Any real/private/raw data need, ES.zip-derived content, ambiguous provenance, dependency, permission, bridge/sidecar expansion, or M3 work.

## Open Questions

None.

Ready for planner: YES
