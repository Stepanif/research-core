# Implementor Prompt - M8Z-D6A-T001

You are the implementor for `M8Z-D6A-T001`.

Read:

```text
plans/nullforge/M8Z-D6A-T001/CONTEXT_BUNDLE.md
plans/nullforge/M8Z-D6A-T001/CONTEXT_BUNDLE_MANIFEST.md
plans/nullforge/M8Z-D6A-T001/PLAN.md
plans/nullforge/M8Z-D6A-T001/ACCEPTANCE.md
```

## Task

Import the approved D5 NullForge design authority as docs/assets only.

## Must Do

```text
Copy D5 design docs to docs/nullforge/design/
Copy approved D4B/D4D reference images to docs/nullforge/design/assets/design-reference/
Copy D5 source readme, manifest, checksum list, and source-boundary notes to docs/nullforge/design/source/
Copy M8Z-D6A milestone control docs to docs/nullforge/milestones/M8Z-D6A/
Add docs/nullforge/design/README.md with inventory, authority, and explicit non-authorization
Update docs/nullforge/CURRENT_STATUS.md
Update docs/nullforge/SOURCE_INDEX.md
Update docs/nullforge/DECISION_LEDGER.md
Create required implementation reports and check outputs
```

## Must Not Do

```text
Do not edit app code.
Do not edit CSS/React/Tauri/Rust/Python implementation files.
Do not edit package manifests or lockfiles.
Do not add dependencies.
Do not change Tauri permissions/config.
Do not change workspace, dataset, bridge, sidecar, or ResearchCore Engine behavior.
Do not import ES.zip, private/raw data, build output, installer output, or secrets.
Do not claim release, packaged executable, owner validation, product validation, trading validity, financial advice, M9/private alpha, AI/model activation, or broker/live behavior.
```

## Required Report Files

```text
reports/nullforge/M8Z-D6A-T001/IMPLEMENTATION_REPORT.md
reports/nullforge/M8Z-D6A-T001/CHANGED_FILES.md
reports/nullforge/M8Z-D6A-T001/TEST_RESULTS.md
reports/nullforge/M8Z-D6A-T001/DESIGN_FILE_INVENTORY.md
reports/nullforge/M8Z-D6A-T001/CHECKSUMS_SHA256.txt
reports/nullforge/M8Z-D6A-T001/AUDITOR_PROMPT.md
```

## Required Checks

```text
git status --short --branch
git diff --name-only
git diff --stat
git diff --check
git ls-files | findstr /i "ES.zip"
forbidden path diff check
```

## Return Shape

```text
Branch/mode:
Files changed:
Commands/checks run:
Tests passed/failed/skipped:
Acceptance status:
Known issues:
Human gate triggered? YES/NO
Auditor prompt path:
```
