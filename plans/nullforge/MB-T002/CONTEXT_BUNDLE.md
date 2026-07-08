# MB-T002 Context Bundle - M1 Desktop Bridge Proof Handoff

Ticket: `MB-T002 - M1 Desktop Bridge Proof Handoff, Audit, and M1.5 Entry Gate`

Curator date: `2026-06-29`

Branch: `docs/MB-T002-m1-desktop-bridge-proof-handoff`

Curator state classification: `STATE_A_MB_T002_UNSTARTED`

## Ticket Summary

MB-T002 is a docs/evidence synthesis and milestone closeout ticket. It must close M1 only if current repo-local evidence supports the narrow proof boundary established by `QA-T005` through `WB-T001`. It must not create new runtime evidence, change implementation code, broaden bridge/app/workspace/artifact behavior, generate M1.5, or start M2.

## Mission Slice

Create a repo-local M1 closeout handoff that:

- records the exact proof/non-proof boundary for M1;
- preserves `DA-T003` as a historical `HOLD`;
- summarizes the later human-approved repair/setup and separately audited resume path;
- records carryforward limitations without treating them as completed work;
- defines the human gate before M1 closeout and M1.5 entry;
- keeps M2 paused.

## Current Repo Phase And Active Ticket

Current source state from `docs/nullforge/CURRENT_STATUS.md` and `docs/nullforge/SOURCE_INDEX.md`:

- Active phase: `M1_WB_T001_AUDIT_PASS`.
- Active ticket: `WB-T001 complete - audit PASS`.
- `MB-T002` is not started in repo-local plan/report/audit folders before this branch.
- M1 is not formally closed.
- M1.5 is not authorized.
- M2 remains paused/gated.

Start gate results:

- `git switch main` reported the branch was up to date.
- `git pull --ff-only` reported `Already up to date.`
- `git status --short` returned no output before branch creation.
- Created branch `docs/MB-T002-m1-desktop-bridge-proof-handoff`.
- No repo `AGENTS.md` files exist.

Input availability note:

- The expected extracted external launcher folder was initially absent.
- The Downloads restore zip `NullForge_MB_T002_Launcher_Path_Restore_v0_1.zip` contained the expected launcher tree.
- The zip README explicitly instructed extraction to `C:\Users\Filip\Downloads`; the launcher tree was restored there so the exact prompt/ticket paths named by MB-T002 were readable.
- This external package remains workflow input only. Repo-local evidence remains authoritative.

## M1 Proof Target

M1 may close only as a narrow technical proof that the repo has:

- a project-local `.venv-qa-t005` path that proved `python -m research_core.cli --help`;
- a bounded Tauri + React + TypeScript + Vite desktop scaffold under `apps/nullforge-desktop/`;
- app-local install/build proof and process-level launch evidence;
- exactly one temporary dev-only fixed bridge command, `engine.cli_help_smoke`;
- a structured bridge response with bounded excerpts and empty `artifacts`;
- a UI that displays only the returned `result.artifacts` field read-only and handles the empty array honestly.

M1 must not be promoted to a functional MVP, general bridge, sidecar product, workspace tool, dataset tool, artifact production/indexing system, release-ready app, financial/trading validation, or legal/trademark clearance.

## Direct Evidence Sources

Primary repo-local authorities:

- `docs/nullforge/CURRENT_STATUS.md`
- `docs/nullforge/SOURCE_INDEX.md`
- `docs/nullforge/DECISION_LEDGER.md`
- `docs/nullforge/ARCHIVE_POLICY.md`
- `docs/nullforge/M0_HANDOFF.md`
- `docs/nullforge/codex/CODEX_ROLE_LOOP.md`
- `docs/nullforge/architecture/ENGINE_BRIDGE_CONTRACT.md`
- `docs/nullforge/architecture/TAURI_SCAFFOLD_PLAN.md`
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

Supporting repo-local reports and app files:

- matching plan/report artifacts for the direct ticket chain;
- `reports/nullforge/DA-T004/IMPLEMENTATION_REPORT.md`;
- `reports/nullforge/WB-T001/IMPLEMENTATION_REPORT.md`;
- `apps/nullforge-desktop/src-tauri/src/main.rs`;
- `apps/nullforge-desktop/src-tauri/capabilities/default.json`;
- `apps/nullforge-desktop/src/App.tsx`;
- `apps/nullforge-desktop/package.json`;
- `apps/nullforge-desktop/src-tauri/Cargo.toml`.

Incoming package inputs, not source truth:

- MB-T002 ticket file.
- Incoming M1 closeout acceptance, handoff, proof matrix, dependency/gate status, limitations/non-claims, audit prompt, and M1-to-M1.5 entry gate files.

## Ticket-By-Ticket Verdict Summary

