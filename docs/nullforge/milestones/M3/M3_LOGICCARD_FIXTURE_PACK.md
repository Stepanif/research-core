# M3 LogicCard Fixture Pack

Date: 2026-06-30
Ticket: LF-T003
Status: LF_T003_HANDWRITTEN_FIXTURE_SOURCE

## Purpose

This fixture pack provides three handwritten LogicCard examples for the M3 Logic Factory compiler proof:

| Fixture | Expected compiler result | Purpose |
|---|---|---|
| `fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json` | `COMPILE_PASS` | Valid deterministic LogicCard using only accepted synthetic M2 fixture/DCM references. |
| `fixtures/nullforge/m3/logiccards/hold_ambiguous_intrabar_logiccard.json` | `COMPILE_HOLD` | Repairable ambiguous intrabar stop/target policy. |
| `fixtures/nullforge/m3/logiccards/reject_future_leakage_logiccard.json` | `COMPILE_REJECT` | Future-looking `next_bar_close` input that must be rejected. |

## Provenance

All three fixtures are hand-authored under LF-T003. They are synthetic, deterministic, repo-local test fixtures. No AI/model/generator behavior was activated to create executable strategy logic. No full ES.zip, ES-derived rows, broker exports, private data, local workspace data, or local absolute paths are included.

## Source References

The fixtures reference:

- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`
- `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`

## Non-Claims

The fixture pack does not prove market edge, profitability, trading validity, financial advice safety, real ResearchCore Engine execution, real backtest behavior, full ES.zip support, private-data handling, ES-derived fixture safety, product readiness, public release readiness, EvidenceCard, Visual Replay, M4 package generation, or M4 implementation.

`COMPILE_PASS` in this fixture pack means only that a handwritten LogicCard is expected to satisfy the docs-local compiler validation contract in a later dry-run fixture. It is not evidence and must not be promoted as a claim.
