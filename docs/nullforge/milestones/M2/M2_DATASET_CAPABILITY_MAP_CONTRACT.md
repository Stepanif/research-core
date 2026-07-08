# M2 DatasetCapabilityMap Contract

Date: 2026-06-29
Ticket: DCM-T001
Status: DCM_T001_CONTRACT_SOURCE

## Purpose

DatasetCapabilityMap records what a dataset can and cannot support. It is an evidence-bounded map,
not a promise that a strategy is valid or that data is production-ready.

## Status Vocabulary

| Status | Meaning |
|---|---|
| `YES` | The fixture has enough declared shape to support the capability for the narrow M2 proof. |
| `NO` | The fixture lacks required fields or provenance for the capability. |
| `APPROXIMATE` | The fixture can approximate the capability with stated assumptions or limits. |
| `AMBIGUOUS` | Available metadata is insufficient or internally unclear. |
| `REQUIRES_CONFIRMATION` | A human or future audited source must confirm the capability before use. |
| `QUARANTINE` | Provenance, shape, or quality is unsafe; downstream use must stop. |

## Required Map Fields

| Field | Required | Meaning |
|---|---:|---|
| `map_version` | Yes | DatasetCapabilityMap contract version. |
| `dataset_id` | Yes | Manifest dataset id. |
| `manifest_reference` | Yes | Repo-local manifest path used as input. |
| `generated_from` | Yes | Human-readable generation source and ticket. |
| `capabilities` | Yes | List of capability entries. |
| `overall_warnings` | Yes | Cross-cutting limitations and non-claims. |
| `provenance_status` | Yes | `SYNTHETIC_ONLY`, `AMBIGUOUS`, or `QUARANTINE`. |

## Capability Entry Fields

| Field | Required | Meaning |
|---|---:|---|
| `capability_id` | Yes | Stable id, such as `ohlcv_bars`. |
| `label` | Yes | Human-readable label. |
| `status` | Yes | One status from the status vocabulary. |
| `reason` | Yes | Explanation grounded in manifest/fixture facts. |
| `evidence` | Yes | Specific fields or artifact paths used. |
| `limits` | Yes | Known limits and non-claims. |

## Minimum Capability Categories

M2 must evaluate at least:

- OHLCV bars;
- volume field;
- one-minute intraday bars;
- tick-level data;
- bid/ask or order-book data;
- regular-session assumptions;
- corporate actions or adjustment data;
- trading-validity evidence.

## Failure And Quarantine Conditions

The map must use `QUARANTINE` if:

- source provenance is not synthetic-only for M2;
- ES.zip, ES-derived, private/local, broker, workspace, or local-user data is detected;
- required OHLCV fields are missing or malformed;
- row count in manifest disagrees with fixture checks;
- downstream code would need filesystem, workspace, bridge, sidecar, dependency, or permission expansion.

## Non-Claims

A DatasetCapabilityMap does not prove market edge, trading advice, data-license clearance, product readiness,
real data import, or lower-timeframe/tick support unless the map explicitly marks those as supported with audited evidence.
