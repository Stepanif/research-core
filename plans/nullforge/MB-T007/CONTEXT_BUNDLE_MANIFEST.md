# MB-T007 Context Bundle Manifest

Date: 2026-07-01
Ticket: MB-T007

## Included Sources

| Path | Purpose |
|---|---|
| `reports/nullforge/MB-T006/HUMAN_GATE_DECISION.md` | M4 human gate and M5 carryforward. |
| `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md` | EC-T001 source. |
| `docs/nullforge/evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md` | EC-T002 source. |
| `docs/nullforge/evidence/SOURCE_ARTIFACT_BOUNDARY.md` | EC-T002 source. |
| `fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json` | EC-T003 fixture. |
| `fixtures/nullforge/m5/evidence_cards/MANIFEST.json` | EC-T003 manifest. |
| `docs/nullforge/evidence/EVIDENCECARD_DECISION_GATING.md` | EC-T004 source. |
| `docs/nullforge/evidence/EVIDENCECARD_VALIDATION_DRY_RUN.md` | EC-T005 source. |
| `docs/nullforge/evidence/EVIDENCECARD_INTERPRETATION_CHECKLIST.md` | EC-T005 source. |
| `apps/nullforge-desktop/src/App.tsx` | WB-T005 viewer. |
| `apps/nullforge-desktop/src/styles.css` | WB-T005 viewer styling. |
| `audits/nullforge/EC-T001` through `audits/nullforge/WB-T005` | Ticket audits. |

## Excluded Sources

| Source | Reason |
|---|---|
| M6 package/execution materials | M6 remains paused. |
| Real ResearchCore Engine outputs | M5 does not run engine behavior. |
| ES.zip, ES-derived rows, private/raw data | Forbidden. |
| Dependency, package-manager, Tauri permission, bridge, sidecar, release/export files | Outside MB-T007 scope. |
