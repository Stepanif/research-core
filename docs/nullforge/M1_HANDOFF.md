# M1 Handoff - Desktop Shell And First Bridge Proof

Date: `2026-06-29`

Ticket: `MB-T002`

Overall status: `IMPLEMENTED_AUDIT_PENDING`

This handoff summarizes the M1 desktop-shell and first-bridge proof boundary from repo-local evidence. It is an implementation artifact for `MB-T002`, not the final audit verdict and not human acceptance of M1 closeout.

M1 is not closed until:

```text
MB-T002 fresh audit = PASS
AND human accepts the verdict
AND human closes M1
AND M1.5/M2 gates remain explicit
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
| `MB-T002` | `PENDING` | M1 closeout synthesis awaiting fresh independent audit and human gate. | `audits/nullforge/MB-T002/AUDIT_REPORT.md` after audit |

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

## Human Decisions Needed

After fresh MB-T002 audit, the human must decide:

- accept or reject the MB-T002 audit;
- close or hold M1;
- approve or deny M1.5;
- confirm M2 remains paused;
- confirm full-corpus expansion is additive and crosswalked, not a destructive restart;
- confirm Obsidian vault remains design memory/navigation, not repo truth.

## Next Action

Run a fresh independent MB-T002 audit using `reports/nullforge/MB-T002/AUDITOR_PROMPT.md`.

If that audit returns `PASS`, the branch candidate may proceed to human gate. If the audit returns `HOLD` or `REJECT`, use the bounded repair path only if lawful under the MB-T002 plan.
