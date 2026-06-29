# MB-T002 Context Bundle Manifest

Ticket: `MB-T002 - M1 Desktop Bridge Proof Handoff, Audit, and M1.5 Entry Gate`

Curator date: `2026-06-29`

Branch: `docs/MB-T002-m1-desktop-bridge-proof-handoff`

## Included Sources

| Path | Truth status | Why included | Section or evidence used | Last-known verdict | Refresh trigger |
|---|---|---|---|---|---|
| `AGENTS.md` | Absent | Required by curator prompt. | `Test-Path` false and `rg --files -g AGENTS.md` no output. | Not applicable | Recheck if repo adds an `AGENTS.md`. |
| `docs/nullforge/CURRENT_STATUS.md` | Active repo-local status source | Establishes current phase, active ticket, proof limits, blockers, and downstream gates. | Active phase `M1_WB_T001_AUDIT_PASS`; WB-T001 audit `PASS`; MB-T002 not started; M1.5/M2 gated. | WB-T001 status accepted by source docs | Refresh before planner/implementor/audit if status changes. |
| `docs/nullforge/SOURCE_INDEX.md` | Active repo-local source navigation | Confirms MB-T002 not started and links direct active sources. | Active docs table; pending downstream docs row; app file source entries. | WB-T001 source navigation accepted by source docs | Refresh when new MB-T002 files are written. |
| `docs/nullforge/DECISION_LEDGER.md` | Active decision ledger | Preserves accepted M0/ADR decisions and pending source import boundaries. | `NF-D0001` through `NF-D0006`; repo name and source-promotion boundaries. | Accepted through prior audits | Refresh if a new ADR/source decision lands. |
| `docs/nullforge/ARCHIVE_POLICY.md` | Active governance source | Defines active docs, design memory, archive, quarantine, prompt, and promotion rules. | Active docs and promotion rule sections. | Accepted by PF-T002/CX-T001 chain | Refresh if source authority policy changes. |
| `docs/nullforge/M0_HANDOFF.md` | Active milestone handoff precedent | Provides MB-T001 handoff convention and proof/non-proof style. | Completed ticket table, handoff result, human decisions, M1 readiness. | MB-T001 audit `PASS` | Refresh if M0 handoff is amended. |
| `docs/nullforge/codex/CODEX_ROLE_LOOP.md` | Active workflow source | Defines context, planner, implementor, auditor, repair, artifacts, PASS/HOLD/REJECT, human gates. | Role loop, artifact tree, docs-only tickets, source truth, human gates. | CX-T001 audit `PASS` | Refresh if role loop changes. |
| `docs/nullforge/architecture/ENGINE_BRIDGE_CONTRACT.md` | Active DA-T001 bridge-planning source | Establishes planned bridge allowlist and denies arbitrary shell/workspace/file/network expansion. | DA-T001 non-proof, bridge principles, `engine.cli_help_smoke` candidate, permission/file boundaries. | DA-T001 audit `PASS` | Refresh if bridge contract changes by scoped ticket. |
| `docs/nullforge/architecture/TAURI_SCAFFOLD_PLAN.md` | Active DA-T002 scaffold-planning source | Establishes launch-only scaffold plan and no-proof inflation rules. | Docs-only boundaries, DA-T003 launch-only constraints, bridge/sidecar deferrals. | DA-T002 audit `PASS` | Refresh if scaffold plan changes by scoped ticket. |
| `docs/nullforge/blueprint/volumes/NullForge_Volume_02_Planner_Implementor_Auditor_Loop_QA_Gates_Human_Gates_Codex_Execution_System_v0_4.md` | Active design/workflow memory | Supports role-loop and PASS/HOLD/REJECT doctrine. | Context curator, planner, implementor, auditor, repair, human gate, docs-only sections. | PF-T001 import `PASS`; design memory only | Refresh only if promoted volume file changes. |
| `docs/nullforge/blueprint/volumes/NullForge_Volume_03_Windows_Tauri_Desktop_Architecture_ResearchCore_Engine_Bridge_Sidecar_Contract_Packaging_Spike_v0_4.md` | Active design memory | Supports M1 architecture intent and proof boundaries. | Tauri/bridge/sidecar planning context only; repo-local DA-T001/DA-T002 supersede implementation truth. | PF-T001 import `PASS`; design memory only | Refresh only if promoted volume file changes. |
| `docs/nullforge/blueprint/volumes/NullForge_Volume_07_Roadmap_Milestones_Ticket_Backlog_Codex_Prompt_Packs_First_Execution_Batch_v0_4.md` | Active planning memory | Confirms sequence from DA-T004 to WB-T001 to MB-T002 and M2 pause after M1. | Ticket table rows 260-267; M1 package plan; milestone handoff template. | PF-T001 import `PASS`; planning memory only | Refresh if roadmap is amended by scoped ticket. |
| `audits/nullforge/QA-T005/AUDIT_REPORT.md` | Direct audit authority | Establishes narrow environment readiness proof. | `Decision: PASS`; `.venv-qa-t005`; no downstream app/bridge work. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/QA-T005/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records exact QA-T005 commands already run. | `.venv-qa-t005` install/import/help command results. | Ready-for-audit then audit `PASS` | Refresh if report changes. |
| `audits/nullforge/DA-T001/AUDIT_REPORT.md` | Direct audit authority | Establishes bridge contract as docs-only proof. | `Decision: PASS`; planned contract not implementation proof. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/DA-T001/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records DA-T001 source doc and boundaries. | Contract creation; no runtime/app/bridge command. | Audit `PASS` | Refresh if report changes. |
| `audits/nullforge/DA-T002/AUDIT_REPORT.md` | Direct audit authority | Establishes scaffold plan as docs-only proof. | `Decision: PASS`; no app/scaffold/runtime proof. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/DA-T002/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records DA-T002 boundaries and no command reruns. | Scaffold plan creation; bridge deferred. | Audit `PASS` | Refresh if report changes. |
| `audits/nullforge/DA-T003/AUDIT_REPORT.md` | Direct audit authority | Preserves original blocked scaffold attempt. | `Decision: HOLD`; Rust/Cargo unavailable; no app files. | `HOLD` | Refresh if repaired by explicit historical audit action. |
| `reports/nullforge/DA-T003/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records stop condition and no scaffold creation. | Node/pnpm checks passed; Rust/Cargo blocked; no bridge/app files. | Audit `HOLD` | Refresh if report changes. |
| `audits/nullforge/DA-T003R/AUDIT_REPORT.md` | Direct audit authority | Records docs-only Rust/Cargo decision chain. | `Decision: PASS`; DA-T003 remains blocked without human action. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/DA-T003R/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records decision-source scope. | No install/build/app/bridge/runtime command. | Audit `PASS` | Refresh if report changes. |
| `audits/nullforge/DA-T003H/AUDIT_REPORT.md` | Direct audit authority | Records human Rust/Cargo gate. | `Decision: PASS`; no environment repair or toolchain probe rerun. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/DA-T003H/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records human-only gate source. | No install/build/app/bridge/runtime command. | Audit `PASS` | Refresh if report changes. |
| `audits/nullforge/DA-T003V/AUDIT_REPORT.md` | Direct audit authority | Records historical negative Rust/Cargo human evidence. | `Decision: PASS`; not current Codex toolchain proof. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/DA-T003V/EVIDENCE_RECORD.md` | Supporting evidence record | Shows historical Rust/Cargo unavailable state before setup. | `where.exe`/version failure summary and non-proofs. | Audit `PASS` | Refresh if evidence record changes. |
| `audits/nullforge/DA-T003S/AUDIT_REPORT.md` | Direct audit authority | Records human-approved setup evidence only. | `Decision: PASS`; setup evidence does not resume DA-T003. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/DA-T003S/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records setup evidence limits. | Does not create app/package/Tauri files or bridge behavior. | Audit `PASS` | Refresh if report changes. |
| `audits/nullforge/DA-T003-RESUME/AUDIT_REPORT.md` | Direct audit authority | Establishes separate resumed scaffold proof. | `Decision: PASS`; app-local scaffold/build/process-level launch; no screenshot proof. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/DA-T003-RESUME/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records tool gate, app-local install/build, launch evidence, boundaries. | Rust/Cargo/Node/pnpm gate; process-level launch; no bridge. | Audit `PASS` | Refresh if report changes. |
| `audits/nullforge/DA-T004/AUDIT_REPORT.md` | Direct audit authority | Establishes first fixed bridge smoke proof. | `Decision: PASS`; exactly one fixed command; no screenshot/click proof. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/DA-T004/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records fixed command, structured response, build/check/launch evidence. | `engine.cli_help_smoke`; empty artifacts; no general bridge. | Audit `PASS` | Refresh if report changes. |
| `audits/nullforge/WB-T001/AUDIT_REPORT.md` | Direct audit authority | Establishes read-only artifact metadata display proof. | `Decision: PASS`; reads only `result.artifacts`; no artifact files; no screenshot/click/non-empty runtime proof. | `PASS` | Refresh if audit is repaired/amended. |
| `reports/nullforge/WB-T001/IMPLEMENTATION_REPORT.md` | Supporting implementation evidence | Records read-only artifact display and empty state. | No Rust/dependency/permission change; no artifact production. | Audit `PASS` | Refresh if report changes. |
| `plans/nullforge/MB-T001/CONTEXT_BUNDLE.md` and related MB-T001 artifacts | Handoff convention source | Shows existing milestone handoff artifact style. | M0 handoff pattern, acceptance, reports, audit convention. | MB-T001 audit `PASS` | Refresh only if MB-T001 artifacts change. |
| `audits/nullforge/MB-T001/AUDIT_REPORT.md` | Handoff audit convention | Confirms prior milestone closeout audit pattern. | `PASS`; M0 handoff not implementation proof. | `PASS` | Refresh if amended. |
| `apps/nullforge-desktop/src-tauri/src/main.rs` | Bounded implementation source for verification only | Confirms one command, fixed Python/help args, structured response, empty artifacts. | `COMMAND_ID`, `Command::new`, fixed args, `artifacts: vec![]`, `generate_handler![run_engine_cli_help_smoke]`. | Covered by DA-T004/WB-T001 audits | Refresh if app source changes. |
| `apps/nullforge-desktop/src-tauri/capabilities/default.json` | Bounded app config for verification only | Confirms permissions remain empty. | `"permissions": []`. | Covered by DA-T003-RESUME/DA-T004/WB-T001 audits | Refresh if app config changes. |
| `apps/nullforge-desktop/src/App.tsx` | Bounded frontend source for verification only | Confirms one invoke and read-only artifact display. | `invoke("run_engine_cli_help_smoke")`; `result.artifacts.length`; map to read-only list; empty state. | Covered by DA-T004/WB-T001 audits | Refresh if app source changes. |
| `apps/nullforge-desktop/package.json` | Bounded dependency source for verification only | Confirms app-local dependency scope only. | App-local Tauri/React/Vite dependency set. | Covered by DA-T004/WB-T001 audits | Refresh if manifest changes. |
| `apps/nullforge-desktop/src-tauri/Cargo.toml` | Bounded dependency source for verification only | Confirms app-local Rust dependency scope only. | Tauri and serde scope; no broad plugin features. | Covered by DA-T004/WB-T001 audits | Refresh if manifest changes. |
| `C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\INPUTS\...\tickets\nullforge\MB-T002-m1-desktop-bridge-proof-handoff.md` | Incoming workflow input, not repo truth | Defines current MB-T002 scope and forbidden actions. | Purpose, outputs, forbidden actions, human gate, tests/checks. | No audit authority | Refresh only from exact external package path if human supplies replacement. |
| `C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\INPUTS\...\milestones\nullforge\M1-desktop-bridge-proof-closeout\M1_CLOSEOUT_ACCEPTANCE.md` | Incoming acceptance baseline, not repo truth | Provides baseline criteria to convert into repo-specific acceptance. | Evidence completeness, proof/non-proof consistency, scope hygiene, human gate. | No audit authority | Refresh only from exact external package path if human supplies replacement. |
| `C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\INPUTS\...\milestones\nullforge\M1-desktop-bridge-proof-closeout\M1_EVIDENCE_AND_PROOF_MATRIX.md` | Incoming synthesis baseline, not repo truth | Provides proof-class matrix to verify against repo authorities. | Direct ticket matrix and evidence-class summary. | No audit authority | Refresh only from exact external package path if human supplies replacement. |
| `C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\INPUTS\...\milestones\nullforge\M1-desktop-bridge-proof-closeout\M1_DEPENDENCY_AND_GATE_STATUS.md` | Incoming synthesis baseline, not repo truth | Provides dependency spine and gates that remain closed. | Dependency table, historical HOLD rule, M1.5 planning gate. | No audit authority | Refresh only from exact external package path if human supplies replacement. |
| `C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\INPUTS\...\milestones\nullforge\M1-desktop-bridge-proof-closeout\M1_LIMITATIONS_AND_NON_CLAIMS.md` | Incoming synthesis baseline, not repo truth | Provides carryforward limitations and classification language. | Non-claim register and current blocker assessment. | No audit authority | Refresh only from exact external package path if human supplies replacement. |
| `C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\INPUTS\...\milestones\nullforge\M1-desktop-bridge-proof-closeout\M1_HANDOFF.md` | Incoming handoff draft, not repo truth | Provides draft handoff shape to localize. | M1 result, ticket verdicts, artifacts produced, human decisions. | No audit authority | Refresh only from exact external package path if human supplies replacement. |
| `C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\INPUTS\...\milestones\nullforge\M1-desktop-bridge-proof-closeout\M1_TO_M1_5_ENTRY_GATE.md` | Incoming gate baseline, not repo truth | Provides M1.5 scope and authority model. | Entry prerequisites, vault authority, corpus rule, next artifact. | No audit authority | Refresh only from exact external package path if human supplies replacement. |
| `C:\Users\Filip\Downloads\NullForge_MB_T002_Codex_Autoloop_Launcher_v0_2\INPUTS\...\milestones\nullforge\M1-desktop-bridge-proof-closeout\M1_CLOSEOUT_AUDIT_PROMPT.md` | Incoming auditor baseline, not repo truth | Supports later fresh auditor prompt requirements. | Scope/source/evidence/M1.5 audit questions and output paths. | No audit authority | Refresh only from exact external package path if human supplies replacement. |

