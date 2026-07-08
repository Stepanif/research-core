# M2 Dataset Studio Manifest Contract

Date: 2026-06-29
Ticket: DS-T001
Status: DS_T001_CONTRACT_SOURCE

## Purpose

This document defines the narrow Dataset Studio proof object and dataset manifest contract for M2.
It is a contract source only. It does not import data, read workspaces, expand Tauri permissions,
add bridge commands, add sidecars, or prove a functional Dataset Studio product.

## Proof Object

The M2 Dataset Studio proof object is a repo-local, synthetic-only dataset description with:

- a stable dataset id;
- declared provenance;
- explicit synthetic/source status;
- row and column shape;
- timestamp/session assumptions;
- quality warnings;
- capability-map input fields;
- non-claims.

## Dataset Manifest Fields

| Field | Required | Meaning |
|---|---:|---|
| `manifest_version` | Yes | Contract version for the manifest shape. |
| `dataset_id` | Yes | Stable id for the synthetic fixture dataset. |
| `dataset_name` | Yes | Human-readable dataset name. |
| `source_kind` | Yes | Must be `synthetic` for M2 proof data. |
| `source_reference` | Yes | Repo-local fixture path or explicit deferred source reference. |
| `provenance_note` | Yes | Statement that no ES.zip, ES-derived, private, or local-user data is used. |
| `instrument` | Yes | Synthetic instrument label, not a market claim. |
| `timeframe` | Yes | Declared bar interval for the fixture. |
| `timezone` | Yes | Timestamp timezone assumption. |
| `session_model` | Yes | Declared session assumption, such as synthetic regular session. |
| `columns` | Yes | Declared columns and semantic types. |
| `row_count` | Yes | Number of rows in the fixture. |
| `quality_flags` | Yes | Known gaps, limits, approximations, and warnings. |
| `capability_inputs` | Yes | Facts the DatasetCapabilityMap may use. |
| `non_claims` | Yes | Explicit proof limits and forbidden interpretations. |

## Import States

| State | Meaning |
|---|---|
| `DECLARED` | Manifest contract exists, but no fixture artifact has been created yet. |
| `SYNTHETIC_FIXTURE_PRESENT` | A deterministic synthetic fixture exists and matches the manifest. |
| `CAPABILITY_MAPPED` | A DatasetCapabilityMap output has been generated for the fixture. |
| `VIEWABLE_READ_ONLY` | The existing desktop app can display the map without authority expansion. |
| `QUARANTINED` | Provenance, shape, or quality checks failed and the dataset must not be used. |

M2 must not use a state that implies real ES.zip import, private data handling, workspace access,
or production readiness.

## Non-Claims

M2 does not prove:

- real ES.zip import;
- ES-derived fixture legality or quality;
- private dataset handling;
- full workspace selection;
- Tauri filesystem permissions;
- bridge or sidecar expansion;
- broad ResearchCore Engine integration;
- strategy validity, trading edge, or financial advice;
- public release readiness.

## Downstream Use

DS-T002 must define the raw-data exclusion and synthetic fixture policy before DS-T003 creates any
fixture. DCM-T001 must define the DatasetCapabilityMap contract before DCM-T002 generates a map
from the synthetic fixture.
