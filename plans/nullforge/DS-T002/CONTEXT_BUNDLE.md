# DS-T002 Context Bundle

Date: 2026-06-29
Ticket: DS-T002
Branch: task/M2-dataset-studio-fixture-capability-proof

## Ticket Summary

DS-T002 locks raw/full ES.zip outside the repo and defines the synthetic-first fixture policy for M2.

## Mission Slice

Create a docs-only policy that must be satisfied before DS-T003 creates the synthetic OHLCV fixture.

## Active Source Docs

- `docs/nullforge/milestones/M2/M2_DATASET_STUDIO_MANIFEST_CONTRACT.md`: DS-T001 manifest/object contract.
- `docs/nullforge/CURRENT_STATUS.md` and `docs/nullforge/SOURCE_INDEX.md`: M1.5 accepted; M2 execution now separately authorized by current human prompt.
- `reports/nullforge/MB-T003/HUMAN_GATE_DECISION.md`: earlier M1.5 gate authorized package generation only and no implementation execution.
- Current human prompt: explicitly authorizes M2 execution and confirms no ES.zip, ES-derived fixture, private data, permission, bridge, sidecar, dependency, or M3 expansion.
- Package `MILESTONE/M2_MILESTONE_BRIEF.md`, `TICKET_QUEUE.md`, and `HUMAN_GATE_TRIGGERS.md`.
- Package `TICKETS/DS-T002_RAW_DATA_ES_ZIP_EXCLUSION_AND_SYNTHETIC_FIXTURE_POLICY.md`.

## Relevant Repo Files/Folders

- `docs/nullforge/milestones/M2/`: target policy doc.
- `plans/nullforge/DS-T002/`, `reports/nullforge/DS-T002/`, `audits/nullforge/DS-T002/`.
- Fixture/data folders remain out of scope until DS-T003.

## Current Repo State Summary

DS-T001 committed with audit PASS. Repo was clean before DS-T002 work began.

## M2 Boundary Constraints

DS-T002 must not create fixture data. It only defines exclusion and synthetic fixture policy.

## Forbidden Actions

ES.zip import, ES-derived fixture commit, private/local data use, fixture creation, app/runtime work, Tauri permission changes, bridge/sidecar expansion, dependencies, CI/release, and M3 work.

## Required Checks

`git status --short --untracked-files=all`, `git diff --name-only`, `git diff --check`, forbidden-path diff check, and policy/boundary `rg` scans.

## Human Gate Triggers

Any need for real/private/raw data, ES.zip, ES-derived data, external workspace access, dependencies, Tauri permissions, bridge/sidecar expansion, or M3 work.

## Open Questions

None.

Ready for planner: YES
