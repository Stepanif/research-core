# Acceptance - M8Z-D6A-T001

Generated: 2026-07-08

## Testable Criteria

- D5 design markdown files exist under `docs/nullforge/design/`.
- D4B/D4D approved reference images exist under `docs/nullforge/design/assets/design-reference/`.
- D5 source readme, manifest, checksum list, and source-boundary notes exist under `docs/nullforge/design/source/`.
- M8Z-D6A milestone control docs exist under `docs/nullforge/milestones/M8Z-D6A/`.
- `docs/nullforge/design/README.md` states the design authority status and explicitly says implementation is not authorized by the import.
- `docs/nullforge/CURRENT_STATUS.md` records the D6A docs-only design-authority import without claiming UI implementation, owner validation, packaging, release, or product validation.
- `docs/nullforge/SOURCE_INDEX.md` lists imported design docs/assets and milestone docs.
- `docs/nullforge/DECISION_LEDGER.md` records the design authority import decision and non-claims.
- T001 report artifacts exist.
- T001 audit returns `PASS`.

## Required Outputs

```text
plans/nullforge/M8Z-D6A-T001/CONTEXT_BUNDLE.md
plans/nullforge/M8Z-D6A-T001/CONTEXT_BUNDLE_MANIFEST.md
plans/nullforge/M8Z-D6A-T001/PLAN.md
plans/nullforge/M8Z-D6A-T001/ACCEPTANCE.md
plans/nullforge/M8Z-D6A-T001/IMPLEMENTOR_PROMPT.md
reports/nullforge/M8Z-D6A-T001/IMPLEMENTATION_REPORT.md
reports/nullforge/M8Z-D6A-T001/CHANGED_FILES.md
reports/nullforge/M8Z-D6A-T001/TEST_RESULTS.md
reports/nullforge/M8Z-D6A-T001/DESIGN_FILE_INVENTORY.md
reports/nullforge/M8Z-D6A-T001/CHECKSUMS_SHA256.txt
reports/nullforge/M8Z-D6A-T001/AUDITOR_PROMPT.md
audits/nullforge/M8Z-D6A-T001/AUDIT_REPORT.md
audits/nullforge/M8Z-D6A-T001/FINDINGS.md
audits/nullforge/M8Z-D6A-T001/REPAIR_PROMPT.md
```

## Required Commands And Checks

```text
git status --short --branch
git diff --name-only
git diff --stat
git diff --check
git ls-files | findstr /i "ES.zip"
forbidden path diff check
checksum generation for imported docs/assets/source files
design file inventory generation
```

## Forbidden Pass Conditions

The ticket cannot pass if any changed path is outside the allowed list, or if any change touches app code, ResearchCore Engine code, tests, package manifests, lockfiles, `.github`, private data, ES.zip, generated/build output, installer output, Tauri config, dependency configuration, or runtime behavior.

The ticket cannot pass if the docs imply D5 import authorizes UI implementation, M9/private alpha, release, packaged executable, product validation, trading validity, financial advice, AI/model activation, broker/live behavior, workspace activation, dataset import, bridge expansion, or sidecar expansion.

## Done Definition

Audit verdict is `PASS`, T001 changes are committed, and the worktree is clean before T002 starts.

## Auditor Focus

- Diff is docs/assets/report/audit only.
- Imported files match D5 source package intent.
- D5 design authority is recorded honestly as repo-local design guidance, not implementation authority.
- Required status/index/ledger updates are present and restrained.
- Required checks ran and outputs are recorded.
- No human gate trigger is present.
