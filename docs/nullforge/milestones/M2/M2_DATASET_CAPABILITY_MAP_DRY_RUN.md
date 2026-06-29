# M2 DatasetCapabilityMap Dry Run

Date: 2026-06-29
Ticket: DCM-T002
Status: DCM_T002_DRY_RUN_SOURCE

## Input

| Artifact | Path |
|---|---|
| Synthetic CSV fixture | `fixtures/nullforge/m2/synthetic_ohlcv_tiny.csv` |
| Fixture manifest | `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json` |
| DCM contract | `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_CONTRACT.md` |
| DCM schema | `docs/nullforge/milestones/M2/M2_DATASET_CAPABILITY_MAP_SCHEMA.json` |

## Output

`docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`

## Dry-Run Result

The dry-run output marks:

- OHLCV bars: `YES`
- volume field: `YES`
- one-minute intraday bar shape: `APPROXIMATE`
- tick-level data: `NO`
- bid/ask or order-book fields: `NO`
- regular session calendar: `APPROXIMATE`
- corporate actions or adjustment data: `NO`
- trading-validity evidence: `NO`

## Non-Claims

This dry run does not prove real ES.zip import, ES-derived data, private data handling, data-license
clearance, market validity, strategy validity, financial advice safety, workspace behavior, bridge or
sidecar behavior, Tauri permission expansion, or product readiness.
