# M5 Synthetic EvidenceCard Fixture

Date: 2026-07-01
Ticket: EC-T003
Status: EC_T003_SYNTHETIC_FIXTURE_SOURCE

## Summary

EC-T003 adds a tiny synthetic EvidenceCard fixture and manifest:

```text
fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json
fixtures/nullforge/m5/evidence_cards/MANIFEST.json
```

The fixture demonstrates the EC-T001 EvidenceCard contract and EC-T002 traceability rules. It is synthetic, non-authoritative, and not execution evidence.

## Source Chain

The fixture references only repo-local synthetic prior proof artifacts:

- M2 synthetic DatasetCapabilityMap: `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`
- M3 LogicCard: `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json`
- M3 CompiledLogicSpec: `fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json`
- M3 TestPlan: `fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json`
- M3 required controls: `fixtures/nullforge/m3/controls/required_controls_valid_breakout.json`
- M4 ReplayCard: `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json`
- M4 render state: `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json`

## Fixture Boundaries

- Run artifacts are placeholders only.
- Nulls, baselines, and ablations are declared but not executed.
- Sample size and metrics are contract-demonstration fields only.
- Decision state is `CONTINUE_TESTING`.
- Promotion language is blocked.
- M6 remains paused.

## Non-Claims

This fixture does not prove real ResearchCore Engine execution, real aggregate evidence, real backtest validity, market edge, financial advice safety, product validation, release readiness, export/share readiness, or M6 packaging readiness.

No ES.zip, ES-derived rows, private/raw data, broker/live data, bridge expansion, sidecar expansion, Tauri permission expansion, dependency change, AI/model activation, or release behavior is introduced by EC-T003.
