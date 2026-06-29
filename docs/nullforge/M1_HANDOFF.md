# M1 Handoff - Desktop Shell And First Bridge Proof

Date: `2026-06-29`

Ticket: `MB-T002`

Overall status: `HUMAN_ACCEPTED_CLOSEOUT`

This handoff summarizes the M1 desktop-shell and first-bridge proof boundary from repo-local evidence after MB-T002 audit `PASS` and human acceptance.

M1 is closed only under this narrow proof boundary:

```text
MB-T002 fresh audit = PASS
AND human accepts the verdict
AND human closes M1 as a narrow desktop bridge proof
AND M1.5 is approved only with carryforward
AND M2 remains paused
```

## Goal

Close out M1 honestly, without inventing new evidence, by stating what the current repo-local evidence proves and what remains unproven.

## Result

The current repo-local evidence supports a narrow technical M1 proof:

```text
project-local ResearchCore CLI-help readiness
-> minimal app-local Windows/Tauri shell scaffold
-> process-level launch evidence
-> one fixed temporary dev-only bridge command
-> one read-only display of bridge-returned artifact metadata
```

The current evidence does not support calling NullForge an MVP, a general engine UI, a sidecar product, a workspace tool, a dataset tool, an artifact production/indexing system, or a release-ready application.

## Direct Ticket Verdicts

| Ticket | Verdict | Summary | Authority |
|---|---:|---|---|
| `QA-T005` | `PASS` | Isolated `.venv-qa-t005` editable install and `python -m research_core.cli --help` readiness only. | [QA-T005 audit](../../audits/nullforge/QA-T005/AUDIT_REPORT.md) |
| `DA-T001` | `PASS` | Docs-only planned desktop bridge contract; not runtime proof. | [DA-T001 audit](../../audits/nullforge/DA-T001/AUDIT_REPORT.md) |
| `DA-T002` | `PASS` | Docs-only Tauri scaffold plan; not scaffold/runtime proof. | [DA-T002 audit](../../audits/nullforge/DA-T002/AUDIT_REPORT.md) |
| `DA-T003` | `HOLD` | Original scaffold attempt stopped before app files because Rust/Cargo were unavailable. | [DA-T003 audit](../../audits/nullforge/DA-T003/AUDIT_REPORT.md) |
| `DA-T003R` | `PASS` | Docs-only Rust/Cargo availability decision source. | [DA-T003R audit](../../audits/nullforge/DA-T003R/AUDIT_REPORT.md) |
| `DA-T003H` | `PASS` | Human Rust/Cargo availability gate source. | [DA-T003H audit](../../audits/nullforge/DA-T003H/AUDIT_REPORT.md) |
| `DA-T003V` | `PASS` | Historical negative Rust/Cargo human evidence; not current toolchain proof. | [DA-T003V audit](../../audits/nullforge/DA-T003V/AUDIT_REPORT.md) |
| `DA-T003S` | `PASS` | Human-approved Rust/Cargo setup evidence only. | [DA-T003S audit](../../audits/nullforge/DA-T003S/AUDIT_REPORT.md) |
| `DA-T003-RESUME` | `PASS` | Separate resumed app-local scaffold, install/build proof, and process-level launch evidence. | [DA-T003-RESUME audit](../../audits/nullforge/DA-T003-RESUME/AUDIT_REPORT.md) |
| `DA-T004` | `PASS` | One fixed temporary dev-only `engine.cli_help_smoke` bridge smoke. | [DA-T004 audit](../../audits/nullforge/DA-T004/AUDIT_REPORT.md) |
| `WB-T001` | `PASS` | Read-only display of bridge-returned `result.artifacts`; no artifact file behavior. | [WB-T001 audit](../../audits/nullforge/WB-T001/AUDIT_REPORT.md) |
| `MB-T002` | `PASS / HUMAN_ACCEPTED` | M1 closeout synthesis accepted by human after fresh audit `PASS`. | [MB-T002 human gate decision](../../reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md) |
## Human Gate Record

The human gate decision for MB-T002 is recorded at:

```text
reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md
```

Recorded outcome:

```text
ACCEPT_MB_T002_AUDIT_PASS
CLOSE_M1_AS_NARROW_DESKTOP_BRIDGE_PROOF
APPROVE_M1_5_WITH_CARRYFORWARD
CONFIRM_M2_REMAINS_PAUSED
CONFIRM_FULL_CORPUS_EXPANSION_IS_ADDITIVE_AND_CROSSWALKED
CONFIRM_OBSIDIAN_VAULT_IS_DESIGN_MEMORY_AND_NAVIGATION_ONLY
```

## Proof Summary

M1 supports these narrow claims:

- a bounded app-local Tauri + React + TypeScript + Vite shell exists under `apps/nullforge-desktop/`;
- app-local install/build proof exists in prior reports/audits;
- process-level `nullforge-desktop.exe` launch evidence exists and is labeled as process-level only;
- exactly one fixed temporary dev-only bridge command, `engine.cli_help_smoke`, exists;
- the command uses fixed app-owned Python/help arguments and does not accept arbitrary command strings, executables, workspace paths, or arguments;
- the bridge returns a structured response with bounded excerpts and an `artifacts` array;
- the UI reads and displays only `result.artifacts`, including an honest empty state for the current empty array.

## Non-Proofs

M1 does not prove:

- screenshot-level visual UI proof;
- button-click or UI invocation proof;
- runtime non-empty artifact-array proof;
- artifact production, indexing, reads, writes, deletion, or mutation;
- workspace creation, selection, inspection, or filesystem permission enforcement;
- a general bridge or structured ResearchCore operation set;
- packaged Python sidecar behavior;
- dataset import or DatasetCapabilityMap behavior;
- Logic Factory, Visual Replay, or EvidenceCard behavior;
- installer, signing, updater, clean-machine install, or public release readiness;
- user/product/market validation;
- trading validity, financial-advice safety, legal/trademark clearance, or data-license clearance.

## Historical HOLD Preservation

`DA-T003` remains an authoritative historical `HOLD` for the original blocked attempt. Later tickets did not rewrite that result.

Correct interpretation:

```text
DA-T003 original attempt: HOLD
DA-T003R/H/V/S: bounded decision/evidence/setup chain
DA-T003-RESUME: separate resumed implementation PASS
```

## Human Decisions Recorded

After fresh MB-T002 audit `PASS`, the human recorded:

- MB-T002 audit `PASS` accepted;
- M1 closed only as the narrow desktop bridge proof;
- M1.5 approved with carryforward as planning/context/source-alignment work only;
- M2 remains paused;
- full-corpus expansion must be additive and crosswalked, not a destructive restart;
- Obsidian vault remains design memory/navigation, not repo truth.

## Next Action

Generate the M1.5 Full Corpus Expansion + Obsidian Vault Baseline milestone package. M1.5 is planning/context work only. M2 remains paused until M1.5 closes with audit `PASS` and human approval.
