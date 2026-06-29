# FC-T003 Implementor Prompt

Date: 2026-06-29

Create the FC-T003 full 15-volume map and expanded volume prompt index.

## Required Outputs

```text
docs/nullforge/milestones/M1.5/M1_5_FULL_CORPUS_MAP.md
docs/nullforge/milestones/M1.5/M1_5_EXPANDED_VOLUME_PROMPT_INDEX.md
reports/nullforge/FC-T003/IMPLEMENTATION_REPORT.md
reports/nullforge/FC-T003/CHANGED_FILES.md
reports/nullforge/FC-T003/TEST_RESULTS.md
reports/nullforge/FC-T003/AUDITOR_PROMPT.md
```

## Rules

- Treat prompts as drafting guidance only, not source truth.
- Preserve imported Volume 00-07 source authority.
- Do not generate FC-T004 draft volumes in this ticket.
- Do not implement M2.
- Do not change Tauri/bridge/sidecar/workspace behavior.
- Do not add dependencies.
- Do not import raw/private data or fixtures.
- Do not mutate an external vault.
- Do not execute Graphify unless separately approved.
- Do not change engine/package/schema/test/CI/release files.
- Do not promote product, release, trading, legal, trademark, or data-license claims.

## Checks

Run and record the required docs/evidence checks only.
