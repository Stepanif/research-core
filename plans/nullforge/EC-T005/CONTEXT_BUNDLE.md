# EC-T005 Context Bundle

Date: 2026-07-01
Ticket: EC-T005
Role: Context Curator
Status: READY_FOR_PLANNER

## Goal

Create a dry-run validation checklist for the synthetic EvidenceCard and a first-user interpretation checklist.

## Carryforward

- EC-T001 defined required EvidenceCard fields and statuses.
- EC-T002 defined required panels and source traceability.
- EC-T003 created the synthetic EvidenceCard fixture.
- EC-T004 defined decision gating and non-claim copy.
- M6 remains paused.

## Relevant Context

| Source | Relevance |
|---|---|
| `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md` | Required field groups. |
| `docs/nullforge/evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md` | Required panels and promotion blockers. |
| `docs/nullforge/evidence/SOURCE_ARTIFACT_BOUNDARY.md` | Source authority and placeholder rules. |
| `docs/nullforge/evidence/EVIDENCECARD_DECISION_GATING.md` | Decision state and mandatory copy. |
| `fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json` | Synthetic fixture to dry-run validate. |
| `fixtures/nullforge/m5/evidence_cards/MANIFEST.json` | Fixture manifest. |
| `docs/nullforge/visual_replay/VISUAL_REPLAY_CONTRACT.md` | Replay is explanatory only. |

## Boundaries

- EC-T005 creates docs only.
- The dry-run is checklist validation of a synthetic fixture, not runtime validation.
- The interpretation checklist is a proposed first-user review checklist and does not claim actual user validation happened.
- No engine, app, bridge, sidecar, dependency, Tauri permission, data import, release/export, or M6 work is authorized.

Ready for planner: YES
