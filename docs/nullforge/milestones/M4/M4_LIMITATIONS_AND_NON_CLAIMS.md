# M4 Limitations And Non-Claims

Date: 2026-06-30
Ticket: VR-T004
Milestone: M4 - Visual Replay Proof

## Core Limitation

M4 is a narrow synthetic Visual Replay proof. It is not aggregate evidence, not EvidenceCard, not a real ResearchCore Engine run, not a real backtest, not market edge, not trading validity proof, and not financial advice.

## Required Explicit Limits

- Visual Replay is interpretive example replay only.
- Synthetic fixtures are not real dataset proof.
- OHLC-only bars cannot prove exact intrabar first-hit order.
- Visual replay must show assumptions or unknowns for ambiguous intrabar sequencing.
- Read-only viewer proof is not runtime replay execution.
- M5 package generation only is authorized; M5 implementation remains paused.

## M4 Does Not Prove

- Functional NullForge MVP.
- Aggregate evidence.
- EvidenceCard completion.
- Strategy validity, profitability, or edge.
- Real ResearchCore Engine execution.
- Real strategy run or backtest.
- Real dataset import.
- Full ES.zip support.
- Private/local dataset handling.
- ES-derived fixture license safety.
- Exact intrabar stop-loss/take-profit first-hit order from OHLC-only bars.
- Production charting system.
- Runtime file loading.
- Workspace/file permissions.
- General bridge behavior.
- Sidecar/process behavior.
- Tauri permission expansion.
- Dependency/package readiness beyond existing app state.
- AI/model/generator usefulness or activation.
- Broker/live behavior.
- Installer, signing, updater, public release, or public claims.
- Legal, trademark, or data-license clearance.
- M5 implementation readiness.

## Data Boundary

M4 uses synthetic fixture data only. Full ES.zip remains outside repo scope. ES-derived rows and private/local data remain forbidden.

## UI Boundary

WB-T004 is a static read-only display. It does not read fixture files, import data, request Tauri permissions, call a new bridge command, invoke a sidecar, execute engine logic, generate runtime evidence artifacts, or prove production Visual Replay behavior.

## Downstream Gate

M5 EvidenceCard proof package generation only is authorized by the M4 human gate. M5 implementation remains paused pending package review and separate execution authorization. M6, public release, push, merge, release, dependency, bridge, sidecar, Tauri permission, ES.zip, private data, and public claim work remain unauthorized.

## Human Gate Carryforward

The M4 human gate records `ACCEPT_M4_AUDIT_PASS`, closes M4 only as a Visual Replay proof, authorizes M5 EvidenceCard proof package generation only, and does not authorize M5 implementation execution.

Visual Replay remains explanatory and not aggregate evidence. Visual Replay is not EvidenceCard. OHLC-only intrabar ambiguity remains explicitly bounded.