# M2 Raw Data Exclusion And Synthetic Fixture Policy

Date: 2026-06-29
Ticket: DS-T002
Status: DS_T002_POLICY_SOURCE

## Purpose

This policy locks raw/full ES.zip, ES-derived data, private/local data, and external workspace data
outside M2. M2 may use only a deterministic synthetic fixture created by DS-T003.

## Exclusion Rules

| Material | M2 status | Rule |
|---|---|---|
| Full `ES.zip` | Forbidden | Must not be imported, unpacked, copied, summarized as fixture data, or committed. |
| ES-derived fixture | Forbidden | Must not be committed without a later explicit human/license gate. |
| Private/local dataset | Forbidden | Must not be read, sampled, normalized, or copied into repo artifacts. |
| Raw market data dump | Forbidden | Must not be committed or used as M2 proof input. |
| External workspace path | Forbidden | Must not be accessed or recorded as source truth. |
| Synthetic tiny OHLCV fixture | Allowed later | DS-T003 may create this if it is deterministic, fabricated, and provenance-labeled. |

## Synthetic Fixture Policy

The DS-T003 fixture must:

- be hand-authored or generated from deterministic constants only;
- contain no rows copied from ES.zip, broker exports, screenshots, private files, or local user data;
- include a manifest stating synthetic provenance;
- use a tiny row count suitable for contract/testing proof only;
- include enough OHLCV shape to exercise DatasetCapabilityMap categories;
- avoid claims about market validity, strategy edge, or data-license safety.

## Required Guard Checks

M2 tickets that create or consume the fixture must run and record checks appropriate to their scope:

- no full ES.zip path appears in staged fixture/data files;
- no private/local user path appears in committed fixture/data files;
- no dependency, Tauri permission, bridge, sidecar, or workspace expansion appears;
- fixture manifest states synthetic-only provenance;
- DatasetCapabilityMap output does not overclaim unsupported capabilities.

## Quarantine Rule

If provenance is ambiguous, if any real/private/raw data is detected, or if a later ticket needs
real data to pass, the dataset state must be `QUARANTINED` and the ticket must stop for a human gate.

## Non-Claims

This policy does not prove real data import, ES.zip legality, data-license clearance, data quality for
trading, lower-timeframe support, tick data support, workspace access, or product readiness.
