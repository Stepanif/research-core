# Visual Replay Contract

Date: 2026-06-30
Ticket: VR-T001
Milestone: M4 - Visual Replay Proof

## Purpose

This contract defines the repo-local Visual Replay proof objects used by M4.
Visual Replay is an explanatory, read-only example replay. It is not aggregate evidence, not EvidenceCard, not a real backtest, not market edge, and not financial advice.

## Object Model

### ReplayCard

A `ReplayCard` is the top-level description of one replayable synthetic episode.

Required fields:

- `replay_card_id`: stable repo-local identifier.
- `source_scope`: must identify `synthetic_fixture`.
- `logic_card_ref`: optional M3 LogicCard fixture reference.
- `test_plan_ref`: optional M3 dry-run TestPlan fixture reference.
- `dataset_capability_ref`: optional M2 DatasetCapabilityMap reference.
- `timeframe`: display timeframe for the replay bars.
- `frame_range`: inclusive visible frame range.
- `events`: ordered `ReplayEvent` array.
- `overlays`: ordered `Overlay` array.
- `boundary`: explicit non-claim and data-boundary object.

### ReplayEvent

A `ReplayEvent` represents a synthetic event known to the replay at a specific frame.

Required fields:

- `event_id`: stable identifier.
- `frame_index`: zero-based synthetic frame index.
- `event_type`: one of `ENTRY_SIGNAL`, `ENTRY_FILL`, `STOP_LOSS_MARK`, `TAKE_PROFIT_MARK`, `EXIT_FILL`, `AMBIGUITY_NOTE`, `CONTROL_NOTE`.
- `known_at_time`: true only when the event would be visible at or before its `frame_index` under the fixture assumptions.
- `description`: short human-readable explanation.
- `source`: `synthetic_fixture`, `m3_dry_run_reference`, or `declared_control`.

### Overlay

An `Overlay` is non-executable display metadata for a replay frame range.

Required fields:

- `overlay_id`: stable identifier.
- `overlay_type`: one of `ENTRY`, `EXIT`, `STOP_LOSS`, `TAKE_PROFIT`, `AMBIGUITY_BAND`, `CONTROL_MARKER`, `NOTE`.
- `frame_range`: frame span where the overlay is visible.
- `price`: optional synthetic display price.
- `label`: display label.
- `claim_status`: must be `EXPLANATORY_ONLY`.

### FrameRange

A `FrameRange` identifies a bounded sequence of synthetic bars.

Required fields:

- `start_index`: first included frame.
- `end_index`: last included frame.
- `inclusive`: must be true for M4 fixtures.

## Required Boundary

Every Visual Replay artifact must state:

- Visual Replay is explanatory and not aggregate evidence.
- Visual Replay is not EvidenceCard.
- Visual Replay is not a real ResearchCore Engine run.
- Visual Replay is not a real backtest.
- Visual Replay is not market edge.
- Synthetic fixtures are not real ES data.
- OHLC-only bars do not prove exact intrabar first-hit order unless the fixture explicitly marks the ordering as synthetic assumption.

## Forbidden Runtime Claims

M4 does not authorize file access, workspace access, bridge expansion, sidecar behavior, Tauri permission expansion, dependency changes, AI/model activation, broker/live behavior, generated strategy promotion, public release claims, or M5 implementation.

## Status

VR-T001 creates the contract only. No fixtures, app code, runtime renderer, engine execution, or Visual Replay evidence output is created by this ticket.
