# MB-T004 Acceptance

Date: 2026-06-29
Ticket: MB-T004

## Acceptance Criteria

- AC-001: MB-T004 context bundle and manifest exist.
- AC-002: MB-T004 plan, acceptance, and implementor prompt exist.
- AC-003: M2 handoff, acceptance, evidence matrix, and limitations/non-claims docs exist.
- AC-004: DS-T001, DS-T002, DS-T003, DCM-T001, DCM-T002, WB-T002, and MB-T004 audit artifacts exist and return PASS.
- AC-005: CURRENT_STATUS and SOURCE_INDEX are updated to M2 audit PASS / human gate pending / M3 paused.
- AC-006: M2 proof is bounded to manifest/object contract, raw-data/ES.zip exclusion policy, synthetic OHLCV tiny fixture and manifest, DatasetCapabilityMap contract/schema, DCM dry-run output, and static read-only viewer.
- AC-007: No real/private data, ES.zip import, ES-derived fixture, Tauri permission/capability expansion, bridge/sidecar expansion, dependencies, package-manager changes, root engine/schema/test changes, CI/release, broker/live, AI/model, public claim, human acceptance overclaim, or M3 work is introduced.
- AC-008: Required docs/diff/scope checks pass or failures are reported with HOLD.
- AC-009: Security/privacy/data/file-access boundaries are explicitly preserved.
- AC-010: Commit is created only after PASS audit and staged diff review.
