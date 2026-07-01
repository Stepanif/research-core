# WB-T005 Context Bundle Manifest

Date: 2026-07-01
Ticket: WB-T005

## Included Sources

| Path | Purpose |
|---|---|
| `fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json` | Synthetic EvidenceCard fixture. |
| `fixtures/nullforge/m5/evidence_cards/MANIFEST.json` | Fixture manifest. |
| `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md` | Contract baseline. |
| `docs/nullforge/evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md` | Required panels. |
| `docs/nullforge/evidence/SOURCE_ARTIFACT_BOUNDARY.md` | Source-artifact boundary. |
| `docs/nullforge/evidence/EVIDENCECARD_DECISION_GATING.md` | Decision gate. |
| `docs/nullforge/evidence/EVIDENCECARD_VALIDATION_DRY_RUN.md` | Validation dry-run. |
| `apps/nullforge-desktop/src/App.tsx` | Frontend implementation target. |
| `apps/nullforge-desktop/src/styles.css` | Frontend styling target. |

## Excluded Sources

| Source | Reason |
|---|---|
| `apps/nullforge-desktop/package.json`, lockfiles, `src-tauri/` | Dependencies, package manager, and Tauri permissions are forbidden. |
| Engine, bridge, sidecar, schemas, tests, CI, release files | Outside WB-T005 scope. |
| ES.zip, ES-derived rows, private/raw data | Forbidden. |
