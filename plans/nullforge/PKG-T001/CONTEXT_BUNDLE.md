# PKG-T001 Context Bundle

Date: 2026-07-01
Ticket: PKG-T001 - Windows packaging boundary, threat model, and non-release claims
Role: Context Curator

## Sources Read

- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md
- docs/nullforge/M1_HANDOFF.md
- docs/nullforge/milestones/M1.5/ source set through SOURCE_INDEX summary
- docs/nullforge/milestones/M2/ source set through SOURCE_INDEX summary
- docs/nullforge/milestones/M3/ source set through SOURCE_INDEX summary
- docs/nullforge/milestones/M4/ source set through SOURCE_INDEX summary
- docs/nullforge/milestones/M5/M5_HANDOFF.md
- reports/nullforge/MB-T007/HUMAN_GATE_DECISION.md
- package MILESTONE/MILESTONE_BRIEF.md
- package MILESTONE/TICKET_QUEUE.md
- package BOUNDARY_CHECKLIST.md

## Accepted Prior State

M5 is human accepted only as a narrow synthetic EvidenceCard proof. The human gate authorizes M6 Windows Packaging Spike package generation only and keeps M6 implementation paused until package review and separate explicit execution authorization. This M6 run has that explicit execution authorization, but it remains bounded to packaging-spike documentation, inventory, command planning, gate matrices, handoff, and audit artifacts.

The current desktop proof is narrow: app-local Tauri/React/Vite scaffold, one temporary dev-only bridge command `engine.cli_help_smoke`, read-only proof surfaces, and prior app-local install/build proof. The repo does not prove a public release, installer, signing, updater, packaged sidecar, customer installability, product validation, legal/trademark clearance, or M7/MVP integration.

## M6 Boundary Inputs

M6 may create docs, plans, reports, audits, bounded packaging readiness records, inventories, command plans, stop-gate checklists, evidence manifests, and owner runbooks. It must stop before dependency/package-manager changes, Tauri permission/capability/config expansion, bridge command expansion, sidecar/process expansion, installer/signing/updater/public release work, generated build outputs being committed, private/raw data, ES.zip, AI/model behavior, broker/live behavior, or M7/MVP integration.

## Ticket-Specific Context

PKG-T001 should establish the Windows packaging boundary, threat model, and non-release claim posture. It should not inspect or run build/package commands. It may create a repo-local packaging boundary document under `docs/nullforge/packaging/` and the standard ticket artifacts.

## Planner Inputs

- The M6 acceptance criteria require every ticket to receive fresh audit PASS.
- M7 remains paused until human acceptance after M6 closeout.
- Forbidden scope is represented as stop rules, not implementation tasks.

Ready for planner: YES
