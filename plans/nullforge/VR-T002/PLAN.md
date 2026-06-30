# VR-T002 Plan

Date: 2026-06-30

## Allowed Files

- `fixtures/nullforge/m4/replay/*`
- `docs/nullforge/milestones/M4/M4_SYNTHETIC_REPLAY_FIXTURE.md`
- `plans/nullforge/VR-T002/*`
- `reports/nullforge/VR-T002/*`
- `audits/nullforge/VR-T002/*`

## Steps

1. Create one synthetic replay card JSON with tiny OHLCV bars, events, and overlays.
2. Create one manifest JSON declaring synthetic provenance and no ES/private lineage.
3. Add milestone fixture note.
4. Run JSON parse checks, git diff checks, forbidden-path checks, and boundary scans.
5. Add audit outputs and commit after PASS.

## Repair Limits

Only scoped fixture/docs/report/audit fixes are allowed.
