# Replay Render-State Contract

Date: 2026-06-30
Ticket: VR-T003
Milestone: M4 - Visual Replay Proof

## Purpose

This contract defines the deterministic data object a static NullForge UI may display for the M4 Visual Replay proof.

The render-state object is data only. It is not a chart library, not a runtime renderer, not a ResearchCore Engine output, not aggregate evidence, not EvidenceCard, not market edge, and not financial advice.

## RenderState

A `ReplayRenderState` is a resolved display snapshot derived from one synthetic `ReplayCard`.

Required fields:

- `render_state_id`: stable repo-local identifier.
- `version`: render-state contract version.
- `source_replay_card_ref`: path to the synthetic `ReplayCard` fixture.
- `display_mode`: static display mode for the proof, such as `READ_ONLY_FIXTURE`.
- `frame_cursor`: selected frame index for initial display.
- `frame_count`: number of synthetic frames available.
- `price_domain`: synthetic min/max display prices.
- `time_axis`: ordered frame labels and timestamps.
- `bars`: ordered synthetic bar render rows.
- `markers`: ordered event/overlay markers.
- `annotations`: ordered explanatory annotations.
- `boundary`: required non-claim and data-boundary object.

## Bar Render Row

Each `bars` row must include:

- `frame_index`
- `timestamp`
- `open`
- `high`
- `low`
- `close`
- `volume`
- `is_selected`
- `known_at_time_boundary`

`known_at_time_boundary` must describe the latest information visible at that frame. A render row must not imply future knowledge at earlier frames.

## Marker

Each `markers` row must include:

- `marker_id`
- `marker_type`
- `frame_index`
- `price`
- `label`
- `source_event_ref` or `source_overlay_ref`
- `claim_status`

`claim_status` must be `EXPLANATORY_ONLY` for M4.

## Annotation

Each `annotations` row must include:

- `annotation_id`
- `frame_index`
- `severity`
- `label`
- `body`
- `boundary_tag`

Allowed `boundary_tag` values for M4:

- `SYNTHETIC_ONLY`
- `KNOWN_AT_TIME`
- `AMBIGUITY`
- `NON_CLAIM`
- `NO_RUNTIME_EXECUTION`

## Required Boundary

Every M4 render-state fixture must state:

- It is synthetic fixture data only.
- It is not real market data and does not import ES.zip.
- It contains no ES-derived rows and no private data.
- It is not aggregate evidence.
- It is not EvidenceCard.
- It is not a ResearchCore Engine run.
- It is not a real backtest.
- It is not market edge.
- It is not financial advice.
- It does not prove exact intrabar first-hit order on OHLC-only bars.
- It does not require a chart library, dependency change, bridge command, sidecar, Tauri permission, file read, workspace access, or runtime renderer.

## Status

VR-T003 creates a docs-local contract and a dry-run fixture. It does not modify app code and does not run or implement Visual Replay rendering behavior.
