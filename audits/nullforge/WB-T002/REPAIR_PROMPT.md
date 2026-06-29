# WB-T002 Repair Prompt

Date: 2026-06-29
Ticket: WB-T002 - Read-only Dataset Studio capability viewer

Audit verdict: PASS

No repair is required.

If future drift is found, repair may only update:

- apps/nullforge-desktop/src/App.tsx
- apps/nullforge-desktop/src/styles.css
- docs/nullforge/milestones/M2/M2_READ_ONLY_DATASET_STUDIO_VIEWER.md
- plans/nullforge/WB-T002/**
- reports/nullforge/WB-T002/**
- audits/nullforge/WB-T002/**

Stop before any repair requiring ES.zip, ES-derived/private data, file import, Tauri permissions, bridge/sidecar expansion, dependencies, package-manager changes, root engine/schema/test changes, CI/release work, public claims, or M3 work.
