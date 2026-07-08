# WB-T005 Context Bundle

Date: 2026-07-01
Ticket: WB-T005
Role: Context Curator
Status: READY_FOR_PLANNER

## Goal

Add a read-only static EvidenceCard proof viewer to the existing NullForge desktop frontend.

## Carryforward

- EC-T001 through EC-T005 created the EvidenceCard contract, traceability rules, synthetic fixture, decision-gating policy, validation dry-run, and interpretation checklist.
- M5 viewer scope is static and read-only.
- Existing M2 DatasetCapabilityMap, M3 Logic Factory, M4 Visual Replay, and DA-T004 bridge-smoke surfaces should remain intact as much as practical.
- M6 remains paused.

## Context Sources

| Source | Relevance |
|---|---|
| `fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json` | Static viewer data source copied into the UI. |
| `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md` | Required EvidenceCard field groups and non-claims. |
| `docs/nullforge/evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md` | Required panels and promotion blockers. |
| `docs/nullforge/evidence/EVIDENCECARD_DECISION_GATING.md` | Decision-state and non-claim copy. |
| `docs/nullforge/evidence/EVIDENCECARD_VALIDATION_DRY_RUN.md` | Validation dry-run result. |
| `apps/nullforge-desktop/src/App.tsx` | Existing static frontend proof surfaces. |
| `apps/nullforge-desktop/src/styles.css` | Existing frontend styling. |

## Boundaries

- WB-T005 may change only `App.tsx`, `styles.css`, and ticket plan/report/audit artifacts.
- The EvidenceCard viewer must be hardcoded/static and must not read fixture files at runtime.
- No dependencies, package-manager files, Tauri permissions, bridge commands, sidecar behavior, engine execution, workspace/file access, export/share/release behavior, or M6 work is authorized.

Ready for planner: YES
