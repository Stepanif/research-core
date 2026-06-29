# M1 Evidence And Proof Matrix

## Evidence-Class Rule

Passing one evidence class does not imply another.

Keep these classes separate:

- docs/planning proof;
- environment/toolchain proof;
- build proof;
- process-level launch proof;
- bridge proof;
- UI source/build proof;
- runtime behavior proof;
- user/product proof;
- release proof.

## Direct Ticket Matrix

| Ticket | Artifact / evidence | What it proves | What it does not prove | Audit verdict | Authority path |
|---|---|---|---|---:|---|
| `QA-T005` | Isolated `.venv-qa-t005` execution record; CLI-help run | Current workspace can install editable inside `.venv-qa-t005` and run `python -m research_core.cli --help` there | Full tests, global env health, packaged engine, sidecar, app integration, unsupported CLI shapes | `PASS` | `audits/nullforge/QA-T005/AUDIT_REPORT.md` |
| `DA-T001` | Planned engine bridge contract | Bounded design uses allowlisted structured command IDs and forbids arbitrary shell | Bridge implementation, runtime execution, sidecar, workspace, app behavior | `PASS` | `audits/nullforge/DA-T001/AUDIT_REPORT.md` |
| `DA-T002` | Tauri scaffold plan | A bounded launch-only scaffold plan exists with explicit non-goals | Scaffold files, package readiness, build, launch, bridge, runtime behavior | `PASS` | `audits/nullforge/DA-T002/AUDIT_REPORT.md` |
| `DA-T003` | Blocked scaffold attempt and reports | Required stop condition worked; no scaffold/package/app files were created when Rust/Cargo were unavailable | Toolchain readiness, scaffold creation, build, launch | `HOLD` | `audits/nullforge/DA-T003/AUDIT_REPORT.md` |
| `DA-T003R` | Docs-only toolchain decision | Historical blocker and lawful human-gated options were recorded | Rust/Cargo installation, PATH repair, toolchain proof, app work | `PASS` | `audits/nullforge/DA-T003R/AUDIT_REPORT.md` |
| `DA-T003H` | Human availability gate | Human-only evidence requirements and approval boundary were recorded | Toolchain installation or availability by itself; scaffold/build/launch | `PASS` | `audits/nullforge/DA-T003H/AUDIT_REPORT.md` |
| `DA-T003V` | Human PowerShell evidence record | Historical negative evidence showed Rust/Cargo unavailable before setup; no scaffold files were created | Current toolchain availability, Codex shell visibility, scaffold/build/launch | `PASS` | `audits/nullforge/DA-T003V/AUDIT_REPORT.md` |
| `DA-T003S` | Human-approved setup-path evidence | Later Rust/Cargo setup evidence exists and preserves limited scope | DA-T003 resume, package readiness, scaffold, build, launch, bridge | `PASS` | `audits/nullforge/DA-T003S/AUDIT_REPORT.md` |
| `DA-T003-RESUME` | App-local scaffold, lockfiles, build records, process observation | Minimal Tauri/React/TypeScript/Vite shell exists; app-local install/build passed; process-level launch evidence exists | Screenshot/UI click proof, bridge behavior, sidecar, workspace, dataset, artifact, release behavior | `PASS` | `audits/nullforge/DA-T003-RESUME/AUDIT_REPORT.md` |
| `DA-T004` | Fixed Rust command, structured response, frontend trigger/result display, build/compile/launch evidence | Exactly one temporary dev-only fixed `engine.cli_help_smoke` bridge exists with bounded timeout/output/error behavior | General bridge, sidecar, workspace, artifacts, datasets, button-click proof, screenshot proof, release readiness | `PASS` | `audits/nullforge/DA-T004/AUDIT_REPORT.md` |
| `WB-T001` | Read-only `result.artifacts` rendering and frontend build proof | UI reads only bridge-returned artifact strings; count/list and honest empty state exist; no artifact file access or mutation | Artifact production/indexing, runtime non-empty array, file access, workspace, general bridge, screenshot/click proof | `PASS` | `audits/nullforge/WB-T001/AUDIT_REPORT.md` |

## Evidence-Class Summary

| Evidence class | Status | Accepted evidence | Boundary |
|---|---|---|---|
| Docs/planning proof | `PROVEN_FOR_M1` | Bridge/scaffold plans and role-loop/source docs audited | Plans are not runtime proof |
| Environment proof | `NARROWLY_PROVEN` | `.venv-qa-t005` CLI-help shape; Rust/Cargo/Node/pnpm gate before resume | Not global environment or clean-machine proof |
| Build proof | `NARROWLY_PROVEN` | App-local pnpm build and Rust compile/check evidence recorded by prior tickets | Not installer, release, or packaged sidecar proof |
| Process-level launch proof | `PROVEN_FOR_SCOPE` | `nullforge-desktop.exe` observed during bounded dev launch | No screenshot or interaction proof |
| Bridge proof | `NARROWLY_PROVEN` | One fixed `engine.cli_help_smoke` command | No general bridge or structured engine operation set |
| UI source/build proof | `NARROWLY_PROVEN` | One trigger/result surface plus read-only artifacts field | No runtime click or visual acceptance evidence |
| Runtime artifact proof | `NOT_PROVEN` | Current bridge response uses empty artifact array | No production/index/read/write proof |
| User/product proof | `NOT_PROVEN` | None claimed | M1 is technical proof, not user validation |
| Release proof | `NOT_PROVEN` | None claimed | No installer, signing, updater, clean-machine, or public release |

## Historical HOLD Preservation

`DA-T003` remains an authoritative historical `HOLD` for the original blocked attempt. Later tickets did not rewrite that result.

Correct interpretation:

```text
DA-T003 original attempt: HOLD
DA-T003R/H/V/S: bounded decision/evidence/setup chain
DA-T003-RESUME: separate resumed implementation PASS
```

Incorrect interpretation:

```text
DA-T003 was retroactively PASS
```
