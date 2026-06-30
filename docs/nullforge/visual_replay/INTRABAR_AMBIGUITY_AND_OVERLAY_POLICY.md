# Intrabar Ambiguity And Overlay Policy

Date: 2026-06-30
Ticket: VR-T004
Milestone: M4 - Visual Replay Proof

## Purpose

This policy defines how NullForge M4 Visual Replay fixtures must represent OHLC-only intrabar ambiguity and explanatory overlays.

Visual Replay is an interpretive example display. It is not aggregate evidence, not EvidenceCard, not a ResearchCore Engine run, not a real backtest, not market edge, and not financial advice.

## Core Rule

OHLC-only bars cannot prove exact intrabar first-hit order.

If a single OHLC bar's high and low cross both a stop-loss and a take-profit level, the bar does not prove whether stop-loss or take-profit was hit first. Visual Replay must show the sequence as unknown unless the fixture explicitly labels the sequence as a synthetic assumption.

## Overlay Requirements

Visual Replay overlays must:

- use `claim_status: EXPLANATORY_ONLY`;
- identify source frame and synthetic display price when a price is shown;
- mark stop-loss, take-profit, entry, exit, and ambiguity overlays as display metadata;
- avoid words that imply real fill sequence, real execution, or engine proof;
- preserve the known-at-time boundary for each visible marker or annotation;
- show ambiguity directly when OHLC-only data cannot establish first-hit order.

## Allowed First-Hit States

M4 fixtures may use these states:

- `UNKNOWN_ON_OHLC_ONLY_BAR`: OHLC-only bar cannot determine first-hit order.
- `SYNTHETIC_ASSUMPTION_STOP_FIRST`: Fixture assumes stop first for display only.
- `SYNTHETIC_ASSUMPTION_TARGET_FIRST`: Fixture assumes target first for display only.
- `NOT_APPLICABLE`: Bar does not contain a first-hit ambiguity.

For M4, any `SYNTHETIC_ASSUMPTION_*` value must be visibly labeled as an assumption and must not be promoted as evidence.

## Known-At-Time Rule

An event or overlay is known at a frame only if the fixture rules make it visible at or before that frame.

For close-based signals, the signal becomes known after the source bar closes. A replay display must not show a future close, future event, or future marker as known at an earlier frame.

## Non-Claims

M4 Visual Replay does not prove:

- aggregate evidence;
- EvidenceCard completion;
- strategy validity;
- market edge;
- real ResearchCore Engine execution;
- real backtest results;
- real dataset import;
- exact intrabar truth from OHLC-only bars;
- production charting readiness;
- product or public release readiness;
- trading validity or financial advice safety.

## Forbidden Expansion

This policy does not authorize dependencies, chart libraries, runtime renderers, Tauri permissions, bridge commands, sidecars, file reads, workspace access, runtime data import, ES.zip, ES-derived fixtures, private data, AI/model activation, broker/live behavior, public claims, or M5 implementation.
