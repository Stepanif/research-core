# MB-T002 Plan - M1 Desktop Bridge Proof Handoff

Ticket: `MB-T002 - M1 Desktop Bridge Proof Handoff, Audit, and M1.5 Entry Gate`

Planner date: `2026-06-29`

Branch: `docs/MB-T002-m1-desktop-bridge-proof-handoff`

Planner verdict: `READY_FOR_IMPLEMENTOR`

## Goal

Create a bounded repo-local M1 closeout synthesis that records the exact M1 proof boundary, preserves historical blocker evidence, prepares an independent audit, and defines the human gate before M1 closure and M1.5 entry.

The plan is docs/evidence-only. It must not create new runtime/build proof, change implementation code, broaden app/bridge/workspace/artifact behavior, generate M1.5, or start M2.

## Source Context Used

Primary context:

- `plans/nullforge/MB-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/MB-T002/CONTEXT_BUNDLE_MANIFEST.md`
- incoming MB-T002 ticket and M1 closeout package files
- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/M0_HANDOFF.md`
- `docs/nullforge/codex/CODEX_ROLE_LOOP.md`
- direct M1 audit reports from `QA-T005` through `WB-T001`

Supporting verification context:

- `docs/nullforge/architecture/ENGINE_BRIDGE_CONTRACT.md`
- `docs/nullforge/architecture/TAURI_SCAFFOLD_PLAN.md`
- relevant Volume 02/03/07 planning memory
- selected app files under `apps/nullforge-desktop/` for source-boundary verification only

Repo-local evidence outranks all incoming package text.

## Current Repo State

Curator classified the starting state as `STATE_A_MB_T002_UNSTARTED`.

Current source state:

- Active phase: `M1_WB_T001_AUDIT_PASS`
- Active ticket: `WB-T001 complete - audit PASS`
- `MB-T002` not started before this branch
- M1 not formally closed
- M1.5 not authorized
- M2 paused

Branch:

- `docs/MB-T002-m1-desktop-bridge-proof-handoff`

## Assumptions

- No `AGENTS.md` instructions apply because no repo `AGENTS.md` files exist.
- The restored external launcher tree is workflow input only and does not become repo truth.
- The direct audit reports are the authority for ticket verdicts.
- `DA-T003` remains a historical `HOLD`; later resumed work is separate proof.
- M1.5 can be recommended only as a future planning/context milestone after fresh audit `PASS` and human approval.

## Exact Files Allowed To Change

Planner outputs:

- `plans/nullforge/MB-T002/PLAN.md`
- `plans/nullforge/MB-T002/ACCEPTANCE.md`
- `plans/nullforge/MB-T002/IMPLEMENTOR_PROMPT.md`

Already-created curator outputs:

- `plans/nullforge/MB-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/MB-T002/CONTEXT_BUNDLE_MANIFEST.md`

Implementor outputs:

- `docs/nullforge/M1_HANDOFF.md`
- `docs/nullforge/milestones/M1/MILESTONE_CLOSEOUT_BRIEF.md`
- `docs/nullforge/milestones/M1/M1_EVIDENCE_AND_PROOF_MATRIX.md`
- `docs/nullforge/milestones/M1/M1_LIMITATIONS_AND_NON_CLAIMS.md`
- `docs/nullforge/milestones/M1/M1_DEPENDENCY_AND_GATE_STATUS.md`
- `docs/nullforge/milestones/M1/M1_CLOSEOUT_ACCEPTANCE.md`
- `docs/nullforge/milestones/M1/M1_TO_M1_5_ENTRY_GATE.md`
- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `reports/nullforge/MB-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/MB-T002/CHANGED_FILES.md`
- `reports/nullforge/MB-T002/TEST_RESULTS.md`
- `reports/nullforge/MB-T002/AUDITOR_PROMPT.md`
- `reports/nullforge/MB-T002/FRESH_AUDITOR_NEXT_STEP.md`, only if a fresh independent audit pass cannot be run from this prompt

Fresh auditor outputs, only by a fresh independent auditor pass:

- `audits/nullforge/MB-T002/AUDIT_REPORT.md`
- `audits/nullforge/MB-T002/FINDINGS.md`
- `audits/nullforge/MB-T002/REPAIR_PROMPT.md`

Repair outputs, only if audit returns `HOLD` or `REJECT` and one bounded repair is lawful:

- `reports/nullforge/MB-T002/REPAIR_IMPLEMENTATION_REPORT.md`
- `reports/nullforge/MB-T002/REPAIR_CHANGED_FILES.md`
- `reports/nullforge/MB-T002/REPAIR_TEST_RESULTS.md`
- `audits/nullforge/MB-T002/REPAIR_AUDIT_REPORT.md`, only by a fresh re-auditor

## Exact Files Forbidden

Forbidden changes include:

- `apps/nullforge-desktop/**`
- `src/**`
- `tests/**`
- `schemas/**`
- `fixtures/**`
- `docs/reference/**`
- `tools/**`
- `.github/**`
- root `README.md`
- root `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`
- root `Cargo.toml`, `Cargo.lock`
- app-local package/Cargo manifests and lockfiles
- any raw/private data, ES.zip, generated dataset, cache, build output, virtual environment, `node_modules`, `dist`, `target`, or `src-tauri/gen`
- any `tickets/`, `prompts/`, or M1.5/M2 package generation path

Forbidden actions include implementation code, dependencies, permissions/capabilities, Tauri/app expansion, new bridge commands, sidecar/workspace/artifact-file behavior, runtime/build/test reruns claimed as MB-T002 evidence, repo rename, legal/trademark conclusions, release/signing/updater work, M1.5 generation, M2 work, merge, push, tag, or public release.

## Step-By-Step Evidence Synthesis

1. Re-read the context bundle, manifest, ticket, and incoming closeout package.
2. Verify current branch and scoped dirty state.
3. Create the M1 closeout docs using repo-local evidence:
   - handoff;
   - closeout brief;
   - proof matrix;
   - limitations/non-claims;
   - dependency/gate status;
   - acceptance checklist;
   - M1-to-M1.5 entry gate.
4. Record direct ticket verdicts exactly from audit authorities.
5. Separate proof classes:
   - docs/planning;
   - environment/toolchain;
   - build;
   - process-level launch;
   - fixed bridge smoke;
   - UI source/build;
   - runtime artifact proof;
   - user/product proof;
   - release proof.
6. Preserve `DA-T003` historical `HOLD` and classify `DA-T003-RESUME` as a separate resumed path.
7. Record M1 carryforward limitations without promoting them as completed work.
8. Update `CURRENT_STATUS.md` to `M1_MB_T002_IMPLEMENTED_AUDIT_PENDING`, not M1 closed.
9. Update `SOURCE_INDEX.md` to link only repo-local MB-T002 artifacts that exist.
10. Write implementor reports and a fresh auditor prompt.
11. Run docs/evidence checks only.
12. If a fresh independent auditor pass cannot be launched, write `FRESH_AUDITOR_NEXT_STEP.md` and stop after implementor.

## Status/Source Update Plan

`CURRENT_STATUS.md` may be updated only to an honest audit-pending state:

```text
Active phase: M1_MB_T002_IMPLEMENTED_AUDIT_PENDING
Active ticket: MB-T002 implemented - audit pending
```

It must say:

- M1 is not closed until fresh audit `PASS` and human acceptance;
- M1.5 is not authorized;
- M2 remains paused;
- all proof/non-proof boundaries remain explicit.

`SOURCE_INDEX.md` may add links for:

- `docs/nullforge/M1_HANDOFF.md`;
- MB-T002 milestone closeout docs under `docs/nullforge/milestones/M1/`;
- MB-T002 plan/report artifacts;
- auditor prompt and fresh-auditor next step if created.

Do not replace existing source authority docs or create competing current-status/source-index files.

## Historical HOLD Preservation

The implementation must state:

```text
DA-T003 original attempt: HOLD
DA-T003R/H/V/S: bounded decision/evidence/setup chain
DA-T003-RESUME: separate resumed implementation PASS
```

It must not state or imply that `DA-T003` became `PASS`.

## Proof/Non-Proof Matrix Plan

The proof matrix must map:

- each direct M1 ticket to its verdict, authority path, proof, and non-proof;
- each evidence class to a status such as `PROVEN_FOR_M1`, `NARROWLY_PROVEN`, `PROVEN_FOR_SCOPE`, or `NOT_PROVEN`;
- each carryforward limitation to downstream gates.

The matrix must distinguish:

- scaffold proof from bridge proof;
- process-level launch proof from screenshot or UI interaction proof;
- fixed bridge smoke from general bridge behavior;
- read-only artifacts field display from artifact production/indexing/file access;
- technical proof from product/user/trading/release validation.

## Carryforward Classification Plan

Carryforward limitations should use classifications from the incoming package:

- `NONBLOCKING_CARRYFORWARD`
- `BLOCKING_M2`
- `BLOCKING_RELEASE`
- `DEFERRED`

Known nonblocking M1 carryforward:

- no screenshot/click proof;
- no runtime non-empty artifact proof;
- no general bridge;
- no workspace;
- no artifact production/indexing/file access;
- no dataset import or DatasetCapabilityMap;
- no sidecar/package/clean-machine/release proof;
- no user/product/market/trading/financial/legal/data-license proof.

## M1.5 Entry-Gate Plan

M1.5 is planning/context work only. It may be recommended after:

- MB-T002 local role-loop artifacts exist;
- fresh auditor returns `PASS`;
- human accepts MB-T002 and closes M1;
- human approves M1.5;
- M2 remains paused;
- full-corpus expansion is additive/crosswalked;
- Obsidian vault is design memory/navigation, not repo truth.

The exact next artifact may be named but not generated:

```text
NullForge_Prompt_For_M1_5_Full_Corpus_Expansion_And_Obsidian_Vault_Baseline_v0_1.md
```

## Docs-Only Checks

Required checks:

- `git status --short`
- `git diff --name-only`
- `git diff --check`
- `Test-Path` for required MB-T002 docs/reports
- `rg -n "Decision: PASS|Decision: HOLD"` against direct audit reports
- targeted checks for `M1_MB_T002_IMPLEMENTED_AUDIT_PENDING`, `M1.5`, `M2 remains paused`, `DA-T003`, `HOLD`, `engine.cli_help_smoke`, `No screenshot`, `No button-click`, `artifacts: []`, `not proven`
- forbidden-path diff check against app, engine, package, dependency, test, schema, fixture, CI, generated-reference, and release paths
- changed-doc link/path scan for repo-local links
- no-new-runtime-evidence claim scan

Forbidden checks:

- no `pnpm build`, `cargo check`, `tauri dev`, Python CLI run, full tests, docs build, runtime command, install command, or environment repair as MB-T002 evidence.

## Rollback/Repair Route

If implementation hits a source conflict, scope conflict, or human gate before audit, stop and report the blocker.

If fresh audit returns `HOLD` or `REJECT`, perform one bounded repair only if:

- repair is docs/evidence-only inside MB-T002 scope;
- no new dependency, code, permission, environment mutation, runtime evidence, M1.5, M2, or source-of-truth replacement is required;
- no human gate must be resolved first.

After one repair, rerun a fresh audit. If the second audit is not `PASS`, stop.

## Human-Gate Triggers

Human decisions required after MB-T002 audit:

- accept or reject MB-T002 audit;
- close or hold M1;
- approve or deny M1.5;
- confirm M2 remains paused;
- confirm full-corpus expansion is additive, not a destructive restart;
- confirm Obsidian vault remains design memory/navigation, not repo truth.

Stop before any dependency change, permission/capability expansion, filesystem access, sidecar/process expansion, environment mutation, raw/private data or fixture work, repo identity change, public sharing/release, M1.5 generation, M2 work, or source-of-truth replacement.

## Out Of Scope

Out of scope:

- app/code implementation;
- Tauri/app expansion;
- new bridge commands;
- sidecar/workspace/artifact-file behavior;
- dataset/fixture work;
- Logic Factory, Visual Replay, EvidenceCard work;
- dependency/capability/environment changes;
- runtime/build/test reruns presented as new evidence;
- installer/signing/updater/release work;
- repo rename or legal/trademark conclusion;
- M1.5 generation;
- M2 ticket generation or execution;
- merge, push, tag, public release, or public claims.

## Ready Rule Result

Plan path: `plans/nullforge/MB-T002/PLAN.md`

Acceptance path: `plans/nullforge/MB-T002/ACCEPTANCE.md`

Implementor prompt path: `plans/nullforge/MB-T002/IMPLEMENTOR_PROMPT.md`

Allowed files: listed above.

Forbidden files: listed above.

Checks: docs/evidence checks only.

Risks:

- Unsupported promotion of narrow proof into MVP/general bridge/release claims.
- Losing `DA-T003` historical `HOLD`.
- Treating incoming package text as repo truth.
- Creating M1.5 content prematurely.
- Implementor self-auditing if fresh auditor is unavailable.

Human gates:

- MB-T002 verdict acceptance, M1 closure, M1.5 approval, M2 pause, additive corpus expansion, vault authority boundary.

Ready for implementor: YES
