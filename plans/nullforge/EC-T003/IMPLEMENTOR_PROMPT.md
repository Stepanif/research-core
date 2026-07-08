# EC-T003 Implementor Prompt

You are the EC-T003 implementor.

## Task

Create the M5 synthetic EvidenceCard fixture and manifest.

## Allowed Files

```text
fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json
fixtures/nullforge/m5/evidence_cards/MANIFEST.json
docs/nullforge/milestones/M5/M5_SYNTHETIC_EVIDENCECARD_FIXTURE.md
reports/nullforge/EC-T003/IMPLEMENTATION_REPORT.md
reports/nullforge/EC-T003/CHANGED_FILES.md
reports/nullforge/EC-T003/TEST_RESULTS.md
reports/nullforge/EC-T003/AUDITOR_PROMPT.md
```

## Requirements

- Fixture must include required fields from EC-T001.
- Fixture must reference only synthetic M2/M3/M4 repo-local artifacts or explicit placeholders.
- Fixture must label synthetic/non-authoritative status.
- Run artifacts must be placeholders, not evidence.
- JSON must parse.
- M6 remains paused.

## Forbidden

Do not use ES.zip, private/raw data, ES-derived fixtures, real engine output, bridge commands, sidecar behavior, Tauri permissions, dependency changes, AI/model activation, broker/live behavior, export/release files, or M6 work.
