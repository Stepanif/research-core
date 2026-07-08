# FC-T002 Implementor Prompt

Date: 2026-06-29

Create the FC-T002 00-07 to 15-volume crosswalk as a bounded docs/source-alignment artifact.

## Required Output

```text
docs/nullforge/milestones/M1.5/M1_5_VOLUME_CROSSWALK.md
reports/nullforge/FC-T002/IMPLEMENTATION_REPORT.md
reports/nullforge/FC-T002/CHANGED_FILES.md
reports/nullforge/FC-T002/TEST_RESULTS.md
reports/nullforge/FC-T002/AUDITOR_PROMPT.md
```

## Rules

- Preserve Volumes 00-07 as repo-managed planning source.
- Use classifications `KEEP`, `REPAIR`, `EXPAND`, `SPLIT`, `MERGE`, `DEFER`, and `SUPERSEDE_WITH_LINK`.
- Mark the target 15-volume pattern as candidate planning structure until FC-T003/FC-T004 and later audit/human acceptance.
- Do not implement M2.
- Do not change Tauri/bridge/sidecar/workspace behavior.
- Do not add dependencies.
- Do not import raw/private data or fixtures.
- Do not mutate an external vault.
- Do not execute Graphify unless separately approved.
- Do not change engine/package/schema/test/CI/release files.
- Do not promote product, release, trading, legal, trademark, or data-license claims.

## Checks

Run and record the FC-T002 required docs/evidence checks only.