| Ticket | Repo-local verdict | M1 interpretation | Authority |
|---|---:|---|---|
| `QA-T005` | `PASS` | Narrow `.venv-qa-t005` editable install and `python -m research_core.cli --help` proof only. | `audits/nullforge/QA-T005/AUDIT_REPORT.md` |
| `DA-T001` | `PASS` | Docs-only planned bridge contract; no runtime bridge proof. | `audits/nullforge/DA-T001/AUDIT_REPORT.md` |
| `DA-T002` | `PASS` | Docs-only scaffold plan; no scaffold/runtime proof. | `audits/nullforge/DA-T002/AUDIT_REPORT.md` |
| `DA-T003` | `HOLD` | Original scaffold attempt stopped before app files because Rust/Cargo were unavailable. | `audits/nullforge/DA-T003/AUDIT_REPORT.md` |
| `DA-T003R` | `PASS` | Docs-only Rust/Cargo availability decision source. | `audits/nullforge/DA-T003R/AUDIT_REPORT.md` |
| `DA-T003H` | `PASS` | Human Rust/Cargo availability gate source. | `audits/nullforge/DA-T003H/AUDIT_REPORT.md` |
| `DA-T003V` | `PASS` | Historical negative human evidence; not current toolchain proof. | `audits/nullforge/DA-T003V/AUDIT_REPORT.md` |
| `DA-T003S` | `PASS` | Human-approved setup evidence only; not scaffold proof. | `audits/nullforge/DA-T003S/AUDIT_REPORT.md` |
| `DA-T003-RESUME` | `PASS` | Separate resumed minimal shell scaffold, app-local install/build, and process-level launch evidence. | `audits/nullforge/DA-T003-RESUME/AUDIT_REPORT.md` |
| `DA-T004` | `PASS` | One fixed temporary dev-only `engine.cli_help_smoke` bridge smoke with structured response. | `audits/nullforge/DA-T004/AUDIT_REPORT.md` |
| `WB-T001` | `PASS` | Read-only display of bridge-returned `result.artifacts`; no artifact file behavior. | `audits/nullforge/WB-T001/AUDIT_REPORT.md` |

No repo-local ticket files exist for the historical tickets in a `tickets/nullforge/` tree; this repo uses `plans/`, `reports/`, `audits/`, and source docs for accepted ticket artifacts. That absence is expected and is not an evidence gap.

## Historical HOLD Preservation Rule

`DA-T003` must remain `HOLD`. Later evidence does not retroactively convert the original attempt into `PASS`.

Correct interpretation:

```text
DA-T003 original attempt: HOLD
DA-T003R/H/V/S: bounded decision/evidence/setup chain
DA-T003-RESUME: separate resumed implementation PASS
```

Forbidden interpretation:

```text
DA-T003 was retroactively PASS
```

## Known Proof Classes

| Proof class | M1 status | Evidence boundary |
|---|---|---|
| Docs/planning proof | Proven for M1 | DA-T001 bridge contract and DA-T002 scaffold plan are audited planning sources only. |
| Environment proof | Narrowly proven | `.venv-qa-t005` supports `python -m research_core.cli --help`; Rust/Cargo/Node/pnpm were rechecked before DA-T003-RESUME. |
| Build proof | Narrowly proven | App-local install/build and Rust compile/check evidence are recorded in DA-T003-RESUME/DA-T004/WB-T001 reports and audits. |
| Process-level launch proof | Proven for scope | `nullforge-desktop.exe` process observation accepted for DA-T003-RESUME and carried into DA-T004. |
| Bridge proof | Narrowly proven | Exactly one fixed `engine.cli_help_smoke` bridge command; no general bridge. |
| UI source/build proof | Narrowly proven | One trigger/result surface plus read-only artifact field display. |
| Runtime artifact proof | Not proven | Current bridge returns `artifacts: []`; no artifact production/indexing/file access. |
| User/product proof | Not proven | M1 is technical proof only. |
| Release proof | Not proven | No installer, signing, updater, clean-machine, or public release proof. |

## Known Non-Proofs

M1 does not prove:

- screenshot-level visual UI evidence;
- button-click/UI invocation evidence;
- runtime non-empty artifact arrays;
- artifact production, indexing, reads, writes, deletion, or mutation;
- workspace selection, workspace inspection, or filesystem permission enforcement;
- a general command bridge or structured ResearchCore operation set;
- packaged Python sidecar behavior;
- dataset import, DatasetCapabilityMap, Logic Factory, Visual Replay, or EvidenceCard behavior;
- clean-machine installation, installer/signing/updater, release readiness, or public distribution;
- user/product/market validation;
- trading validity or financial-advice safety;
- legal/trademark or data-license clearance.

## Allowed Paths For Planner Consideration

The planner may narrow these paths:

