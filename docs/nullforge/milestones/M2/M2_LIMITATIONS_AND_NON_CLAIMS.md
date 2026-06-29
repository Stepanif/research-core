# M2 Limitations And Non-Claims

Date: 2026-06-29
Milestone: M2 - Dataset Studio Fixture + DatasetCapabilityMap Proof
Status: M2_HUMAN_ACCEPTED_M3_PACKAGE_GENERATION_ONLY_READY_IMPLEMENTATION_PAUSED

## Core Limitation

M2 is human accepted only as a narrow synthetic fixture and DatasetCapabilityMap proof. It is not a product milestone, release milestone, trading milestone, data-license milestone, or M3 implementation start.

## M2 Does Not Prove

- Functional NullForge MVP.
- Real dataset import.
- Full ES.zip support.
- ES-derived fixture correctness.
- Private/local dataset handling.
- Workspace/file permissions.
- Tauri filesystem permission expansion.
- General bridge behavior.
- Sidecar/process behavior.
- ResearchCore Engine schema/package/test changes.
- Dataset Studio runtime pipeline.
- Artifact production, indexing, or file access.
- DatasetCapabilityMap general-purpose runtime inference.
- Tick-level data support.
- Bid/ask or order-book support.
- Corporate actions or adjustment support.
- Market validity, strategy validity, trading edge, or performance inference.
- Financial advice safety.
- Visual Replay.
- EvidenceCard.
- Logic Factory.
- Installer, signing, updater, public release, or public claims.
- Legal, trademark, or data-license clearance.
- M3 implementation readiness beyond a future package review and separate execution authorization.

## Data Boundary

M2 uses only the committed `fixtures/nullforge/m2/synthetic_ohlcv_tiny.csv` and `fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json` synthetic fixture pair. Full/raw ES.zip remains outside repo scope. ES-derived rows and private/local data remain forbidden.

## UI Boundary

WB-T002 is a static read-only display. It does not read files, import datasets, request Tauri permissions, call a new bridge command, invoke a sidecar, or generate runtime DCM output.

## Downstream Gate

M3 Logic Factory compiler proof package generation only is authorized by the M2 human gate. M3 implementation remains paused until package review and separate execution authorization.
