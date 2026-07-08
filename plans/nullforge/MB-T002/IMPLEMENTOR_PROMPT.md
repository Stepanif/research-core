# Implementor Prompt - MB-T002 M1 Desktop Bridge Proof Handoff

You are the docs/evidence Implementor for:

```text
MB-T002 - M1 Desktop Bridge Proof Handoff, Audit, and M1.5 Entry Gate
```

Repository:

```text
C:\Users\Filip\Desktop\Repos\research-core
```

## Read First

Read and follow:

- `plans/nullforge/MB-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/MB-T002/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/MB-T002/PLAN.md`
- `plans/nullforge/MB-T002/ACCEPTANCE.md`

Use the incoming MB-T002 ticket and incoming M1 closeout package only as workflow input. Repo-local evidence is the source of truth.

## Mission

Create a docs-only M1 closeout synthesis that:

- records the exact narrow M1 proof boundary;
- preserves historical `DA-T003` `HOLD`;
- separates proof classes from non-proofs;
- records carryforward limitations and gates;
- prepares M1.5 entry gate for future human decision;
- writes the required implementation reports and fresh auditor prompt.

Do not close M1. Do not authorize M1.5. Do not start M2.

## Allowed Files

You may create/update only:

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
- `reports/nullforge/MB-T002/FRESH_AUDITOR_NEXT_STEP.md`, only if a fresh independent auditor pass cannot be run from this prompt

You must not edit the planner/curator artifacts during implementation unless a typo blocks execution and the change remains inside `plans/nullforge/MB-T002/`.

## Forbidden Files And Actions

Do not change:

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
- app-local package/Cargo manifests or lockfiles
- any raw/private data, ES.zip, generated dataset, build output, cache, virtual environment, `node_modules`, `dist`, `target`, or `src-tauri/gen`
- any M1.5 generated prompt/package or M2 ticket/package path

Do not run or claim new:

- app build;
- Rust compile/check;
- Tauri dev/run;
- Python CLI run;
- runtime bridge invocation;
- UI click;
- screenshot;
- runtime non-empty artifact output;
- install/environment repair;
- full tests;
- docs build.

Do not add code, dependencies, Tauri permissions/capabilities, bridge commands, sidecar behavior, workspace/file access behavior, artifact file behavior, dataset/fixture work, AI/model calls, broker/live behavior, release/signing/updater work, repo rename, trademark/legal conclusion, or financial-advice/trading claims.

## Required Closeout Docs

Create `docs/nullforge/M1_HANDOFF.md` with:

- date `2026-06-29`;
- ticket `MB-T002`;
- status `IMPLEMENTED_AUDIT_PENDING`;
- narrow M1 result;
- direct ticket verdict table;
- proof/non-proof summary;
- human decisions needed;
- next action: fresh MB-T002 audit, then human gate.

Create `docs/nullforge/milestones/M1/MILESTONE_CLOSEOUT_BRIEF.md` with:

- M1 identity and purpose;
- direct evidence set;
- exact narrow claims supported;
- explicit non-goals;
- source authority statement;
- provisional synthesis pending audit.

Create `docs/nullforge/milestones/M1/M1_EVIDENCE_AND_PROOF_MATRIX.md` with:

- direct ticket matrix;
- evidence-class summary;
- historical `DA-T003` `HOLD` preservation rule.

Create `docs/nullforge/milestones/M1/M1_LIMITATIONS_AND_NON_CLAIMS.md` with:

- limitation classification table;
- downstream gate horizon;
- current blocker assessment;
- core non-claims.

Create `docs/nullforge/milestones/M1/M1_DEPENDENCY_AND_GATE_STATUS.md` with:

- dependency spine;
- per-ticket status table;
- gates closed after M1;
- M1.5 prerequisites;
- human approval triggers.

Create `docs/nullforge/milestones/M1/M1_CLOSEOUT_ACCEPTANCE.md` with:

- repo-specific acceptance checklist;
- M1 closure conditions;
- failure handling;
- done definition.

Create `docs/nullforge/milestones/M1/M1_TO_M1_5_ENTRY_GATE.md` with:

- M1.5 nature and non-nature;
- entry prerequisites;
- repo/vault/Graphify/chat/archive/quarantine authority model;
- additive corpus rule;
- proposed outcome states;
- exact next artifact name, not generated.

## Required Status/Source Updates

Update `docs/nullforge/CURRENT_STATUS.md` only to audit-pending MB-T002 status:

```text
Active phase: `M1_MB_T002_IMPLEMENTED_AUDIT_PENDING`
Active ticket: `MB-T002 implemented - audit pending`
```

It must say M1 is not closed until fresh audit `PASS` and human acceptance. It must say M1.5 is not authorized and M2 remains paused.

Update `docs/nullforge/SOURCE_INDEX.md` only to link repo-local MB-T002 artifacts that exist after implementation. Do not create a competing current-status or source-index authority.

## Required Reports

Create:

- `reports/nullforge/MB-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/MB-T002/CHANGED_FILES.md`
- `reports/nullforge/MB-T002/TEST_RESULTS.md`
- `reports/nullforge/MB-T002/AUDITOR_PROMPT.md`

If a fresh auditor cannot be launched from the current environment, create:

- `reports/nullforge/MB-T002/FRESH_AUDITOR_NEXT_STEP.md`

That file must contain this exact next prompt path:

```text
C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\PROMPTS\FRESH_AUDITOR_FALLBACK_PROMPT.md
```

Do not grade your own work.

## Required Checks

Run docs/evidence checks only:

- `git status --short`
- `git diff --name-only`
- `git diff --check`
- required `Test-Path` checks for MB-T002 docs/reports
- direct audit verdict extraction checks
- targeted content checks for proof/non-proof terms
- forbidden-path diff checks
- link/path checks for changed docs
- no-new-runtime-evidence claim checks

Record every command in `TEST_RESULTS.md`.

Forbidden runtime/build checks must be recorded as skipped by design, not run.

## Stop Conditions

Stop and report if:

- repo state has unrelated dirty changes;
- a direct audit authority is missing;
- verdicts conflict;
- a source/status contradiction appears;
- a required output would require forbidden files/actions;
- a human gate is triggered before docs synthesis;
- fresh audit is unavailable after implementation.

## Auditor Prompt Requirements

`reports/nullforge/MB-T002/AUDITOR_PROMPT.md` must instruct a fresh independent auditor to create:

- `audits/nullforge/MB-T002/AUDIT_REPORT.md`
- `audits/nullforge/MB-T002/FINDINGS.md`
- `audits/nullforge/MB-T002/REPAIR_PROMPT.md`

The verdict must be exactly one:

```text
PASS
HOLD
REJECT
```

The auditor must verify:

- docs/evidence-only scope;
- changed files are allowed;
- direct verdicts match authorities;
- `DA-T003` `HOLD` is preserved;
- proof classes are separated;
- no new runtime evidence is invented;
- no unsupported M1, M1.5, M2, MVP, release, trading, financial, legal, or data claims are promoted;
- M1.5 is only a future planning/context gate;
- M2 remains paused.

## Implementor Return

When done, return:

- created/updated files;
- checks run;
- skipped checks;
- source conflicts, if any;
- human gates triggered;
- next action.

If fresh independent audit cannot run here, the next action must be fresh auditor execution using `reports/nullforge/MB-T002/AUDITOR_PROMPT.md` or the fallback prompt path recorded in `FRESH_AUDITOR_NEXT_STEP.md`.
