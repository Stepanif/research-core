# PF-T003 Implementor Prompt

Date: 2026-06-29

Create the PF-T003 source refresh plan and update status/navigation.

## Required Outputs

```text
docs/nullforge/milestones/M1.5/M1_5_REPO_IMPORT_AND_SOURCE_REFRESH_PLAN.md
docs/nullforge/CURRENT_STATUS.md
docs/nullforge/SOURCE_INDEX.md
reports/nullforge/PF-T003/IMPLEMENTATION_REPORT.md
reports/nullforge/PF-T003/CHANGED_FILES.md
reports/nullforge/PF-T003/TEST_RESULTS.md
reports/nullforge/PF-T003/AUDITOR_PROMPT.md
```

## Rules

- Do not mark draft expanded volumes as final active source.
- Do not change Decision Ledger.
- Preserve accepted source hierarchy.
- Keep M2 paused.
- Do not implement M2.
- Do not change Tauri/bridge/sidecar/workspace behavior.
- Do not add dependencies.
- Do not import raw/private data or fixtures.
- Do not mutate an external vault.
- Do not execute Graphify unless separately approved.
- Do not change engine/package/schema/test/CI/release files.
- Do not promote product, release, trading, legal, trademark, or data-license claims.

## Checks

Run and record required docs/evidence checks only.
