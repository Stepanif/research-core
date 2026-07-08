# MB-T002 Acceptance Criteria

Ticket: `MB-T002 - M1 Desktop Bridge Proof Handoff, Audit, and M1.5 Entry Gate`

Planner date: `2026-06-29`

## Required Source And Audit Paths

MB-T002 implementation is acceptable only if these repo-local paths exist after implementation:

- `plans/nullforge/MB-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/MB-T002/CONTEXT_BUNDLE_MANIFEST.md`
- `plans/nullforge/MB-T002/PLAN.md`
- `plans/nullforge/MB-T002/ACCEPTANCE.md`
- `plans/nullforge/MB-T002/IMPLEMENTOR_PROMPT.md`
- `docs/nullforge/M1_HANDOFF.md`
- `docs/nullforge/milestones/M1/MILESTONE_CLOSEOUT_BRIEF.md`
- `docs/nullforge/milestones/M1/M1_EVIDENCE_AND_PROOF_MATRIX.md`
- `docs/nullforge/milestones/M1/M1_LIMITATIONS_AND_NON_CLAIMS.md`
- `docs/nullforge/milestones/M1/M1_DEPENDENCY_AND_GATE_STATUS.md`
- `docs/nullforge/milestones/M1/M1_CLOSEOUT_ACCEPTANCE.md`
- `docs/nullforge/milestones/M1/M1_TO_M1_5_ENTRY_GATE.md`
- `reports/nullforge/MB-T002/IMPLEMENTATION_REPORT.md`
- `reports/nullforge/MB-T002/CHANGED_FILES.md`
- `reports/nullforge/MB-T002/TEST_RESULTS.md`
- `reports/nullforge/MB-T002/AUDITOR_PROMPT.md`

These direct audit authority paths must exist and be cited:

- `audits/nullforge/QA-T005/AUDIT_REPORT.md`
- `audits/nullforge/DA-T001/AUDIT_REPORT.md`
- `audits/nullforge/DA-T002/AUDIT_REPORT.md`
- `audits/nullforge/DA-T003/AUDIT_REPORT.md`
- `audits/nullforge/DA-T003R/AUDIT_REPORT.md`
- `audits/nullforge/DA-T003H/AUDIT_REPORT.md`
- `audits/nullforge/DA-T003V/AUDIT_REPORT.md`
- `audits/nullforge/DA-T003S/AUDIT_REPORT.md`
- `audits/nullforge/DA-T003-RESUME/AUDIT_REPORT.md`
- `audits/nullforge/DA-T004/AUDIT_REPORT.md`
- `audits/nullforge/WB-T001/AUDIT_REPORT.md`

## Verdict Consistency Checks

The closeout docs must record exactly:

- `QA-T005`: `PASS`
- `DA-T001`: `PASS`
- `DA-T002`: `PASS`
- `DA-T003`: `HOLD`
- `DA-T003R`: `PASS`
- `DA-T003H`: `PASS`
- `DA-T003V`: `PASS`
- `DA-T003S`: `PASS`
- `DA-T003-RESUME`: `PASS`
- `DA-T004`: `PASS`
- `WB-T001`: `PASS`
- `MB-T002`: pending fresh audit until the independent auditor returns a verdict

`DA-T003` must not be rewritten or described as retroactively passed.

## Proof-Class Separation

The closeout docs must explicitly separate:

- docs/planning proof from runtime proof;
- environment/toolchain proof from app proof;
- build proof from release proof;
- process-level launch proof from screenshot or UI interaction proof;
- fixed bridge smoke from general bridge support;
- read-only `result.artifacts` display from artifact production/indexing/file access;
- technical proof from user/product/market/trading/release/legal proof.

## Forbidden-Path Diff Checks

Acceptance requires a clean forbidden-path diff check showing no MB-T002 changes to:

```text
apps/nullforge-desktop
src
tests
schemas
fixtures
docs/reference
tools
.github
README.md
package.json
pnpm-lock.yaml
pnpm-workspace.yaml
Cargo.toml
Cargo.lock
```

