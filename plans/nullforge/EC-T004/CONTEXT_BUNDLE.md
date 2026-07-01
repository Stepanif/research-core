# EC-T004 Context Bundle

Date: 2026-07-01
Ticket: EC-T004
Role: Context Curator
Status: READY_FOR_PLANNER

## Goal

Define EvidenceCard decision gates and non-claim copy for continue testing, promote for next research test, repair, archive, quarantine, and kill.

## Carryforward

- EC-T001 defines EvidenceCard statuses and required field groups.
- EC-T002 requires visible controls, source artifacts, limitations, and promotion blockers.
- EC-T003 synthetic fixture uses `CONTINUE_TESTING` because real execution, nulls, baselines, ablations, and aggregate metrics are absent.
- M6 remains paused.

## Relevant Context

| Source | Relevance |
|---|---|
| `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md` | Status and decision-state baseline. |
| `docs/nullforge/evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md` | Required panels and missing-evidence rules. |
| `docs/nullforge/evidence/SOURCE_ARTIFACT_BOUNDARY.md` | Canonical source and placeholder boundary. |
| `fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json` | Synthetic card demonstrating blocked promotion. |
| `docs/nullforge/milestones/M4/M4_HANDOFF.md` | M4 non-claims and M5 scope. |
| M5 package `MILESTONE/BOUNDARY_CHECKLIST.md` | M6 pause and forbidden scope. |

## Boundaries

- EC-T004 creates docs only.
- Promotion must mean only promotion to the next research test.
- Missing nulls, baselines, ablations, sample size, source artifacts, audit status, or data boundary must block promotion.
- Non-financial-advice and no-live-readiness copy is mandatory.

Ready for planner: YES
