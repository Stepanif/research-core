# WB-T002 Implementor Prompt

Implement WB-T002 exactly as planned.

## Scope

Add a static read-only DatasetCapabilityMap panel to the existing NullForge desktop app using the audited DCM-T002 output. Keep all changes within:

- apps/nullforge-desktop/src/App.tsx
- apps/nullforge-desktop/src/styles.css
- docs/nullforge/milestones/M2/M2_READ_ONLY_DATASET_STUDIO_VIEWER.md
- reports/nullforge/WB-T002/**
- audits/nullforge/WB-T002/**

## Required Boundaries

Do not add file reads, dataset import, ES.zip, ES-derived data, private data, Tauri permissions, bridge commands, sidecar behavior, dependencies, package-manager changes, engine/schema/test changes, CI/release work, or M3 work.

## Required Evidence

Create implementation report, changed files, test results, auditor prompt, audit report, findings, and repair prompt. Run app-local build and diff hygiene checks. Commit only after PASS audit and staged diff review.
