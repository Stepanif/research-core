# VLT-T002 Implementor Prompt

Date: 2026-06-29

Create the repo-side VLT-T002 vault scaffold plan and note template docs.

## Required Outputs

```text
docs/nullforge/vault/VAULT_BASELINE_SCAFFOLD_PLAN.md
docs/nullforge/vault/VAULT_NOTE_TEMPLATES.md
docs/nullforge/vault/REPO_TO_VAULT_LINK_MAP.md
reports/nullforge/VLT-T002/IMPLEMENTATION_REPORT.md
reports/nullforge/VLT-T002/CHANGED_FILES.md
reports/nullforge/VLT-T002/TEST_RESULTS.md
reports/nullforge/VLT-T002/AUDITOR_PROMPT.md
```

## Rules

- Do not create or mutate an external Obsidian vault folder.
- Keep templates design memory/navigation only, not repo truth.
- Do not include raw/private datasets or secrets.
- Do not replace active source.
- Do not implement M2.
- Do not change Tauri/bridge/sidecar/workspace behavior.
- Do not add dependencies.
- Do not execute Graphify unless separately approved.
- Do not change engine/package/schema/test/CI/release files.
- Do not promote product, release, trading, legal, trademark, or data-license claims.

## Checks

Run and record required docs/evidence checks only.
