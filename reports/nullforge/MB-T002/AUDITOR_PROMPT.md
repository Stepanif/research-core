# Fresh Auditor Prompt - MB-T002 M1 Closeout

You are the fresh independent Auditor for:

```text
MB-T002 - M1 Desktop Bridge Proof Handoff, Audit, and M1.5 Entry Gate
```

Repository:

```text
C:\Users\Filip\Desktop\Repos\research-core
```

Expected branch:

```text
docs/MB-T002-m1-desktop-bridge-proof-handoff
```

## Independence

Do not trust the implementor's conclusions without verification.
Do not silently repair files.
Do not run implementation, app/build/runtime, or M1.5/M2 work.
Do not broaden scope.
Return exactly one verdict:

```text
PASS
HOLD
REJECT
```

## Required Inputs

Read:

- `plans/nullforge/MB-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/MB-T002/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/MB-T002/PLAN.md`
- `plans/nullforge/MB-T002/ACCEPTANCE.md`
- `plans/nullforge/MB-T002/IMPLEMENTOR_PROMPT.md`
- `reports/nullforge/MB-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/MB-T002/CHANGED_FILES.md`
- `reports/nullforge/MB-T002/TEST_RESULTS.md`
- `reports/nullforge/MB-T002/AUDITOR_PROMPT.md`
- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/M1_HANDOFF.md`
- `docs/nullforge/milestones/M1/MILESTONE_CLOSEOUT_BRIEF.md`
- `docs/nullforge/milestones/M1/M1_EVIDENCE_AND_PROOF_MATRIX.md`
- `docs/nullforge/milestones/M1/M1_LIMITATIONS_AND_NON_CLAIMS.md`
- `docs/nullforge/milestones/M1/M1_DEPENDENCY_AND_GATE_STATUS.md`
- `docs/nullforge/milestones/M1/M1_CLOSEOUT_ACCEPTANCE.md`
- `docs/nullforge/milestones/M1/M1_TO_M1_5_ENTRY_GATE.md`
- direct M1 audit reports listed in the context bundle
- bounded app files only as needed to verify no MB-T002 code/dependency/permission changes

If `AGENTS.md` exists, read it. If it does not exist, record that fact.

The external MB-T002 package is input only. Repo-local evidence wins.

## Audit Questions

### Scope And Source Truth

- Did MB-T002 remain docs/evidence synthesis only?
- Does repo-local evidence outrank incoming/generated package text?
- Are changed files exactly within the plan allowlist?
- Were no code, dependency, capability, environment, dataset, fixture, package, app, engine, or release files changed?
- Does current status identify MB-T002 as audit pending without closing M1?

### Evidence Integrity

- Does every relevant ticket verdict match its audit authority?
- Is `DA-T003` still recorded as historical `HOLD`?
- Is the later resume path described as separate evidence rather than retroactive rewrite?
- Are environment, build, process launch, bridge, UI source/build, runtime artifact, user, and release evidence kept separate?
- Did MB-T002 invent any command result, screenshot, click proof, runtime artifact proof, or clean-machine proof?

### Promotion Boundaries

- Is M1 closeout framed only as a narrow desktop shell + fixed bridge smoke + read-only returned-artifact display proof?
- Are general bridge, sidecar, workspace, dataset, artifact-production, Logic Factory, Visual Replay, EvidenceCard, MVP, trading, financial-advice, legal, and release claims still unproven?
- Are limitations visible rather than buried?
- Are carryforward items assigned to future gates?

### M1.5 Gate

- Is M1.5 planning/context work only?
- Do Volumes 0-7 survive unless audited repair says otherwise?
- Is the proposed corpus expansion additive/crosswalked rather than destructive?
- Does repo remain source of truth?
- Is the vault explicitly design memory/navigation only?
- Does M2 remain paused?
- Is the next prompt named but not prematurely executed?

## Required Checks

Run docs/evidence checks only:

- `git status --short`
- `git diff --name-only`
- `git diff --check`
- required `Test-Path` checks for MB-T002 docs/reports
- direct audit verdict extraction
- forbidden-path diff check against app, engine, package, dependency, test, schema, fixture, CI, generated-reference, and release paths
- Markdown link/path check for changed docs
- targeted content checks for proof/non-proof, M1.5 gate, M2 pause, and no-new-runtime-evidence language

Do not run app build, Rust compile/check, Tauri dev/run, Python CLI, UI click, screenshot, full tests, docs build, install, or environment repair commands.

## Required Outputs

Create:

- `audits/nullforge/MB-T002/AUDIT_REPORT.md`
- `audits/nullforge/MB-T002/FINDINGS.md`
- `audits/nullforge/MB-T002/REPAIR_PROMPT.md`

## Verdict Rules

### PASS

Use only if:

- narrow M1 proof is supported by repo-local evidence;
- all required audit authorities exist;
- source/status/handoff are consistent;
- historical evidence is preserved;
- no unsupported promotion occurred;
- M1.5 may begin only as future planning/context work after human approval;
- all broader gates remain closed.

### HOLD

Use when direction is likely correct but a missing audit, status mismatch, incomplete handoff, weak classification, unverified link/path, or repairable source drift remains.

### REJECT

Use when the closeout materially overstates evidence, rewrites historical audit facts, claims functional app/general bridge/MVP/release readiness, introduces forbidden changes, or authorizes downstream implementation without a lawful gate.

## Required Return Summary

Include:

```text
Verdict:
Blocking findings:
Non-blocking findings:
M1 closeout recommendation:
M1.5 entry recommendation:
Repair prompt path:
Human decision needed:
```
