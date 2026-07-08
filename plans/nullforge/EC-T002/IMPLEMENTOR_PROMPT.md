# EC-T002 Implementor Prompt

You are the EC-T002 implementor.

## Task

Create docs that define EvidenceCard traceability, required panels, and source-artifact boundaries.

## Allowed Files

```text
docs/nullforge/evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md
docs/nullforge/evidence/SOURCE_ARTIFACT_BOUNDARY.md
reports/nullforge/EC-T002/IMPLEMENTATION_REPORT.md
reports/nullforge/EC-T002/CHANGED_FILES.md
reports/nullforge/EC-T002/TEST_RESULTS.md
reports/nullforge/EC-T002/AUDITOR_PROMPT.md
```

## Requirements

- Define traceability answers for dataset/capability map, logic card, compiled spec, test plan, run/artifact placeholders, replay examples, and decision record.
- Define required panels for sample size, metrics, null/baseline status, ablation status, limitations, failures, source artifacts, replay links, and audit decision.
- Define missing-control and missing-source gating.
- State that UI/card state cannot replace canonical source artifacts or run evidence.
- Preserve M6 paused and M5 synthetic-only scope.

## Forbidden

Do not change fixtures, app code, engine code, schemas, tests, CI, dependencies, bridge commands, sidecar behavior, Tauri permissions/capabilities, private/raw data, release files, or M6 material.