## Excluded Categories

| Category | Reason excluded |
|---|---|
| Full repo dumps | Curator prompt requires smallest sufficient active context. |
| `node_modules`, `dist`, `src-tauri/target`, `src-tauri/gen`, caches, virtual environments | Generated/dependency/build outputs; not source truth for MB-T002. |
| Raw/private datasets and ES.zip | Explicitly forbidden and irrelevant to M1 closeout. |
| Unrelated ResearchCore research outputs | MB-T002 concerns NullForge M1 evidence only. |
| Old chats and stale prompt packs | Prompt/archive material is not repo truth unless promoted by audited ticket. |
| Archive content | Not needed to verify current M1 closeout; archive has no governance authority. |
| Future M2 feature design speculation | M2 remains paused; MB-T002 may only name gates. |
| Generated corpus/vault material not promoted | M1.5 is not authorized and must not be generated here. |
| App/build/runtime command output generated during MB-T002 | New runtime evidence is forbidden for this docs-only ticket. |

## Evidence Gaps

No planner-blocking evidence gap found.

Carryforward non-proofs to preserve:

- no screenshot-level visual UI proof;
- no button-click/UI invocation proof;
- no runtime non-empty artifact array proof;
- no artifact production/indexing/file access proof;
- no general bridge, sidecar, workspace, dataset, release, user/product, trading, financial-advice, legal/trademark, or data-license proof.

## Source Conflicts

No unresolved repo-local source conflict found.

Resolved input availability issue:

- The expected external launcher path was restored from the provided Downloads restore zip before reading prompts.
- External package content remains input only and does not override repo-local evidence.

## Curator Verdict

Ready for planner: YES

Status code: `READY_FOR_PLANNER`