- `plans/nullforge/MB-T002/`
- `reports/nullforge/MB-T002/`
- `audits/nullforge/MB-T002/`
- a repo-local M1 handoff source such as `docs/nullforge/M1_HANDOFF.md`
- a repo-local milestone closeout folder if the planner chooses one, such as `docs/nullforge/milestones/M1/`
- `docs/nullforge/CURRENT_STATUS.md`, only for bounded status updates explicitly scoped by the plan
- `docs/nullforge/SOURCE_INDEX.md`, only for bounded source navigation updates explicitly scoped by the plan

## Forbidden Paths And Actions

Forbidden for MB-T002:

- implementation code changes, including `apps/nullforge-desktop/` source or config changes;
- ResearchCore Engine source/package/test/schema/generated-reference changes;
- root package, lock, Cargo, CI, fixture, dataset, or tool changes;
- Tauri/app expansion, new bridge commands, permissions/capabilities expansion, sidecar behavior, workspace/file access behavior, artifact file behavior;
- dependency changes, environment mutation, runtime/build/test reruns presented as new evidence;
- raw/private data, ES.zip, fixture creation, dataset import;
- Logic Factory, Visual Replay, EvidenceCard, AI/model, broker/live, financial-advice, release/signing/updater work;
- M1.5 generation, M2 ticket generation/execution, merge to main, push, tag, release, or public claims.

## Required Docs-Only Checks

The implementor/auditor should use docs/evidence checks only:

- `git status --short`
- `git diff --name-only`
- `git diff --check`
- required path existence checks
- audit verdict extraction from direct M1 authorities
- Markdown link/path checks for changed docs
- targeted content checks for proof/non-proof language
- forbidden-path diff checks against code, app, engine, package, dependency, fixture, CI, schema, test, generated reference, and release paths
- no-new-runtime-evidence claim check

Do not rerun runtime/build/app commands as MB-T002 evidence.

## Human-Gate Triggers

Human gate is required for:

- accepting or rejecting the MB-T002 audit verdict;
- closing or holding M1;
- approving or denying M1.5;
- confirming full-corpus expansion is additive/crosswalked, not a destructive restart;
- confirming Obsidian vault remains design memory/navigation, not repo truth;
- confirming M2 remains paused;
- any new dependency, permission/capability, filesystem access, sidecar/process expansion, environment mutation, data/fixture import, raw/private data handling, public sharing/release, repo identity change, or source-of-truth replacement.

## Source Conflicts

No unresolved repo-local source conflict found.

Resolved input availability issue:

- The external launcher path was restored from the provided restore zip before reading prompts.
- This does not promote external package content to repo truth.

## Evidence Gaps

No blocker for planner.

Known carryforward evidence gaps, not blockers for docs-only MB-T002 if honestly recorded:

- no screenshot-level visual UI proof;
- no button-click proof;
- no runtime non-empty artifact proof;
- no general bridge/workspace/sidecar/dataset/release proof.

## Open Questions

- Which exact repo-local closeout location should be used for M1 milestone docs: `docs/nullforge/M1_HANDOFF.md`, `docs/nullforge/milestones/M1/`, or another narrow convention? Planner must choose one without creating competing current-status/source-index authorities.
- Should `CURRENT_STATUS.md` and `SOURCE_INDEX.md` be updated during implementor work, or only after fresh audit/human gate? Planner must scope this explicitly.
- Fresh auditor execution may not be available inside this same Codex pass. If unavailable, implementor must create `reports/nullforge/MB-T002/FRESH_AUDITOR_NEXT_STEP.md` and stop after implementation.

## Curator Return

Created files:

- `plans/nullforge/MB-T002/CONTEXT_BUNDLE.md`
- `plans/nullforge/MB-T002/CONTEXT_BUNDLE_MANIFEST.md`

Current branch/state:

- `docs/MB-T002-m1-desktop-bridge-proof-handoff`
- Worktree expected to become dirty only with MB-T002 plan artifacts after this curator writes files.

Included sources:

- Repo-local active status/source/governance docs.
- Direct M1 audit authorities and selected implementation reports.
- Bounded app files for source-boundary verification only.
- Incoming MB-T002 ticket and M1 closeout package as workflow input, not repo truth.

Excluded sources:

- full repo dump;
- raw/private data and ES.zip;
- unrelated ResearchCore research outputs;
- archive content not needed for current decisions;
- old chats and stale prompts;
- future M2 design speculation;
- generated outputs and dependency/build caches.

Evidence gaps:

- Only carryforward non-proofs listed above; no planner blocker.

Conflicts:

- None unresolved.

Open questions:

- Planner must select allowed closeout doc paths and status/source update timing.

Ready for planner: YES

Status code: `READY_FOR_PLANNER`
