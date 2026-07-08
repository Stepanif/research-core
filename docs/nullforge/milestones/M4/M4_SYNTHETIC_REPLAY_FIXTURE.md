# M4 Synthetic Replay Fixture

Date: 2026-06-30
Ticket: VR-T002

## Summary

VR-T002 adds a synthetic-only Visual Replay fixture pack under `fixtures/nullforge/m4/replay/`.

Included files:

- `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json`
- `fixtures/nullforge/m4/replay/MANIFEST.json`

## Provenance

The fixture pack is hand-authored and synthetic. It references accepted M2/M3 synthetic artifacts only:

- M2 synthetic DatasetCapabilityMap.
- M3 valid synthetic LogicCard.
- M3 dry-run TestPlan fixture.
- VR-T001 Visual Replay contract.

## Boundary

The fixture pack contains no real ES.zip import, no ES-derived rows, no private data, no real market file content, and no local raw dataset content.

The fixture pack is not aggregate evidence, not EvidenceCard, not a real ResearchCore Engine run, not a real backtest, not market edge, not trading validity proof, and not financial advice.

OHLC-only synthetic bars do not prove exact intrabar SL/TP first-hit order. The fixture marks intrabar ordering as unknown unless a later synthetic assumption explicitly states otherwise.
