# M1 Milestone Closeout Brief

Milestone: `M1`

Name: Windows Desktop Shell + First ResearchCore Bridge Proof

Closeout ticket: `MB-T002`

Status: `IMPLEMENTED_AUDIT_PENDING`

## Purpose

M1 exists to prove a narrow technical spine before feature work:

```text
project-local ResearchCore CLI readiness
-> minimal Windows/Tauri application shell
-> one fixed allowlisted bridge smoke
-> one read-only display of bridge-returned artifact metadata
```

M1 is not the NullForge MVP.

## Source Authority

Repo-local docs, reports, audits, and app files are the authority. Incoming MB-T002 package files are workflow input only and do not override repo-local evidence.

Primary authorities:

- [Current Status](../../CURRENT_STATUS.md)
- [Source Index](../../SOURCE_INDEX.md)
- [M1 Handoff](../../M1_HANDOFF.md)
- direct M1 audit reports under `audits/nullforge/`

## Direct Evidence Set

| Ticket | Authority | Verdict |
|---|---|---:|
| `QA-T005` | `audits/nullforge/QA-T005/AUDIT_REPORT.md` | `PASS` |
| `DA-T001` | `audits/nullforge/DA-T001/AUDIT_REPORT.md` | `PASS` |
| `DA-T002` | `audits/nullforge/DA-T002/AUDIT_REPORT.md` | `PASS` |
| `DA-T003` | `audits/nullforge/DA-T003/AUDIT_REPORT.md` | `HOLD` |
| `DA-T003R` | `audits/nullforge/DA-T003R/AUDIT_REPORT.md` | `PASS` |
| `DA-T003H` | `audits/nullforge/DA-T003H/AUDIT_REPORT.md` | `PASS` |
| `DA-T003V` | `audits/nullforge/DA-T003V/AUDIT_REPORT.md` | `PASS` |
| `DA-T003S` | `audits/nullforge/DA-T003S/AUDIT_REPORT.md` | `PASS` |
| `DA-T003-RESUME` | `audits/nullforge/DA-T003-RESUME/AUDIT_REPORT.md` | `PASS` |
| `DA-T004` | `audits/nullforge/DA-T004/AUDIT_REPORT.md` | `PASS` |
| `WB-T001` | `audits/nullforge/WB-T001/AUDIT_REPORT.md` | `PASS` |

## Narrow Claims Supported

Existing repo-local evidence supports:

- project-local `.venv-qa-t005` CLI-help readiness for `python -m research_core.cli --help`;
- an app-local Tauri + React + TypeScript + Vite shell under `apps/nullforge-desktop/`;
- app-local install/build proof recorded by prior tickets;
- process-level launch evidence for `nullforge-desktop.exe`;
- exactly one fixed temporary dev-only bridge command, `engine.cli_help_smoke`;
- fixed Python/help arguments with no arbitrary command input;
- structured bridge response fields including `artifacts`;
- read-only display of bridge-returned `result.artifacts`, including the empty-array state.

## Explicit Non-Goals

M1 does not prove or authorize:

- a functional MVP;
- general bridge behavior;
- packaged sidecar behavior;
- workspace creation/selection;
- artifact production, indexing, or file access;
- dataset import or DatasetCapabilityMap;
- Logic Factory, Visual Replay, or EvidenceCard behavior;
- runtime non-empty artifact results;
- button-click or screenshot-level UI proof;
- installer/signing/updater or public release;
- user/product/market/trading validation;
- financial advice, legal, trademark, or data-license clearance.

## Provisional Synthesis

The current repo appears eligible for M1 closeout as a narrow technical proof only.

Final MB-T002 status is pending:

```text
fresh independent audit
human acceptance/rejection
M1 close/hold decision
M1.5 approve/deny decision
```
