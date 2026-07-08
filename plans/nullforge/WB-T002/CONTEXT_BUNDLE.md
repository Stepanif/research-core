# WB-T002 Context Bundle

Date: 2026-06-29
Ticket: WB-T002 - Read-only Dataset Studio capability viewer
Milestone: M2 - Dataset Studio Fixture + DatasetCapabilityMap Proof
Branch: task/M2-dataset-studio-fixture-capability-proof

## Ticket Summary

WB-T002 displays the audited DCM-T002 DatasetCapabilityMap dry-run read-only in the existing NullForge desktop React/Tauri app. The ticket permits a narrow app-local UI update and related docs/plans/reports/audits only.

## Mission Slice

- Show the DS-T003 synthetic OHLCV tiny fixture capability map in the desktop app.
- Keep display static and read-only.
- Preserve the existing DA-T004/WB-T001 bridge smoke and artifact metadata boundaries.
- Do not add file reads, dataset import, bridge commands, sidecar behavior, Tauri permissions, dependencies, or runtime authority.

## Active Source Context

- docs/nullforge/CURRENT_STATUS.md: M1.5 is human accepted; M2 package generation was ready while M2 execution required separate authorization.
- docs/nullforge/SOURCE_INDEX.md: repo-local source navigation; app files are already bounded to DA-T004/WB-T001 proof surfaces.
- reports/nullforge/MB-T003/HUMAN_GATE_DECISION.md: M1.5 accepted as planning/context/source alignment; M2 implementation was not authorized until a later explicit block.
- Current user authorization: AUTHORIZE_M2_DATASET_STUDIO_PROOF_EXECUTION: YES, including WB-T002, with ES.zip/private data/Tauri permission/bridge/sidecar/dependency exclusions confirmed.
- Package M2_MILESTONE_BRIEF.md: M2 may prove synthetic fixture -> manifest -> DatasetCapabilityMap -> read-only capability display.
- Package TICKET_QUEUE.md: WB-T002 depends on DCM-T002 and existing WB-T001 app surface.
- Package HUMAN_GATE_TRIGGERS.md: stop before real/private data, ES-derived fixtures, Tauri permissions, bridge/sidecar expansion, dependencies, public/release claims, or M3 work.
- TICKETS/WB-T002_READ_ONLY_DATASET_STUDIO_CAPABILITY_VIEWER.md: allowed WB-T002 app-local viewer only if scoped and audited.

## Relevant Repo Files And Folders

- apps/nullforge-desktop/src/App.tsx: existing React UI with engine.cli_help_smoke invoke and read-only artifact metadata display.
- apps/nullforge-desktop/src/styles.css: existing desktop UI styling.
- docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json: DCM-T002 output to display statically.
- docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_DRY_RUN.md: summary of DCM-T002 dry-run result and non-claims.
- fixtures/nullforge/m2/synthetic_ohlcv_tiny.csv: DS-T003 synthetic fixture only.
- fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json: DS-T003 synthetic manifest.
- reports/audits for DS-T001 through DCM-T002: prior M2 ticket evidence, each committed with audit PASS.

## Current Repo State Summary

DS-T001, DS-T002, DS-T003, DCM-T001, and DCM-T002 are complete on the M2 execution branch with local commits and audit PASS. WB-T002 starts from a clean worktree after commit 2e9dacd.

## M2 Boundary Constraints

- Synthetic fixture only.
- No ES.zip import.
- No ES-derived or private data.
- No local absolute user path committed.
- No Tauri permission expansion.
- No bridge command expansion beyond engine.cli_help_smoke.
- No sidecar or process expansion.
- No dependency or package-manager changes.
- No M3 implementation.
- No public, product-readiness, trading, legal, or data-license claim promotion.

## Required Checks

- git status --short --untracked-files=all
- git diff --name-only
- git diff --check
- forbidden path diff check
- scope-specific rg scans
- app-local build check for the changed desktop UI, if available without dependency changes
- staged diff review before commit

## Human Gate Triggers

Stop if WB-T002 requires real/private data, ES.zip or ES-derived data, filesystem/workspace permission expansion, Tauri capability changes, bridge/sidecar expansion, new dependencies, ResearchCore Engine source/schema/test changes, CI/release work, public claims, or M3 work.

## Open Questions

None. Current authorization is sufficient for the scoped read-only viewer.

Ready for planner: YES
