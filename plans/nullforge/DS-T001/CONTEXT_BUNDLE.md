# DS-T001 Context Bundle

Date: 2026-06-29
Ticket: DS-T001
Branch: task/M2-dataset-studio-fixture-capability-proof

## Ticket Summary

DS-T001 defines the Dataset Studio proof object, dataset manifest contract, import states, and explicit non-claims.

## Mission Slice

Create a docs-only contract for the M2 Dataset Studio manifest. This ticket does not create fixtures,
schemas, app behavior, bridge behavior, dependencies, or runtime data access.

## Active Source Docs

- `docs/nullforge/CURRENT_STATUS.md`: M1.5 human accepted; M2 package generation was ready and implementation needed separate authorization.
- `docs/nullforge/SOURCE_INDEX.md`: M1.5 outputs are planning/source-alignment; draft corpus, vault, and Graphify remain non-authoritative.
- `docs/nullforge/milestones/M1.5/M1_5_HANDOFF.md`: M2 package generation was ready, implementation not yet authorized.
- `docs/nullforge/milestones/M1.5/M1_5_ACCEPTANCE.md`: M2 remained paused pending separate authorization.
- `reports/nullforge/MB-T003/HUMAN_GATE_DECISION.md`: M2 package generation authorized; implementation execution was not authorized by that earlier gate.
- Current human prompt: explicitly authorizes M2 Dataset Studio proof execution with no ES.zip, private data, permission, bridge, sidecar, dependency, or M3 expansion.
- Package `MILESTONE/M2_MILESTONE_BRIEF.md`: M2 proof target is synthetic fixture to manifest to DatasetCapabilityMap to read-only display.
- Package `MILESTONE/TICKET_QUEUE.md`: DS-T001 is first and docs-only.
- Package `MILESTONE/HUMAN_GATE_TRIGGERS.md`: stop before ES.zip, private data, permission, bridge, sidecar, dependency, source replacement, or M3 work.

## Relevant Repo Files/Folders

- `docs/nullforge/milestones/M2/`: target for the contract doc.
- `plans/nullforge/DS-T001/`, `reports/nullforge/DS-T001/`, `audits/nullforge/DS-T001/`: required ticket artifacts.
- Existing app, engine, schema, test, fixture, dependency, and CI paths are out of scope for DS-T001.

## Current Repo State

Start gate passed on `docs/M1.5-full-corpus-vault-baseline` at `b7389a9`; the M2 integration branch was created from that base.

## M2 Boundary Constraints

DS-T001 may document contracts only. It must not create data, import ES.zip, add schemas, change app/runtime behavior, or make product/release/trading claims.

## Forbidden Actions

Real/private data, ES.zip import, ES-derived fixture commit, Tauri permission expansion, bridge/sidecar expansion, new dependencies, M3 work, push, merge, and release/public claims.

## Required Checks

`git status --short --untracked-files=all`, `git diff --name-only`, `git diff --check`, forbidden-path diff check, and scope-specific text scans.

## Human Gate Triggers

Any need for real data, ES.zip, private data, permissions, bridge/sidecar, dependencies, source replacement, or M3 work triggers a stop.

## Open Questions

None for DS-T001.

Ready for planner: YES
