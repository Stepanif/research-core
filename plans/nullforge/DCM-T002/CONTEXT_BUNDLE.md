# DCM-T002 Context Bundle

Date: 2026-06-29
Ticket: DCM-T002
Branch: task/M2-dataset-studio-fixture-capability-proof

## Ticket Summary

DCM-T002 produces a deterministic DatasetCapabilityMap output for the DS-T003 synthetic fixture.

## Mission Slice

Generate a docs-local JSON map output and dry-run record using the synthetic fixture and DCM-T001 contract. No runtime code or dependencies are required.

## Active Source Docs

- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.csv`
- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_RECORD.md`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_CONTRACT.md`
- `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_SCHEMA.json`
- M2 package `TICKETS/DCM-T002_DATASETCAPABILITYMAP_DRY_RUN_FOR_SYNTHETIC_FIXTURE.md`

## Relevant Repo Files/Folders

- `docs/nullforge/milestones/M2/`: map output and dry-run record.
- `plans/nullforge/DCM-T002/`, `reports/nullforge/DCM-T002/`, `audits/nullforge/DCM-T002/`.

## Current Repo State Summary

DS-T001, DS-T002, DS-T003, and DCM-T001 are committed with audit PASS. Repo was clean before DCM-T002 work began.

## M2 Boundary Constraints

The map must not overclaim. Unsupported real-data capabilities must be `NO` or `APPROXIMATE` with limits.

## Forbidden Actions

ES.zip import, private/local data use, ES-derived data, app/runtime work, root schema changes, Tauri permission changes, bridge/sidecar expansion, dependencies, CI/release, and M3 work.

## Required Checks

Git checks, JSON parse, capability count/status checks, forbidden-path diff, and no-overclaim scans.

## Human Gate Triggers

Any need for real/private data, external data, dependencies, root schema/runtime changes, permission expansion, bridge/sidecar work, or M3 work.

## Open Questions

None.

Ready for planner: YES
