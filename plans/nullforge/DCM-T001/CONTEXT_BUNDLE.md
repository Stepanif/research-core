# DCM-T001 Context Bundle

Date: 2026-06-29
Ticket: DCM-T001
Branch: task/M2-dataset-studio-fixture-capability-proof

## Ticket Summary

DCM-T001 defines DatasetCapabilityMap statuses, capability categories, required fields, and quarantine conditions.

## Mission Slice

Create docs/schema contract artifacts only. Do not generate a capability-map output yet.

## Active Source Docs

- `docs/nullforge/milestones/M2/M2_DATASET_STUDIO_MANIFEST_CONTRACT.md`
- `docs/nullforge/milestones/M2/M2_RAW_DATA_EXCLUSION_AND_SYNTHETIC_FIXTURE_POLICY.md`
- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`
- M2 package `M2_MILESTONE_BRIEF.md`, `TICKET_QUEUE.md`, and `HUMAN_GATE_TRIGGERS.md`
- Package `TICKETS/DCM-T001_DATASETCAPABILITYMAP_CONTRACT_AND_SCHEMA.md`

## Relevant Repo Files/Folders

- `docs/nullforge/milestones/M2/`: contract and docs-local schema.
- `plans/nullforge/DCM-T001/`, `reports/nullforge/DCM-T001/`, `audits/nullforge/DCM-T001/`.

## Current Repo State Summary

DS-T001, DS-T002, and DS-T003 are committed with audit PASS. Repo was clean before DCM-T001 work began.

## M2 Boundary Constraints

DCM-T001 defines shape only. It must not generate output, add runtime code, change root schemas, or overclaim capability.

## Forbidden Actions

ES.zip import, private data, ES-derived fixture, app/runtime work, Tauri permission changes, bridge/sidecar expansion, dependencies, CI/release, and M3 work.

## Required Checks

Git status/diff checks, JSON parse check for docs-local schema, status vocabulary scan, and forbidden-path diff check.

## Human Gate Triggers

Any need for real/private data, ES.zip, root schema changes outside scoped docs, dependencies, permission expansion, bridge/sidecar work, or M3 work.

## Open Questions

None.

Ready for planner: YES
