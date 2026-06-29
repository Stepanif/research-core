# VLT-T001 Implementor Prompt

Date: 2026-06-29

Create the VLT-T001 vault authority boundary and architecture docs.

## Required Outputs

```text
docs/nullforge/vault/VAULT_AUTHORITY_BOUNDARY.md
docs/nullforge/vault/VAULT_ARCHITECTURE.md
reports/nullforge/VLT-T001/IMPLEMENTATION_REPORT.md
reports/nullforge/VLT-T001/CHANGED_FILES.md
reports/nullforge/VLT-T001/TEST_RESULTS.md
reports/nullforge/VLT-T001/AUDITOR_PROMPT.md
```

## Rules

- Define vault as design memory/navigation only, not repo truth.
- Do not create or mutate an external Obsidian vault folder.
- Do not put raw data, secrets, or current-status authority in vault docs.
- Do not implement M2.
- Do not change Tauri/bridge/sidecar/workspace behavior.
- Do not add dependencies.
- Do not import raw/private data or fixtures.
- Do not execute Graphify unless separately approved.
- Do not change engine/package/schema/test/CI/release files.
- Do not promote product, release, trading, legal, trademark, or data-license claims.

## Checks

Run and record required docs/evidence checks only.
