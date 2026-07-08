# Auditor Prompt - M8Z-D6A-T001

You are the independent auditor for `M8Z-D6A-T001`.

## Required Reads

```text
plans/nullforge/M8Z-D6A-T001/CONTEXT_BUNDLE.md
plans/nullforge/M8Z-D6A-T001/CONTEXT_BUNDLE_MANIFEST.md
plans/nullforge/M8Z-D6A-T001/PLAN.md
plans/nullforge/M8Z-D6A-T001/ACCEPTANCE.md
reports/nullforge/M8Z-D6A-T001/IMPLEMENTATION_REPORT.md
reports/nullforge/M8Z-D6A-T001/CHANGED_FILES.md
reports/nullforge/M8Z-D6A-T001/TEST_RESULTS.md
reports/nullforge/M8Z-D6A-T001/DESIGN_FILE_INVENTORY.md
reports/nullforge/M8Z-D6A-T001/CHECKSUMS_SHA256.txt
```

## Audit Focus

```text
Scope matched ticket.
Allowed/forbidden files and actions were respected.
D5 design docs and D4B/D4D reference images were imported.
Source manifest/checksum/boundary records were imported.
CURRENT_STATUS, SOURCE_INDEX, and DECISION_LEDGER are updated honestly.
No app-code, dependency, Tauri, bridge, workspace, dataset, sidecar, ResearchCore Engine, generated output, private data, release, M9/private alpha, AI/model, broker/live, trading, financial, or product-validation drift occurred.
Checks ran and skips are justified.
Human gates were not triggered.
```

## Required Outputs

```text
audits/nullforge/M8Z-D6A-T001/AUDIT_REPORT.md
audits/nullforge/M8Z-D6A-T001/FINDINGS.md
audits/nullforge/M8Z-D6A-T001/REPAIR_PROMPT.md
```

## Verdict

Return exactly one:

```text
PASS
HOLD
REJECT
```
