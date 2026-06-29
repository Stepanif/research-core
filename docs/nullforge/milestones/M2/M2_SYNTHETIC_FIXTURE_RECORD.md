# M2 Synthetic Fixture Record

Date: 2026-06-29
Ticket: DS-T003
Status: DS_T003_SYNTHETIC_FIXTURE_SOURCE

## Fixture

| Artifact | Path |
|---|---|
| CSV fixture | `fixtures/nullforge/m2/synthetic_ohlcv_tiny.csv` |
| Manifest | `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json` |

## Provenance

The fixture is synthetic and deterministic. It was fabricated for M2 contract and DatasetCapabilityMap
proof only. It contains no ES.zip rows, no ES-derived rows, no broker export rows, no private/local
data, and no local absolute user path.

## Shape

The fixture contains eight UTC one-minute OHLCV rows with columns:

```text
timestamp, open, high, low, close, volume
```

The synthetic instrument label is `SYNTH-M2`. This label is not a market symbol claim.

## Limits

The fixture does not prove real data import, data-license clearance, trading validity, lower-timeframe
coverage, tick support, bid/ask support, workspace behavior, app runtime behavior, or product readiness.

## Downstream Use

DCM-T001 may define DatasetCapabilityMap status categories and DCM-T002 may produce a deterministic
capability-map output for this fixture. Any ambiguity or real/private provenance need must quarantine
the fixture and stop for a human gate.
