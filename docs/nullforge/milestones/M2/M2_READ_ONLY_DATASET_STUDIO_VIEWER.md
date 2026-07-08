# M2 Read-only Dataset Studio Viewer

Date: 2026-06-29
Ticket: WB-T002
Status: WB_T002_SOURCE

## Summary

WB-T002 adds a read-only DatasetCapabilityMap panel to the existing NullForge desktop app. The panel displays static proof metadata copied from `docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json`.

## Displayed DatasetCapabilityMap

- Dataset: `nullforge-m2-synthetic-ohlcv-tiny`
- Map version: `m2.dataset_capability_map.v1`
- Provenance: `SYNTHETIC_ONLY`
- Manifest reference: `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json`

## Displayed Capability Statuses

- OHLCV bar fields: `YES`
- Volume field: `YES`
- One-minute intraday bar shape: `APPROXIMATE`
- Tick-level data: `NO`
- Bid/ask or order-book fields: `NO`
- Regular session calendar: `APPROXIMATE`
- Corporate actions or adjustment data: `NO`
- Trading-validity evidence: `NO`

## Runtime Boundary

The viewer is static React UI. It does not read fixture files, import data, parse external paths, call new bridge commands, request Tauri filesystem permissions, use sidecar/process behavior, or generate runtime DatasetCapabilityMap outputs.

The existing `engine.cli_help_smoke` bridge remains unchanged and is still the only implemented bridge command.

## Non-Claims

WB-T002 does not prove real ES.zip import, ES-derived rows, private/local data handling, data-license clearance, market validity, trading validity, financial advice safety, product readiness, public release readiness, workspace behavior, bridge expansion, or sidecar behavior.
