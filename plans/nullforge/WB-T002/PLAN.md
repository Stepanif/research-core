# WB-T002 Plan

Date: 2026-06-29
Ticket: WB-T002 - Read-only Dataset Studio capability viewer

## Purpose

Add a narrow read-only Dataset Studio capability panel to the existing NullForge desktop app that displays the DCM-T002 output for the DS-T003 synthetic OHLCV tiny fixture.

## Source Context Used

- WB-T002 context bundle and manifest.
- M2 milestone brief, ticket queue, and human gate triggers from the authorized package.
- DCM-T002 JSON output and dry-run summary.
- Existing React app and stylesheet.

## Scope

Allowed files:

- apps/nullforge-desktop/src/App.tsx
- apps/nullforge-desktop/src/styles.css
- docs/nullforge/milestones/M2/M2_READ_ONLY_DATASET_STUDIO_VIEWER.md
- plans/nullforge/WB-T002/**
- reports/nullforge/WB-T002/**
- audits/nullforge/WB-T002/**

## Forbidden Actions

- ES.zip import or ES-derived fixture commit.
- Private/local data use.
- File read/import workflow in the app.
- Tauri permission or capability expansion.
- Bridge command expansion beyond existing engine.cli_help_smoke.
- Sidecar/process expansion.
- New dependencies, package-manager changes, or lockfile changes.
- Root engine/package/schema/test changes.
- M3 work or public/release/trading/financial-advice claims.

## Implementation Steps

1. Add static DatasetCapabilityMap data in App.tsx copied from audited DCM-T002 output.
2. Render a read-only DatasetCapabilityMap section with dataset metadata, status cards, and authority warnings.
3. Preserve the existing bridge smoke button and artifact metadata display without changing invoke behavior.
4. Add CSS for the new read-only panel and responsive layout.
5. Add a docs note explaining WB-T002 proof boundaries.
6. Create implementor reports and auditor prompt.
7. Run app-local and diff hygiene checks.
8. Fresh-audit the ticket and commit only after PASS.

## Tests And Checks Required

- git status --short --untracked-files=all
- git diff --name-only
- git diff --check
- forbidden path diff check
- rg scans for DCM/read-only/forbidden-boundary text
- pnpm --dir apps/nullforge-desktop build
- git diff --cached --name-only
- git diff --cached --check
- staged forbidden path review

## Security, Privacy, Data, And File Access Considerations

The app display is static in React source. It does not read the fixture, parse local paths, open files, import data, request filesystem permissions, invoke a new Tauri command, call network APIs, or claim market/trading validity. The displayed data remains synthetic-only proof metadata.

## Rollback Or Repair Route

If checks fail because of UI source or docs wording, repair within App.tsx, styles.css, or WB-T002 artifacts only. If a repair requires dependency, Tauri permission, bridge, sidecar, private data, ES.zip, schema, engine, or M3 changes, stop and create a human gate request.

## Human Gate Triggers

Any need for real/private data, ES.zip, Tauri permission expansion, bridge/sidecar expansion, dependencies, app runtime authority beyond static read-only display, or M3 work triggers a stop.

Ready for implementor: YES
