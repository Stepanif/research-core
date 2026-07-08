# WB-T002 Acceptance

Date: 2026-06-29
Ticket: WB-T002

## Acceptance Criteria

- AC-001: Context bundle and manifest exist.
- AC-002: Plan, acceptance, and implementor prompt exist.
- AC-003: The app displays the DCM-T002 DatasetCapabilityMap for the DS-T003 synthetic fixture read-only.
- AC-004: The viewer shows supported, unsupported, and approximate capability statuses without claiming real market coverage, product readiness, trading validity, financial advice safety, data-license clearance, or public release readiness.
- AC-005: The viewer does not read files, import datasets, use ES.zip, use ES-derived/private data, generate local absolute paths, or expose file bytes.
- AC-006: No Tauri permissions/capabilities, bridge commands, sidecar/process behavior, dependencies, package-manager files, root engine code, root schemas, tests, CI, release, broker/live, AI/model, or M3 work are changed.
- AC-007: Existing engine.cli_help_smoke behavior remains unchanged.
- AC-008: Implementation report, changed-files report, test-results report, and auditor prompt exist.
- AC-009: Required checks pass or failures are reported with HOLD.
- AC-010: Fresh audit artifacts exist and return PASS before commit.
