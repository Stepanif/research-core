# M7 Narrow MVP Integration Boundary

Date: 2026-07-04
Ticket: MVP-T001
Milestone: M7 Narrow MVP Integration
Status: M7 synthetic integration boundary source

## Purpose

M7 connects the already accepted M2 through M5 synthetic proof slices into one inspectable product-facing flow. It is an integration proof, not a new engine proof and not owner validation.

## Allowed Scope

- Link the accepted M2 synthetic DatasetCapabilityMap proof.
- Link the accepted M3 handwritten LogicCard, dry-run CompiledLogicSpec, dry-run TestPlan, and declared controls.
- Link the accepted M4 synthetic ReplayCard and render-state proof.
- Link the accepted M5 synthetic EvidenceCard proof.
- Present the linked flow as read-only static documentation, fixtures, and an app-local frontend surface.
- Preserve M8 as paused pending M7 audit PASS and separate human review.

## Forbidden Scope

- Real ResearchCore Engine execution.
- Real dataset import, ES.zip import, private data, raw data, or ES-derived fixture commit.
- Tauri permission, capability, or config expansion.
- Bridge command expansion beyond the existing DA-T004 `engine.cli_help_smoke`.
- Sidecar, process, workspace, filesystem, cloud, telemetry, broker/live, AI/model, installer, signing, updater, release, push, merge, or tag behavior.
- Dependency, package manager, schema, migration, CI, deployment, or large refactor changes.
- Market edge, trading validity, financial advice, product validation, owner validation, private alpha, public release, or release-readiness claims.

## Proof Boundary

M7 may prove that repo-local synthetic proof artifacts can be named, ordered, and displayed together. M7 does not prove that the ResearchCore Engine can execute the flow, that the flow produces evidence, or that a user has validated the product.

## Human Gate

M7 execution may stop at `M7_AUDIT_PASS_HUMAN_GATE_PENDING`. M8 remains paused unless a later human gate separately authorizes M8 owner-validation package generation or execution.