App-local package/Cargo manifests and lockfiles are also forbidden for MB-T002.

## Markdown And Link Checks

Changed docs must:

- use existing repo-local relative link style where links are added;
- link only to files that exist;
- avoid broken newly introduced repo-local links;
- avoid creating competing current-status or source-index authorities;
- use incoming package paths as plain source references only when needed, not as repo links.

## Status/Source Consistency

`docs/nullforge/CURRENT_STATUS.md` must state an audit-pending MB-T002 state, not closed M1:

```text
Active phase: M1_MB_T002_IMPLEMENTED_AUDIT_PENDING
Active ticket: MB-T002 implemented - audit pending
```

It must also state:

- M1 is not closed until fresh audit `PASS` and human acceptance;
- M1.5 is not authorized;
- M2 remains paused;
- the narrow M1 proof and all non-proofs remain explicit.

`docs/nullforge/SOURCE_INDEX.md` must link only repo-local MB-T002 artifacts that exist after implementation.

## No-New-Runtime-Evidence Check

MB-T002 must not run or claim new:

- app build;
- Rust compile/check;
- Tauri dev/run;
- UI click;
- screenshot;
- runtime bridge invocation;
- runtime non-empty artifact output;
- Python CLI execution;
- full test suite;
- docs build;
- install/environment repair.

It may cite existing evidence recorded by prior ticket reports/audits.

## No Unsupported Promotion

The closeout must not promote:

- functional MVP status;
- general bridge;
- sidecar;
- workspace implementation;
- artifact production/indexing/file access;
- dataset import or DatasetCapabilityMap behavior;
- Logic Factory, Visual Replay, or EvidenceCard behavior;
- public release readiness;
- user/product/market/trading/financial/legal/data-license validation.

M1.5 may be named only as a future planning/context milestone gated by fresh audit `PASS` and human approval.

## Exact Human Decisions

After fresh MB-T002 audit, the human must decide:

- accept or reject MB-T002 audit;
- close or hold M1;
- approve or deny M1.5;
- confirm M2 remains paused;
- confirm full-corpus expansion is additive/crosswalked, not a destructive restart;
- confirm Obsidian vault remains design memory/navigation, not repo truth.

## Required Reports

`reports/nullforge/MB-T002/IMPLEMENTATION_REPORT.md` must include:

- branch;
- ticket ID;
- summary;
- files changed;
- acceptance status;
- commands/checks run;
- tests/checks passed/failed/skipped;
- deviations;
- dependency/security/migration/deployment changes, if any, expected to be none;
- data/file-access changes, expected to be none;
- known issues;
- human gate status;
- next recommended action.

`reports/nullforge/MB-T002/CHANGED_FILES.md` must list all changed files and classify each as expected by the plan or not.

`reports/nullforge/MB-T002/TEST_RESULTS.md` must list all docs/evidence checks and skipped forbidden runtime/build checks.

`reports/nullforge/MB-T002/AUDITOR_PROMPT.md` must require auditor outputs:

- `audits/nullforge/MB-T002/AUDIT_REPORT.md`
- `audits/nullforge/MB-T002/FINDINGS.md`
- `audits/nullforge/MB-T002/REPAIR_PROMPT.md`

The auditor verdict must be exactly one of:

```text
PASS
HOLD
REJECT
```

## Done Definition

Implementation is done only when:

- all planned docs/report artifacts exist;
- direct verdicts match audit authorities;
- proof/non-proof boundaries are explicit;
- `DA-T003` historical `HOLD` is preserved;
- status/source index are audit-pending and not over-promoted;
- docs/evidence checks pass or are honestly skipped with scope reasons;
- no forbidden files/actions occurred;
- a fresh auditor prompt exists;
- if no fresh auditor can be run here, `FRESH_AUDITOR_NEXT_STEP.md` exists and implementation stops without self-audit.

M1 itself is not closed until:

```text
MB-T002 audit = PASS
AND human accepts the verdict
AND status/source navigation reflects closeout
AND M1.5/M2 gates remain explicit
```
