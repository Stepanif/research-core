# NullForge Source Index

Date: `2026-07-08`

Active phase: `M8Z-D6A-R3_POST_MERGE_SOURCE_TRUTH_CLOSEOUT_PASS_READY_FOR_D6B_OR_AUTHORIZED_UI_IMPLEMENTATION_PACKAGE`

This index links only to repo-local files that exist. Incoming package sources that are not repo-local are listed in plain text and are not linked as repo paths. R3 repaired the stale active-phase header after PR #1 merged D6A design authority and R2B deterministic CI repair to main.

Completed M0 baseline context: `REPO_SOURCE_IMPORT_BASELINE`.

## Active docs

| Source | Purpose | Truth status |
|---|---|---|
| [NullForge README](README.md) | Entry point for NullForge docs. | Active NullForge planning navigation. |
| [Current Status](CURRENT_STATUS.md) | Current NullForge state, gates, blockers, next action. | Active R3 post-merge source-truth closeout; PR #1 merged, D6A/R2B are on main, implementation remains blocked. |
| [Source Index](SOURCE_INDEX.md) | Index of repo-local NullForge sources and external active inputs. | Active R3 source navigation through D6A/R2B/R3; M9/private alpha remains paused. |
| [Decision Ledger](DECISION_LEDGER.md) | Seed decision and pending ADR ledger. | Active NullForge decision tracking after PF-T002 audit disposition. |
| [Archive Policy](ARCHIVE_POLICY.md) | Source authority, archive, quarantine, and prompt policy. | Active NullForge governance baseline after PF-T002 audit disposition. |
| [M0 Handoff](M0_HANDOFF.md) | M0 repo source import and canonical baseline handoff summary. | Active MB-T001 handoff source after MB-T001 audit `PASS`; not implementation proof. |
| [M1 Handoff](M1_HANDOFF.md) | M1 desktop shell and first bridge proof handoff summary. | Active MB-T002 closeout source after audit `PASS` and human acceptance; M1 closed narrowly; M1.5 approved with carryforward; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| [M1 Closeout Brief](milestones/M1/MILESTONE_CLOSEOUT_BRIEF.md) | M1 identity, purpose, direct evidence set, narrow claims, and non-goals. | Active MB-T002 closeout source; PASS + human accepted; M1 closed narrowly; M1.5 approved with carryforward; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| [M1 Evidence And Proof Matrix](milestones/M1/M1_EVIDENCE_AND_PROOF_MATRIX.md) | Direct ticket proof/non-proof matrix and evidence-class summary. | Active MB-T002 closeout source; PASS + human accepted; M1 closed narrowly; M1.5 approved with carryforward; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| [M1 Limitations And Non-Claims](milestones/M1/M1_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and downstream gate classification. | Active MB-T002 closeout source; PASS + human accepted; M1 closed narrowly; M1.5 approved with carryforward; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| [M1 Dependency And Gate Status](milestones/M1/M1_DEPENDENCY_AND_GATE_STATUS.md) | M1 dependency spine and gates that remain closed. | Active MB-T002 closeout source; PASS + human accepted; M1 closed narrowly; M1.5 approved with carryforward; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| [M1 Closeout Acceptance](milestones/M1/M1_CLOSEOUT_ACCEPTANCE.md) | Repo-specific MB-T002 and M1 closeout acceptance checklist. | Active MB-T002 closeout source; PASS + human accepted; M1 closed narrowly; M1.5 approved with carryforward; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| [M1 To M1.5 Entry Gate](milestones/M1/M1_TO_M1_5_ENTRY_GATE.md) | Human-gated M1.5 planning/context entry criteria and authority model. | Active MB-T002 closeout source; M1.5 approved with carryforward as planning/context work only; M2 was later separately authorized and now has MB-T004 audit PASS with human gate pending. |
| [Codex Role Loop](codex/CODEX_ROLE_LOOP.md) | NullForge-specific context curator, planner, implementor, auditor, repair, and human-gate workflow. | Active CX-T001 workflow source after CX-T001 audit `PASS`; not implementation proof. |
| [QA Command Discovery](qa/COMMAND_DISCOVERY.md) | QA-T001 existing repo command and test discovery record. | Active QA-T001 discovery source after QA-T001 audit `PASS`; not implementation proof. |
| [QA Environment Triage](qa/ENVIRONMENT_TRIAGE.md) | QA-T002 local Python environment and CLI/runtime blocker triage record. | Active QA-T002 triage source after audit `PASS`; not environment repair or implementation proof. |
| [QA Environment Repair Decision](qa/ENVIRONMENT_REPAIR_DECISION.md) | QA-T003 human-gated local Python environment repair/readiness decision packet. | Active QA-T003 implementation source after audit `PASS`; not environment repair or CLI readiness proof. |
| [QA Environment Repair Path](qa/ENVIRONMENT_REPAIR_PATH.md) | QA-T004 human-gated local Python environment repair/readiness path preparation packet. | Active QA-T004 implementation source after audit `PASS`; not environment repair or CLI readiness proof. |
| [QA Environment Repair Execution](qa/ENVIRONMENT_REPAIR_EXECUTION.md) | QA-T005 human-approved isolated project-local virtual environment repair/readiness execution record. | Active QA-T005 execution source after audit `PASS`; readiness proof is limited to `.venv-qa-t005`. |
| [Rust/Cargo Toolchain Decision](qa/RUST_CARGO_TOOLCHAIN_DECISION.md) | DA-T003R human-gated Rust/Cargo availability decision path for DA-T003 HOLD. | Active DA-T003R source after audit `PASS`; docs-only and not Rust/Cargo installation, PATH repair, environment repair, toolchain proof, app scaffold, package/dependency work, or runtime proof. |
| [Human Rust/Cargo Availability Gate](qa/HUMAN_RUST_CARGO_AVAILABILITY_GATE.md) | DA-T003H human-only Rust/Cargo availability gate with DA-T003V human evidence entry. | Active DA-T003H source after audit `PASS`, updated by DA-T003V evidence recording after audit `PASS`; docs-only and not Rust/Cargo installation, PATH repair, environment repair, toolchain proof, app scaffold, package/dependency work, or runtime proof. |
| [Rust/Cargo Setup Path](qa/RUST_CARGO_SETUP_PATH.md) | DA-T003S human-approved Rust/Cargo setup path and setup evidence. | Active DA-T003S source after audit `PASS`; setup evidence only and not DA-T003 resume, app scaffold, package/dependency readiness, Tauri runtime, bridge behavior, sidecar behavior, or runtime proof. |
| [Engine Bridge Contract](architecture/ENGINE_BRIDGE_CONTRACT.md) | DA-T001 planned desktop bridge command contract. | Active DA-T001 source after audit `PASS`; docs-only and not bridge/app implementation proof. |
| [Tauri Scaffold Plan](architecture/TAURI_SCAFFOLD_PLAN.md) | DA-T002 planned Tauri app scaffold source document. | Active DA-T002 source after audit `PASS`; docs-only and not app/scaffold/runtime implementation proof. |
| [ADR-T001 - Name/platform/stack/engine](adr/ADR-T001-name-platform-stack-engine.md) | Records working product name, first platform, default desktop stack direction, and ResearchCore Engine boundary. | Active NullForge decision record after ADR-T001 audit `PASS`; not implementation proof. |
| [ADR-T002 - Local-first/no-cloud MVP](adr/ADR-T002-local-first-no-cloud-mvp.md) | Records local-first/no-cloud MVP boundary. | Active NullForge decision record after ADR-T002 audit `PASS`; not implementation proof. |
| [PF-T000 Import Plan](import/PF-T000_IMPORT_PLAN.md) | Bounded import and source-of-truth plan. | Active PF-T000 source after audit `PASS`. |
| [PF-T000 Repo Inventory](import/PF-T000_REPO_INVENTORY.md) | Repo inventory and ResearchCore boundary context. | Active PF-T000 source after audit `PASS`. |
| [PF-T000 Conflicts And Gates](import/PF-T000_CONFLICTS_AND_GATES.md) | Conflict and gate register. | Active PF-T000 source after audit `PASS`. |
| [Blueprint Volume README](blueprint/volumes/README.md) | Volume folder authority and volume list. | Active PF-T001 source after audit `PASS`. |
| [Volume Import Manifest](blueprint/volumes/VOLUME_IMPORT_MANIFEST.md) | Imported volume records, hashes, selected entries, and prompt exclusions. | Active PF-T001 source after audit `PASS`. |


## M8Z-D6A-R3 post-merge closeout sources

| Source | Purpose | Truth status |
|---|---|---|
| [R3 Closeout Summary](milestones/M8Z-D6A-R3/R3_CLOSEOUT_SUMMARY.md) | Post-merge closeout state after PR #1 merged. | Active R3 closeout source; docs-only, no implementation proof. |
| [R3 Next Action Gate](milestones/M8Z-D6A-R3/R3_NEXT_ACTION_GATE.md) | Next authorized path and required gate options. | D6B static previews or separately authorized UI implementation package; not M9/private alpha. |
| [R3 Limitations And Non-Claims](milestones/M8Z-D6A-R3/R3_LIMITATIONS_AND_NON_CLAIMS.md) | R3 limitations and prohibited claims. | Active limitation record. |
| [R3 T001 Plan](../../plans/nullforge/M8Z-D6A-R3-T001/PLAN.md) | R3 source-truth closeout plan. | Role-loop plan; docs-only. |
| [R3 T001 Audit](../../audits/nullforge/M8Z-D6A-R3-T001/AUDIT_REPORT.md) | Fresh R3 audit. | PASS after source-truth checks. |

## M8Z-D6A-R2B deterministic CI repair and merge evidence

| Source | Purpose | Truth status |
|---|---|---|
| [R2B Milestone Brief](milestones/M8Z-D6A-R2B/MILESTONE_BRIEF.md) | Deterministic CI repair before merge. | R2B source; repair was CI-environment constraints only. |
| [R2B CI Repair Notes](milestones/M8Z-D6A-R2B/CI_REPAIR_NOTES.md) | Records R2B constraints-file decision. | Active evidence; no package requirement or golden update. |
| [R2B T001 Audit](../../audits/nullforge/M8Z-D6A-R2B-T001/AUDIT_REPORT.md) | Fresh audit for deterministic CI repair. | PASS. |
| [R2B T001 Test Results](../../reports/nullforge/M8Z-D6A-R2B-T001/TEST_RESULTS.md) | Local constrained install, full pytest, and targeted golden checks. | PASS: full pytest 154 passed; targeted golden probe 4 passed. |
| [R2B T002 Final PR State](../../reports/nullforge/M8Z-D6A-R2B-T002/FINAL_PR_STATE.md) | PR #1 merged state and final checks. | Imported from selected R2B return evidence by R3. |
| [R2B T002 Merge Cleanup Report](../../reports/nullforge/M8Z-D6A-R2B-T002/MERGE_CLEANUP_REPORT.md) | Merge and safe local cleanup evidence. | Imported from selected R2B return evidence by R3. |
| [R2B T002 Ops Audit Summary](../../audits/nullforge/M8Z-D6A-R2B-T002/OPS_AUDIT_SUMMARY.md) | T002 operational PASS audit. | Imported from selected R2B return evidence by R3. |

## M8R owner-runnability artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8R Owner Runbook](milestones/M8R/M8R_OWNER_RUNBOOK.md) | Owner-local dev app run path and expectations. | Active M8R owner dev-trial source; dev commands only; no packaged executable proof. |
| [M8R Owner Trial Checklist](milestones/M8R/M8R_OWNER_TRIAL_CHECKLIST.md) | Owner observation checklist for running the dev app and bridge smoke. | Active M8R owner observation template; owner-validation results not recorded. |
| [M8R Gap Classification](milestones/M8R/M8R_GAP_CLASSIFICATION.md) | Runnability gap classification. | Records `RUNNABLE_WITH_DEV_COMMANDS`, `NO_PACKAGED_EXECUTABLE`, and `M9_NOT_READY`. |
| [M8R Next Milestone Recommendation](milestones/M8R/M8R_NEXT_MILESTONE_RECOMMENDATION.md) | Evidence-based next action. | Recommends `M8R_PASS_READY_FOR_OWNER_DEV_TRIAL`; M8S conditional only if owner run fails or more proof is separately authorized. |
| [M8R Handoff](milestones/M8R/M8R_HANDOFF.md) | M8R closeout handoff. | Active MB-T011 handoff; owner dev trial ready, M9/private alpha paused. |
| [M8R Limitations And Non-Claims](milestones/M8R/M8R_LIMITATIONS_AND_NON_CLAIMS.md) | M8R limitations and claim boundary. | No packaged executable, product validation, private alpha, release, real engine workflow, market-edge, trading-validity, or financial-advice claim. |`r`n`r`n## Imported volumes

| Volume | Repo-local file | Purpose | Truth status |
|---|---|---|---|
| 00 | [North Star, Doctrine, Naming, Claims, MVP Cutline, Anti-Goals](blueprint/volumes/NullForge_Volume_00_North_Star_Doctrine_Naming_Claims_MVP_Cutline_Anti_Goals_v0_4.md) | North Star, naming, claim posture, MVP cutline, anti-goals. | NullForge planning/workflow source; not engine implementation truth. |
| 01 | [Workspace, Repo, Context, Source-of-Truth, Archive, Quarantine System](blueprint/volumes/NullForge_Volume_01_Workspace_Repo_Context_Source_of_Truth_Archive_Quarantine_System_v0_4.md) | Workspace, source-of-truth, archive, and quarantine model. | NullForge planning/workflow source; not engine implementation truth. |
| 02 | [Planner, Implementor, Auditor Loop, QA Gates, Human Gates, Codex Execution System](blueprint/volumes/NullForge_Volume_02_Planner_Implementor_Auditor_Loop_QA_Gates_Human_Gates_Codex_Execution_System_v0_4.md) | Role loop, gates, QA, Codex execution model. | NullForge planning/workflow source; not engine implementation truth. |
| 03 | [Windows Tauri Desktop Architecture, ResearchCore Engine Bridge, Sidecar Contract, Packaging Spike](blueprint/volumes/NullForge_Volume_03_Windows_Tauri_Desktop_Architecture_ResearchCore_Engine_Bridge_Sidecar_Contract_Packaging_Spike_v0_4.md) | Proposed desktop architecture and engine bridge context. | Proposed planning source only until later ADR or implementation audit. |
| 04 | [Dataset Studio, ES Intake, Fixture Policy, DatasetCapabilityMap, Timeframe and Chart Rules](blueprint/volumes/NullForge_Volume_04_Dataset_Studio_ES_Intake_Fixture_Policy_DatasetCapabilityMap_Timeframe_Chart_Rules_v0_4.md) | Dataset studio and fixture policy context. | Proposed planning source only; raw/private data and ES fixtures remain gated. |
| 05 | [Logic Factory, LogicCard Lifecycle, Compiler Contract, Generator/Null/Ablation Boundary, Test-Plan Bridge](blueprint/volumes/NullForge_Volume_05_Logic_Factory_LogicCard_Lifecycle_Compiler_Contract_Generator_Null_Ablation_TestPlan_Bridge_v0_4.md) | Logic Factory and test-plan bridge context. | Planning source; M3 audited proof artifacts are listed separately below. |
| 06 | [Visual Replay, Evidence Cards, Audit Decision UX, Result Interpretation Boundaries](blueprint/volumes/NullForge_Volume_06_Visual_Replay_Evidence_Cards_Audit_Decision_UX_Result_Interpretation_Boundaries_v0_4.md) | Evidence, audit, visual replay, and interpretation boundaries. | Proposed planning source only until later audited work. |
| 07 | [Roadmap, Milestones, Ticket Backlog, Codex Prompt Packs, First Execution Batch](blueprint/volumes/NullForge_Volume_07_Roadmap_Milestones_Ticket_Backlog_Codex_Prompt_Packs_First_Execution_Batch_v0_4.md) | Roadmap, ticket sequence, and prompt pack context. | Planning source for sequence context; downstream tickets still require scoped role-loop execution. |

## M1.5 planning/source refresh artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [FC-T001 Full Corpus Gap Audit](milestones/M1.5/FC_T001_FULL_CORPUS_GAP_AUDIT.md) | Source baseline and gap audit for moving from Volume 00-07 toward the M1.5 target. | M1.5 planning/source-alignment source; not implementation proof. |
| [FC-T002 Volume Crosswalk](milestones/M1.5/M1_5_VOLUME_CROSSWALK.md) | Candidate Volume 00-07 to 15-volume crosswalk. | M1.5 planning source; additive/crosswalked; no silent supersession. |
| [FC-T003 Full Corpus Map](milestones/M1.5/M1_5_FULL_CORPUS_MAP.md) | Candidate 15-volume map and generation/import order. | M1.5 planning source; does not authorize M2. |
| [FC-T003 Prompt Index](milestones/M1.5/M1_5_EXPANDED_VOLUME_PROMPT_INDEX.md) | Drafting prompt index for expanded corpus candidates. | Prompt index only; prompts are not repo truth. |
| [FC-T004 Draft Corpus README](blueprint/m1_5_full_corpus_drafts/README.md) | Entry point for draft expanded full-corpus candidate files. | `DRAFT_M1_5_EXPANSION_CANDIDATE`; `NOT_ACTIVE_SOURCE_UNTIL_AUDIT_AND_HUMAN_GATE`; not final active source. |
| [VLT-T001 Vault Authority Boundary](vault/VAULT_AUTHORITY_BOUNDARY.md) | Vault authority and source-boundary rule. | M1.5 planning source; vault is design memory/navigation only, not repo truth. |
| [VLT-T001 Vault Architecture](vault/VAULT_ARCHITECTURE.md) | Repo-side vault architecture plan. | Planning only; no external vault mutation. |
| [VLT-T002 Vault Scaffold Plan](vault/VAULT_BASELINE_SCAFFOLD_PLAN.md) | Future vault scaffold plan. | Planning only; no external vault creation/mutation. |
| [VLT-T002 Vault Note Templates](vault/VAULT_NOTE_TEMPLATES.md) | Future note templates with authority warnings. | Design memory/navigation templates only; not repo truth. |
| [VLT-T002 Repo To Vault Link Map](vault/REPO_TO_VAULT_LINK_MAP.md) | Candidate repo-to-vault navigation map. | Link map only; not source replacement. |
| [GPH-T001 Graphify Boundary](graphify/GRAPHIFY_BOUNDARY_AND_REFRESH_PLAN.md) | Graphify navigation boundary and future refresh plan. | Planning only; Graphify output is navigation/context only, not source truth. |
| [PF-T003 Repo Import And Source Refresh Plan](milestones/M1.5/M1_5_REPO_IMPORT_AND_SOURCE_REFRESH_PLAN.md) | Navigation/status refresh plan for M1.5 outputs through GPH-T001. | M1.5 planning source; draft volumes not final active source; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| [MB-T003 M1.5 Handoff](milestones/M1.5/M1_5_HANDOFF.md) | M1.5 closeout handoff and human-gate record. | Audit PASS; human accepted planning/context/source-alignment closeout; M2 package generation ready; implementation paused. |
| [MB-T003 M1.5 Acceptance](milestones/M1.5/M1_5_ACCEPTANCE.md) | M1.5 audit and human acceptance summary. | Human accepted planning/context/source-alignment closeout; M2 implementation not authorized. |
| [MB-T003 M1.5 Limitations And Non-Claims](milestones/M1.5/M1_5_LIMITATIONS_AND_NON_CLAIMS.md) | M1.5 limitations and non-claims. | Active limitation record; later M2 human accepted and M3 human accepted; no product/release/data/trading/legal claims. |
| [MB-T003 Human Gate Decision](../../reports/nullforge/MB-T003/HUMAN_GATE_DECISION.md) | Human decision accepting M1.5 audit PASS and closeout boundaries. | Human gate record; M2 package generation authorized; implementation not authorized. |
| [MB-T003 Human Gate Closeout Report](../../reports/nullforge/MB-T003/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human gate closeout report. | Records accepted planning/context/source-alignment closeout and M2 implementation hold. |
| [MB-T003 Human Gate Test Results](../../reports/nullforge/MB-T003/HUMAN_GATE_TEST_RESULTS.md) | Docs/evidence checks for human gate record. | Docs-only check record; no implementation commands. |


## M2 Dataset Studio proof artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M2 Dataset Studio Manifest Contract](milestones/M2/M2_DATASET_STUDIO_MANIFEST_CONTRACT.md) | Dataset Studio manifest/object contract. | M2 audit PASS source; contract proof only, not runtime import. |
| [M2 Raw Data Exclusion And Synthetic Fixture Policy](milestones/M2/M2_RAW_DATA_EXCLUSION_AND_SYNTHETIC_FIXTURE_POLICY.md) | Raw/full ES.zip exclusion and synthetic-first fixture policy. | M2 audit PASS source; ES.zip and private data remain excluded. |
| [M2 Synthetic Fixture Record](milestones/M2/M2_SYNTHETIC_FIXTURE_RECORD.md) | DS-T003 synthetic fixture record. | M2 audit PASS source; synthetic-only tiny fixture, not real market data. |
| [M2 DatasetCapabilityMap Contract](milestones/M2/M2_DATASET_CAPABILITY_MAP_CONTRACT.md) | DatasetCapabilityMap contract. | M2 audit PASS source; not root schema/runtime behavior. |
| [M2 DatasetCapabilityMap Schema](milestones/M2/M2_DATASET_CAPABILITY_MAP_SCHEMA.json) | Docs-local JSON schema for DCM proof artifacts. | M2 audit PASS source; docs-local only, no schema migration. |
| [M2 Synthetic Fixture DatasetCapabilityMap](milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json) | DCM-T002 deterministic dry-run output. | M2 audit PASS source; synthetic fixture only, no trading-validity proof. |
| [M2 DatasetCapabilityMap Dry Run](milestones/M2/M2_DATASET_CAPABILITY_MAP_DRY_RUN.md) | DCM-T002 dry-run explanation and non-claims. | M2 audit PASS source; no runtime import or engine pipeline. |
| [M2 Read-only Dataset Studio Viewer](milestones/M2/M2_READ_ONLY_DATASET_STUDIO_VIEWER.md) | WB-T002 static desktop DCM viewer source note. | M2 audit PASS source; static read-only display only. |
| [M2 Handoff](milestones/M2/M2_HANDOFF.md) | MB-T004 M2 closeout handoff. | Audit PASS; human accepted; later M3 human accepted; M4 package generation only authorized and implementation paused. |
| [M2 Acceptance](milestones/M2/M2_ACCEPTANCE.md) | M2 audit acceptance summary. | Audit PASS; human accepted. |
| [M2 Evidence Matrix](milestones/M2/M2_EVIDENCE_MATRIX.md) | M2 proof and non-proof matrix. | Audit PASS source; narrow synthetic fixture/DCM proof only. |
| [M2 Limitations And Non-Claims](milestones/M2/M2_LIMITATIONS_AND_NON_CLAIMS.md) | M2 limitation and downstream gate record. | Active limitation record; no real data/product/release/trading/legal/data-license/M3 implementation claim. |
| [DS-T001 Audit](../../audits/nullforge/DS-T001/AUDIT_REPORT.md) | DS-T001 audit. | PASS. |
| [DS-T002 Audit](../../audits/nullforge/DS-T002/AUDIT_REPORT.md) | DS-T002 audit. | PASS. |
| [DS-T003 Audit](../../audits/nullforge/DS-T003/AUDIT_REPORT.md) | DS-T003 audit. | PASS. |
| [DCM-T001 Audit](../../audits/nullforge/DCM-T001/AUDIT_REPORT.md) | DCM-T001 audit. | PASS. |
| [DCM-T002 Audit](../../audits/nullforge/DCM-T002/AUDIT_REPORT.md) | DCM-T002 audit. | PASS. |
| [WB-T002 Audit](../../audits/nullforge/WB-T002/AUDIT_REPORT.md) | WB-T002 audit. | PASS. |
| [MB-T004 Audit](../../audits/nullforge/MB-T004/AUDIT_REPORT.md) | MB-T004 audit. | PASS; human accepted. |
| [MB-T004 Human Gate Decision](../../reports/nullforge/MB-T004/HUMAN_GATE_DECISION.md) | Human decision accepting M2 audit PASS and authorizing M3 package generation only. | Historical human gate record later followed by explicit M3 execution authorization, MB-T005 audit PASS, and M3 human acceptance; M4 package generation only authorized and implementation paused. |
| [MB-T004 Human Gate Closeout Report](../../reports/nullforge/MB-T004/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human gate closeout report. | Records M2 narrow closeout and M3 package-generation-only authorization. |
| [MB-T004 Human Gate Test Results](../../reports/nullforge/MB-T004/HUMAN_GATE_TEST_RESULTS.md) | Human gate docs/scope check results. | Docs-only check record; no implementation commands. |
## M3 Logic Factory compiler proof artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M3 LogicCard Contract](logic/LOGICCARD_CONTRACT.md) | LogicCard lifecycle, required fields, status labels, and non-claims. | M3 audit PASS source; docs-only contract, not runnable strategy behavior. |
| [M3 Compiler Validation Contract](logic/COMPILER_VALIDATION_CONTRACT.md) | Compiler validation checks, PASS/HOLD/REJECT semantics, no-leakage timing, DCM dependency, and failure codes. | M3 audit PASS source; docs-only contract, not runtime compiler. |
| [M3 Null And Ablation Policy](logic/NULL_ABLATION_POLICY.md) | Required null/ablation controls policy. | M3 audit PASS source; controls are declared, not run. |
| [M3 LogicCard Fixture Pack](milestones/M3/M3_LOGICCARD_FIXTURE_PACK.md) | Handwritten valid/HOLD/REJECT LogicCard fixture summary. | M3 audit PASS source; synthetic, handwritten, non-evidence fixtures. |
| [M3 Compiled Spec And TestPlan Dry Run](milestones/M3/M3_COMPILED_SPEC_AND_TESTPLAN_DRY_RUN.md) | Dry-run CompiledLogicSpec and TestPlan bridge fixture summary. | M3 audit PASS source; not engine execution or bridge expansion. |
| [M3 Null And Ablation Controls](milestones/M3/M3_NULL_ABLATION_CONTROLS.md) | Declared required controls linked to the M3 valid candidate/TestPlan fixture. | M3 audit PASS source; controls not run and not evidence. |
| [M3 Read-only Logic Factory Viewer](milestones/M3/M3_READ_ONLY_LOGIC_FACTORY_VIEWER.md) | Static desktop Logic Factory proof viewer source note. | M3 audit PASS source; no file reads, compiler execution, TestPlan execution, bridge expansion, Tauri permission expansion, sidecar, or dependency change. |
| [M3 Handoff](milestones/M3/M3_HANDOFF.md) | MB-T005 M3 closeout handoff. | Human accepted; later followed by explicit M4 execution authorization and MB-T006 audit PASS pending human gate. |
| [M3 Acceptance](milestones/M3/M3_ACCEPTANCE.md) | M3 audit and human acceptance summary. | Human accepted; later followed by explicit M4 execution authorization and MB-T006 audit PASS pending human gate. |
| [M3 Evidence Matrix](milestones/M3/M3_EVIDENCE_MATRIX.md) | M3 proof and non-proof matrix. | Audit PASS source; narrow Logic Factory compiler proof only. |
| [M3 Limitations And Non-Claims](milestones/M3/M3_LIMITATIONS_AND_NON_CLAIMS.md) | M3 limitation and downstream gate record. | Active limitation record; generated logic is not evidence, compile pass is not market edge, fixture proof is not real dataset proof, and read-only viewer proof is not Visual Replay. Historical M4 pause was later superseded by explicit M4 execution authorization and MB-T006 audit PASS pending human gate. |
| [M3 Valid LogicCard Fixture](../../fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json) | Handwritten synthetic valid LogicCard fixture. | Expected COMPILE_PASS; not evidence. |
| [M3 HOLD LogicCard Fixture](../../fixtures/nullforge/m3/logiccards/hold_ambiguous_intrabar_logiccard.json) | Handwritten synthetic ambiguous intrabar LogicCard fixture. | Expected COMPILE_HOLD; not evidence. |
| [M3 REJECT LogicCard Fixture](../../fixtures/nullforge/m3/logiccards/reject_future_leakage_logiccard.json) | Handwritten synthetic future-leakage LogicCard fixture. | Expected COMPILE_REJECT; not evidence. |
| [M3 CompiledLogicSpec Fixture](../../fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json) | Dry-run CompiledLogicSpec fixture for valid LogicCard. | Dry-run only; not runtime compiler output or evidence. |
| [M3 TestPlan Fixture](../../fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json) | Dry-run TestPlan bridge fixture. | Not executable in M3; no engine run or bridge expansion. |
| [M3 Required Controls Fixture](../../fixtures/nullforge/m3/controls/required_controls_valid_breakout.json) | Declared null/ablation required controls. | Declared not run; not evidence. |
| [LF-T001 Audit](../../audits/nullforge/LF-T001/AUDIT_REPORT.md) | LF-T001 audit. | PASS. |
| [LF-T002 Audit](../../audits/nullforge/LF-T002/AUDIT_REPORT.md) | LF-T002 audit. | PASS. |
| [LF-T003 Audit](../../audits/nullforge/LF-T003/AUDIT_REPORT.md) | LF-T003 audit. | PASS. |
| [LF-T004 Audit](../../audits/nullforge/LF-T004/AUDIT_REPORT.md) | LF-T004 audit. | PASS. |
| [LF-T005 Audit](../../audits/nullforge/LF-T005/AUDIT_REPORT.md) | LF-T005 audit. | PASS. |
| [WB-T003 Audit](../../audits/nullforge/WB-T003/AUDIT_REPORT.md) | WB-T003 audit. | PASS. |
| [MB-T005 Audit](../../audits/nullforge/MB-T005/AUDIT_REPORT.md) | MB-T005 audit. | PASS; human accepted in MB-T005 human gate decision. |
| [MB-T005 Human Gate Decision](../../reports/nullforge/MB-T005/HUMAN_GATE_DECISION.md) | Human decision accepting M3 audit PASS and authorizing M4 package generation only. | Historical human gate record; later followed by explicit M4 execution authorization and MB-T006 audit PASS pending human gate. |
| [MB-T005 Human Gate Closeout Report](../../reports/nullforge/MB-T005/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human gate closeout report. | Records M3 narrow closeout and historical M4 package-generation-only authorization, later superseded by explicit M4 execution authorization. |
| [MB-T005 Human Gate Test Results](../../reports/nullforge/MB-T005/HUMAN_GATE_TEST_RESULTS.md) | Human gate docs/scope check results. | Docs-only check record; no M4 implementation commands. |

## Current ticket artifacts

| Source | Purpose | Status |
|---|---|---|
| [ADR-T001 Context Bundle](../../plans/nullforge/ADR-T001/CONTEXT_BUNDLE.md) | Curated active context for ADR-T001. | Repo-local plan artifact. |
| [ADR-T001 Context Bundle Manifest](../../plans/nullforge/ADR-T001/CONTEXT_BUNDLE_MANIFEST.md) | Context source list and exclusions. | Repo-local plan artifact. |
| [ADR-T001 Plan](../../plans/nullforge/ADR-T001/PLAN.md) | Bounded implementation plan. | Repo-local plan artifact. |
| [ADR-T001 Acceptance](../../plans/nullforge/ADR-T001/ACCEPTANCE.md) | Acceptance criteria and checks. | Repo-local plan artifact. |
| [ADR-T001 Implementor Prompt](../../plans/nullforge/ADR-T001/IMPLEMENTOR_PROMPT.md) | Implementor instructions. | Repo-local plan artifact. |
| [ADR-T001 Implementation Report](../../reports/nullforge/ADR-T001/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by ADR-T001 implementor. |
| [ADR-T001 Changed Files](../../reports/nullforge/ADR-T001/CHANGED_FILES.md) | Changed-file inventory. | Created by ADR-T001 implementor. |
| [ADR-T001 Test Results](../../reports/nullforge/ADR-T001/TEST_RESULTS.md) | Required check results. | Created by ADR-T001 implementor. |
| [ADR-T001 Auditor Prompt](../../reports/nullforge/ADR-T001/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by ADR-T001 implementor. |
| [ADR-T001 Audit Report](../../audits/nullforge/ADR-T001/AUDIT_REPORT.md) | Independent audit report and disposition. | ADR-T001 audit decision `PASS`. |
| [ADR-T001 Findings](../../audits/nullforge/ADR-T001/FINDINGS.md) | Independent audit findings summary. | No findings. |
| [ADR-T001 Repair Prompt](../../audits/nullforge/ADR-T001/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for ADR-T001 audit `PASS`. |
| [ADR-T002 Context Bundle](../../plans/nullforge/ADR-T002/CONTEXT_BUNDLE.md) | Curated active context for ADR-T002. | Repo-local plan artifact. |
| [ADR-T002 Context Bundle Manifest](../../plans/nullforge/ADR-T002/CONTEXT_BUNDLE_MANIFEST.md) | Context source list and exclusions. | Repo-local plan artifact. |
| [ADR-T002 Plan](../../plans/nullforge/ADR-T002/PLAN.md) | Bounded implementation plan. | Repo-local plan artifact. |
| [ADR-T002 Acceptance](../../plans/nullforge/ADR-T002/ACCEPTANCE.md) | Acceptance criteria and checks. | Repo-local plan artifact. |
| [ADR-T002 Implementor Prompt](../../plans/nullforge/ADR-T002/IMPLEMENTOR_PROMPT.md) | Implementor instructions. | Repo-local plan artifact. |
| [ADR-T002 Implementation Report](../../reports/nullforge/ADR-T002/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by ADR-T002 implementor. |
| [ADR-T002 Changed Files](../../reports/nullforge/ADR-T002/CHANGED_FILES.md) | Changed-file inventory. | Created by ADR-T002 implementor. |
| [ADR-T002 Test Results](../../reports/nullforge/ADR-T002/TEST_RESULTS.md) | Required check results. | Created by ADR-T002 implementor. |
| [ADR-T002 Auditor Prompt](../../reports/nullforge/ADR-T002/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by ADR-T002 implementor. |
| [ADR-T002 Audit Report](../../audits/nullforge/ADR-T002/AUDIT_REPORT.md) | Independent audit report and disposition. | ADR-T002 audit decision `PASS`. |
| [ADR-T002 Findings](../../audits/nullforge/ADR-T002/FINDINGS.md) | Independent audit findings summary. | No findings. |
| [ADR-T002 Repair Prompt](../../audits/nullforge/ADR-T002/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for ADR-T002 audit `PASS`. |
| [CX-T001 Context Bundle](../../plans/nullforge/CX-T001/CONTEXT_BUNDLE.md) | Curated active context for CX-T001. | Repo-local plan artifact. |
| [CX-T001 Context Bundle Manifest](../../plans/nullforge/CX-T001/CONTEXT_BUNDLE_MANIFEST.md) | Context source list and exclusions. | Repo-local plan artifact. |
| [CX-T001 Plan](../../plans/nullforge/CX-T001/PLAN.md) | Bounded implementation plan. | Repo-local plan artifact. |
| [CX-T001 Acceptance](../../plans/nullforge/CX-T001/ACCEPTANCE.md) | Acceptance criteria and checks. | Repo-local plan artifact. |
| [CX-T001 Implementor Prompt](../../plans/nullforge/CX-T001/IMPLEMENTOR_PROMPT.md) | Implementor instructions. | Repo-local plan artifact. |
| [CX-T001 Implementation Report](../../reports/nullforge/CX-T001/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by CX-T001 implementor. |
| [CX-T001 Changed Files](../../reports/nullforge/CX-T001/CHANGED_FILES.md) | Changed-file inventory. | Created by CX-T001 implementor. |
| [CX-T001 Test Results](../../reports/nullforge/CX-T001/TEST_RESULTS.md) | Required check results. | Created by CX-T001 implementor. |
| [CX-T001 Auditor Prompt](../../reports/nullforge/CX-T001/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by CX-T001 implementor. |
| [CX-T001 Audit Report](../../audits/nullforge/CX-T001/AUDIT_REPORT.md) | Independent audit report and disposition. | CX-T001 audit decision `PASS`. |
| [CX-T001 Findings](../../audits/nullforge/CX-T001/FINDINGS.md) | Independent audit findings summary. | No findings. |
| [CX-T001 Repair Prompt](../../audits/nullforge/CX-T001/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for CX-T001 audit `PASS`. |
| [MB-T001 Context Bundle](../../plans/nullforge/MB-T001/CONTEXT_BUNDLE.md) | Curated active context for MB-T001. | Repo-local plan artifact. |
| [MB-T001 Context Bundle Manifest](../../plans/nullforge/MB-T001/CONTEXT_BUNDLE_MANIFEST.md) | Context source list and exclusions. | Repo-local plan artifact. |
| [MB-T001 Plan](../../plans/nullforge/MB-T001/PLAN.md) | Bounded implementation plan. | Repo-local plan artifact. |
| [MB-T001 Acceptance](../../plans/nullforge/MB-T001/ACCEPTANCE.md) | Acceptance criteria and checks. | Repo-local plan artifact. |
| [MB-T001 Implementor Prompt](../../plans/nullforge/MB-T001/IMPLEMENTOR_PROMPT.md) | Implementor instructions. | Repo-local plan artifact. |
| [MB-T001 Implementation Report](../../reports/nullforge/MB-T001/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by MB-T001 implementor. |
| [MB-T001 Changed Files](../../reports/nullforge/MB-T001/CHANGED_FILES.md) | Changed-file inventory. | Created by MB-T001 implementor. |
| [MB-T001 Test Results](../../reports/nullforge/MB-T001/TEST_RESULTS.md) | Required check results. | Created by MB-T001 implementor. |
| [MB-T001 Auditor Prompt](../../reports/nullforge/MB-T001/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by MB-T001 implementor. |
| [MB-T001 Audit Report](../../audits/nullforge/MB-T001/AUDIT_REPORT.md) | Independent audit report and disposition. | MB-T001 audit decision `PASS`. |
| [MB-T001 Findings](../../audits/nullforge/MB-T001/FINDINGS.md) | Independent audit findings summary. | No findings. |
| [MB-T001 Repair Prompt](../../audits/nullforge/MB-T001/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for MB-T001 audit `PASS`. |
| [QA-T001 Context Bundle](../../plans/nullforge/QA-T001/CONTEXT_BUNDLE.md) | Curated active context for QA-T001. | Repo-local context artifact. |
| [QA-T001 Context Bundle Manifest](../../plans/nullforge/QA-T001/CONTEXT_BUNDLE_MANIFEST.md) | Context source list and exclusions. | Repo-local context artifact. |
| [QA-T001 Plan](../../plans/nullforge/QA-T001/PLAN.md) | Bounded implementation plan. | Repo-local plan artifact. |
| [QA-T001 Acceptance](../../plans/nullforge/QA-T001/ACCEPTANCE.md) | Acceptance criteria and checks. | Repo-local plan artifact. |
| [QA-T001 Implementor Prompt](../../plans/nullforge/QA-T001/IMPLEMENTOR_PROMPT.md) | Implementor instructions. | Repo-local plan artifact. |
| [QA-T001 Implementation Report](../../reports/nullforge/QA-T001/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by QA-T001 implementor. |
| [QA-T001 Changed Files](../../reports/nullforge/QA-T001/CHANGED_FILES.md) | Changed-file inventory. | Created by QA-T001 implementor. |
| [QA-T001 Test Results](../../reports/nullforge/QA-T001/TEST_RESULTS.md) | Required check and discovery command results. | Created by QA-T001 implementor. |
| [QA-T001 Auditor Prompt](../../reports/nullforge/QA-T001/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by QA-T001 implementor. |
| [QA-T001 Audit Report](../../audits/nullforge/QA-T001/AUDIT_REPORT.md) | Independent audit report and disposition. | QA-T001 audit decision `PASS`. |
| [QA-T001 Findings](../../audits/nullforge/QA-T001/FINDINGS.md) | Independent audit findings summary. | No blocking findings; non-blocking local environment blocker recorded. |
| [QA-T001 Repair Prompt](../../audits/nullforge/QA-T001/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for QA-T001 audit `PASS`. |
| [HY-T001 Context Bundle](../../plans/nullforge/HY-T001/CONTEXT_BUNDLE.md) | Curated context for local-path hygiene cleanup. | Repo-local context artifact. |
| [HY-T001 Context Bundle Manifest](../../plans/nullforge/HY-T001/CONTEXT_BUNDLE_MANIFEST.md) | HY-T001 source list, discovery commands, and candidate files. | Repo-local context artifact. |
| [HY-T001 Plan](../../plans/nullforge/HY-T001/PLAN.md) | Bounded implementation plan for local-path hygiene cleanup. | Repo-local plan artifact. |
| [HY-T001 Acceptance](../../plans/nullforge/HY-T001/ACCEPTANCE.md) | HY-T001 acceptance criteria and required checks. | Repo-local plan artifact. |
| [HY-T001 Implementor Prompt](../../plans/nullforge/HY-T001/IMPLEMENTOR_PROMPT.md) | HY-T001 implementor instructions. | Repo-local plan artifact. |
| [HY-T001 Implementation Report](../../reports/nullforge/HY-T001/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by HY-T001 implementor. |
| [HY-T001 Changed Files](../../reports/nullforge/HY-T001/CHANGED_FILES.md) | Changed-file inventory. | Created by HY-T001 implementor. |
| [HY-T001 Test Results](../../reports/nullforge/HY-T001/TEST_RESULTS.md) | Required check results. | Created by HY-T001 implementor. |
| [HY-T001 Auditor Prompt](../../reports/nullforge/HY-T001/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by HY-T001 implementor. |
| [HY-T001 Audit Report](../../audits/nullforge/HY-T001/AUDIT_REPORT.md) | Independent audit report and disposition. | HY-T001 audit decision `PASS`. |
| [HY-T001 Findings](../../audits/nullforge/HY-T001/FINDINGS.md) | Independent audit findings summary. | No blocking findings; no repair required. |
| [HY-T001 Repair Prompt](../../audits/nullforge/HY-T001/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for HY-T001 audit `PASS`. |
| [QA-T002 Context Bundle](../../plans/nullforge/QA-T002/CONTEXT_BUNDLE.md) | Curated context for local Python environment and CLI/runtime blocker triage. | Repo-local context artifact. |
| [QA-T002 Context Bundle Manifest](../../plans/nullforge/QA-T002/CONTEXT_BUNDLE_MANIFEST.md) | QA-T002 context source list and exclusions. | Repo-local context artifact. |
| [QA-T002 Plan](../../plans/nullforge/QA-T002/PLAN.md) | Bounded implementation plan for environment and CLI/runtime blocker triage. | Repo-local plan artifact. |
| [QA-T002 Acceptance](../../plans/nullforge/QA-T002/ACCEPTANCE.md) | QA-T002 acceptance criteria and required checks. | Repo-local plan artifact. |
| [QA-T002 Implementor Prompt](../../plans/nullforge/QA-T002/IMPLEMENTOR_PROMPT.md) | QA-T002 implementor instructions. | Repo-local plan artifact. |
| [QA-T002 Implementation Report](../../reports/nullforge/QA-T002/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by QA-T002 implementor. |
| [QA-T002 Changed Files](../../reports/nullforge/QA-T002/CHANGED_FILES.md) | Changed-file inventory. | Created by QA-T002 implementor. |
| [QA-T002 Test Results](../../reports/nullforge/QA-T002/TEST_RESULTS.md) | Required check and diagnostic command results. | Created by QA-T002 implementor. |
| [QA-T002 Auditor Prompt](../../reports/nullforge/QA-T002/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by QA-T002 implementor. |
| [QA-T002 Audit Report](../../audits/nullforge/QA-T002/AUDIT_REPORT.md) | Independent audit report and disposition. | QA-T002 audit decision `PASS`. |
| [QA-T002 Findings](../../audits/nullforge/QA-T002/FINDINGS.md) | Independent audit findings summary. | No blocking findings; local environment blocker remains gated by design. |
| [QA-T002 Repair Prompt](../../audits/nullforge/QA-T002/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for QA-T002 audit `PASS`. |
| [QA-T003 Context Bundle](../../plans/nullforge/QA-T003/CONTEXT_BUNDLE.md) | Curated context for local Python environment repair decisioning. | Repo-local context artifact. |
| [QA-T003 Context Bundle Manifest](../../plans/nullforge/QA-T003/CONTEXT_BUNDLE_MANIFEST.md) | QA-T003 context source list and exclusions. | Repo-local context artifact. |
| [QA-T003 Plan](../../plans/nullforge/QA-T003/PLAN.md) | Bounded implementation plan for repair decisioning. | Repo-local plan artifact. |
| [QA-T003 Acceptance](../../plans/nullforge/QA-T003/ACCEPTANCE.md) | QA-T003 acceptance criteria and required checks. | Repo-local plan artifact. |
| [QA-T003 Implementor Prompt](../../plans/nullforge/QA-T003/IMPLEMENTOR_PROMPT.md) | QA-T003 implementor instructions. | Repo-local plan artifact. |
| [QA-T003 Implementation Report](../../reports/nullforge/QA-T003/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by QA-T003 implementor. |
| [QA-T003 Changed Files](../../reports/nullforge/QA-T003/CHANGED_FILES.md) | Changed-file inventory. | Created by QA-T003 implementor. |
| [QA-T003 Test Results](../../reports/nullforge/QA-T003/TEST_RESULTS.md) | Required check results. | Created by QA-T003 implementor. |
| [QA-T003 Auditor Prompt](../../reports/nullforge/QA-T003/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by QA-T003 implementor. |
| [QA-T003 Audit Report](../../audits/nullforge/QA-T003/AUDIT_REPORT.md) | Independent audit report and disposition. | QA-T003 audit decision `PASS`. |
| [QA-T003 Findings](../../audits/nullforge/QA-T003/FINDINGS.md) | Independent audit findings summary. | No blocking findings; local environment repair remains human-gated by design. |
| [QA-T003 Repair Prompt](../../audits/nullforge/QA-T003/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for QA-T003 audit `PASS`. |
| [QA-T004 Context Bundle](../../plans/nullforge/QA-T004/CONTEXT_BUNDLE.md) | Curated context for local Python environment repair path preparation. | Repo-local context artifact. |
| [QA-T004 Context Bundle Manifest](../../plans/nullforge/QA-T004/CONTEXT_BUNDLE_MANIFEST.md) | QA-T004 context source list and exclusions. | Repo-local context artifact. |
| [QA-T004 Plan](../../plans/nullforge/QA-T004/PLAN.md) | Bounded implementation plan for repair path preparation. | Repo-local plan artifact. |
| [QA-T004 Acceptance](../../plans/nullforge/QA-T004/ACCEPTANCE.md) | QA-T004 acceptance criteria and required checks. | Repo-local plan artifact. |
| [QA-T004 Implementor Prompt](../../plans/nullforge/QA-T004/IMPLEMENTOR_PROMPT.md) | QA-T004 implementor instructions. | Repo-local plan artifact. |
| [QA-T004 Implementation Report](../../reports/nullforge/QA-T004/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by QA-T004 implementor. |
| [QA-T004 Changed Files](../../reports/nullforge/QA-T004/CHANGED_FILES.md) | Changed-file inventory. | Created by QA-T004 implementor. |
| [QA-T004 Test Results](../../reports/nullforge/QA-T004/TEST_RESULTS.md) | Required check results. | Created by QA-T004 implementor. |
| [QA-T004 Auditor Prompt](../../reports/nullforge/QA-T004/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by QA-T004 implementor. |
| [QA-T004 Audit Report](../../audits/nullforge/QA-T004/AUDIT_REPORT.md) | Independent audit report and disposition. | QA-T004 audit decision `PASS`. |
| [QA-T004 Findings](../../audits/nullforge/QA-T004/FINDINGS.md) | Independent audit findings summary. | No blocking findings; local environment repair remains human-gated by design. |
| [QA-T004 Repair Prompt](../../audits/nullforge/QA-T004/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for QA-T004 audit `PASS`. |
| [QA-T005 Context Bundle](../../plans/nullforge/QA-T005/CONTEXT_BUNDLE.md) | Curated context for human-approved local Python environment repair/readiness execution. | Repo-local context artifact. |
| [QA-T005 Context Bundle Manifest](../../plans/nullforge/QA-T005/CONTEXT_BUNDLE_MANIFEST.md) | QA-T005 context source list and exclusions. | Repo-local context artifact. |
| [QA-T005 Plan](../../plans/nullforge/QA-T005/PLAN.md) | Bounded implementation plan for environment repair/readiness execution. | Repo-local plan artifact. |
| [QA-T005 Acceptance](../../plans/nullforge/QA-T005/ACCEPTANCE.md) | QA-T005 acceptance criteria and required checks. | Repo-local plan artifact. |
| [QA-T005 Implementor Prompt](../../plans/nullforge/QA-T005/IMPLEMENTOR_PROMPT.md) | QA-T005 implementor instructions. | Repo-local plan artifact. |
| [QA-T005 Implementation Report](../../reports/nullforge/QA-T005/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by QA-T005 implementor. |
| [QA-T005 Changed Files](../../reports/nullforge/QA-T005/CHANGED_FILES.md) | Changed-file inventory. | Created by QA-T005 implementor. |
| [QA-T005 Test Results](../../reports/nullforge/QA-T005/TEST_RESULTS.md) | Required check and approved command results. | Created by QA-T005 implementor. |
| [QA-T005 Auditor Prompt](../../reports/nullforge/QA-T005/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by QA-T005 implementor. |
| [QA-T005 Audit Report](../../audits/nullforge/QA-T005/AUDIT_REPORT.md) | Independent audit report and disposition. | QA-T005 audit decision `PASS`. |
| [QA-T005 Findings](../../audits/nullforge/QA-T005/FINDINGS.md) | Independent audit findings summary. | No blocking findings; QA-T005 readiness proof remains scoped to `.venv-qa-t005`. |
| [QA-T005 Repair Prompt](../../audits/nullforge/QA-T005/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for QA-T005 audit `PASS`. |
| [DA-T001 Context Bundle](../../plans/nullforge/DA-T001/CONTEXT_BUNDLE.md) | Curated context for desktop bridge contract finalization. | Repo-local context artifact. |
| [DA-T001 Context Bundle Manifest](../../plans/nullforge/DA-T001/CONTEXT_BUNDLE_MANIFEST.md) | DA-T001 context source list and exclusions. | Repo-local context artifact. |
| [DA-T001 Plan](../../plans/nullforge/DA-T001/PLAN.md) | Bounded implementation plan for desktop bridge contract finalization. | Repo-local plan artifact. |
| [DA-T001 Acceptance](../../plans/nullforge/DA-T001/ACCEPTANCE.md) | DA-T001 acceptance criteria and required checks. | Repo-local plan artifact. |
| [DA-T001 Implementor Prompt](../../plans/nullforge/DA-T001/IMPLEMENTOR_PROMPT.md) | DA-T001 implementor instructions. | Repo-local plan artifact. |
| [DA-T001 Implementation Report](../../reports/nullforge/DA-T001/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by DA-T001 implementor. |
| [DA-T001 Changed Files](../../reports/nullforge/DA-T001/CHANGED_FILES.md) | Changed-file inventory. | Created by DA-T001 implementor. |
| [DA-T001 Test Results](../../reports/nullforge/DA-T001/TEST_RESULTS.md) | Required check results. | Created by DA-T001 implementor. |
| [DA-T001 Auditor Prompt](../../reports/nullforge/DA-T001/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by DA-T001 implementor. |
| [DA-T001 Audit Report](../../audits/nullforge/DA-T001/AUDIT_REPORT.md) | Independent audit report and disposition. | DA-T001 audit decision `PASS`. |
| [DA-T001 Findings](../../audits/nullforge/DA-T001/FINDINGS.md) | Independent audit findings summary. | No blocking findings; DA-T001 remains docs-only bridge contract source work. |
| [DA-T001 Repair Prompt](../../audits/nullforge/DA-T001/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for DA-T001 audit `PASS`. |
| [DA-T002 Context Bundle](../../plans/nullforge/DA-T002/CONTEXT_BUNDLE.md) | Curated context for Tauri scaffold plan finalization. | Repo-local context artifact. |
| [DA-T002 Context Bundle Manifest](../../plans/nullforge/DA-T002/CONTEXT_BUNDLE_MANIFEST.md) | DA-T002 context source list and exclusions. | Repo-local context artifact. |
| [DA-T002 Plan](../../plans/nullforge/DA-T002/PLAN.md) | Bounded implementation plan for Tauri scaffold plan finalization. | Repo-local plan artifact. |
| [DA-T002 Acceptance](../../plans/nullforge/DA-T002/ACCEPTANCE.md) | DA-T002 acceptance criteria and required checks. | Repo-local plan artifact. |
| [DA-T002 Implementor Prompt](../../plans/nullforge/DA-T002/IMPLEMENTOR_PROMPT.md) | DA-T002 implementor instructions. | Repo-local plan artifact. |
| [DA-T002 Implementation Report](../../reports/nullforge/DA-T002/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by DA-T002 implementor. |
| [DA-T002 Changed Files](../../reports/nullforge/DA-T002/CHANGED_FILES.md) | Changed-file inventory. | Created by DA-T002 implementor. |
| [DA-T002 Test Results](../../reports/nullforge/DA-T002/TEST_RESULTS.md) | Required check results. | Created by DA-T002 implementor. |
| [DA-T002 Auditor Prompt](../../reports/nullforge/DA-T002/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by DA-T002 implementor. |
| [DA-T002 Audit Report](../../audits/nullforge/DA-T002/AUDIT_REPORT.md) | Independent audit report and disposition. | DA-T002 audit decision `PASS`. |
| [DA-T002 Findings](../../audits/nullforge/DA-T002/FINDINGS.md) | Independent audit findings summary. | No blocking findings; DA-T002 remains docs-only scaffold plan source work. |
| [DA-T002 Repair Prompt](../../audits/nullforge/DA-T002/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for DA-T002 audit `PASS`. |
| [DA-T003 Context Bundle](../../plans/nullforge/DA-T003/CONTEXT_BUNDLE.md) | Curated context for minimal Tauri shell scaffold implementation. | Repo-local context artifact; DA-T003 audit `HOLD` due missing Rust/Cargo before scaffold creation. |
| [DA-T003 Context Bundle Manifest](../../plans/nullforge/DA-T003/CONTEXT_BUNDLE_MANIFEST.md) | DA-T003 context source list and exclusions. | Repo-local context artifact; DA-T003 audit `HOLD` due missing Rust/Cargo before scaffold creation. |
| [DA-T003 Plan](../../plans/nullforge/DA-T003/PLAN.md) | Bounded implementation plan for minimal launch-only Tauri shell scaffold. | Repo-local plan artifact; DA-T003 audit `HOLD` due missing Rust/Cargo before scaffold creation. |
| [DA-T003 Acceptance](../../plans/nullforge/DA-T003/ACCEPTANCE.md) | DA-T003 acceptance criteria and required checks. | Repo-local plan artifact; DA-T003 audit `HOLD` due missing Rust/Cargo before scaffold creation. |
| [DA-T003 Implementor Prompt](../../plans/nullforge/DA-T003/IMPLEMENTOR_PROMPT.md) | DA-T003 implementor instructions. | Repo-local plan artifact; DA-T003 audit `HOLD` due missing Rust/Cargo before scaffold creation. |
| [DA-T003 Implementation Report](../../reports/nullforge/DA-T003/IMPLEMENTATION_REPORT.md) | Blocked implementor report. | DA-T003 stopped before scaffold creation; no `apps/`, app package, lockfile, Tauri, Rust, React, TypeScript, JavaScript, CSS, or HTML files were created. |
| [DA-T003 Changed Files](../../reports/nullforge/DA-T003/CHANGED_FILES.md) | Changed-file inventory for blocked attempt. | Records DA-T003 report-only implementation attempt and no scaffold files. |
| [DA-T003 Test Results](../../reports/nullforge/DA-T003/TEST_RESULTS.md) | Required probe and skipped-check results. | Records `node`/`pnpm` available, `rustc`/`cargo` unavailable, and DA-T003 stopped before scaffold creation. |
| [DA-T003 Auditor Prompt](../../reports/nullforge/DA-T003/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by DA-T003 blocked implementor attempt. |
| [DA-T003 Audit Report](../../audits/nullforge/DA-T003/AUDIT_REPORT.md) | Independent audit report and disposition. | DA-T003 audit decision `HOLD`; toolchain blocker confirmed. |
| [DA-T003 Findings](../../audits/nullforge/DA-T003/FINDINGS.md) | Independent audit findings summary. | Blocking finding: `rustc` and `cargo` unavailable on PATH. |
| [DA-T003 Repair Prompt](../../audits/nullforge/DA-T003/REPAIR_PROMPT.md) | Bounded resume prompt after human-approved toolchain availability or plan change. | Repair prompt only; no environment repair or implementation performed. |
| [DA-T003R Context Bundle](../../plans/nullforge/DA-T003R/CONTEXT_BUNDLE.md) | Curated context for Rust/Cargo toolchain availability decisioning. | Repo-local context artifact. |
| [DA-T003R Context Bundle Manifest](../../plans/nullforge/DA-T003R/CONTEXT_BUNDLE_MANIFEST.md) | DA-T003R context source list and exclusions. | Repo-local context artifact. |
| [DA-T003R Plan](../../plans/nullforge/DA-T003R/PLAN.md) | Bounded implementation plan for docs-only Rust/Cargo decision source. | Repo-local plan artifact. |
| [DA-T003R Acceptance](../../plans/nullforge/DA-T003R/ACCEPTANCE.md) | DA-T003R acceptance criteria and required checks. | Repo-local plan artifact. |
| [DA-T003R Implementor Prompt](../../plans/nullforge/DA-T003R/IMPLEMENTOR_PROMPT.md) | DA-T003R implementor instructions. | Repo-local plan artifact. |
| [DA-T003R Decision Source](qa/RUST_CARGO_TOOLCHAIN_DECISION.md) | Human-gated Rust/Cargo availability decision path. | DA-T003R source after audit `PASS`; not toolchain proof or environment repair. |
| [DA-T003R Implementation Report](../../reports/nullforge/DA-T003R/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by DA-T003R implementor. |
| [DA-T003R Changed Files](../../reports/nullforge/DA-T003R/CHANGED_FILES.md) | Changed-file inventory. | Created by DA-T003R implementor. |
| [DA-T003R Test Results](../../reports/nullforge/DA-T003R/TEST_RESULTS.md) | Required check results. | Created by DA-T003R implementor. |
| [DA-T003R Auditor Prompt](../../reports/nullforge/DA-T003R/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by DA-T003R implementor. |
| [DA-T003R Audit Report](../../audits/nullforge/DA-T003R/AUDIT_REPORT.md) | Independent audit report and disposition. | DA-T003R audit decision `PASS`. |
| [DA-T003R Findings](../../audits/nullforge/DA-T003R/FINDINGS.md) | Independent audit findings summary. | No blocking findings; DA-T003R remains docs-only toolchain availability decision work. |
| [DA-T003R Repair Prompt](../../audits/nullforge/DA-T003R/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for DA-T003R audit `PASS`. |
| [DA-T003H Context Bundle](../../plans/nullforge/DA-T003H/CONTEXT_BUNDLE.md) | Curated context for human Rust/Cargo availability gate. | Repo-local context artifact. |
| [DA-T003H Context Bundle Manifest](../../plans/nullforge/DA-T003H/CONTEXT_BUNDLE_MANIFEST.md) | DA-T003H context source list and exclusions. | Repo-local context artifact. |
| [DA-T003H Plan](../../plans/nullforge/DA-T003H/PLAN.md) | Bounded implementation plan for docs-only human Rust/Cargo availability gate. | Repo-local plan artifact. |
| [DA-T003H Acceptance](../../plans/nullforge/DA-T003H/ACCEPTANCE.md) | DA-T003H acceptance criteria and required checks. | Repo-local plan artifact. |
| [DA-T003H Implementor Prompt](../../plans/nullforge/DA-T003H/IMPLEMENTOR_PROMPT.md) | DA-T003H implementor instructions. | Repo-local plan artifact. |
| [DA-T003H Gate Source](qa/HUMAN_RUST_CARGO_AVAILABILITY_GATE.md) | Human-only Rust/Cargo availability checklist and gate. | DA-T003H source after audit `PASS`; not toolchain proof or environment repair. |
| [DA-T003H Implementation Report](../../reports/nullforge/DA-T003H/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by DA-T003H implementor. |
| [DA-T003H Changed Files](../../reports/nullforge/DA-T003H/CHANGED_FILES.md) | Changed-file inventory. | Created by DA-T003H implementor. |
| [DA-T003H Test Results](../../reports/nullforge/DA-T003H/TEST_RESULTS.md) | Required check results. | Created by DA-T003H implementor. |
| [DA-T003H Auditor Prompt](../../reports/nullforge/DA-T003H/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by DA-T003H implementor. |
| [DA-T003H Audit Report](../../audits/nullforge/DA-T003H/AUDIT_REPORT.md) | Independent audit report and disposition. | DA-T003H audit decision `PASS`. |
| [DA-T003H Findings](../../audits/nullforge/DA-T003H/FINDINGS.md) | Independent audit findings summary. | No blocking findings; DA-T003H remains docs-only human Rust/Cargo availability gate work. |
| [DA-T003H Repair Prompt](../../audits/nullforge/DA-T003H/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for DA-T003H audit `PASS`. |
| [DA-T003V Evidence Record](../../reports/nullforge/DA-T003V/EVIDENCE_RECORD.md) | Human-provided Rust/Cargo evidence record. | DA-T003V negative evidence recorded after audit `PASS`; not Codex verification or toolchain proof. |
| [DA-T003V Changed Files](../../reports/nullforge/DA-T003V/CHANGED_FILES.md) | Changed-file inventory. | Created by DA-T003V evidence recorder. |
| [DA-T003V Test Results](../../reports/nullforge/DA-T003V/TEST_RESULTS.md) | Required check results. | Created by DA-T003V evidence recorder. |
| [DA-T003V Auditor Prompt](../../reports/nullforge/DA-T003V/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by DA-T003V evidence recorder. |
| [DA-T003V Audit Report](../../audits/nullforge/DA-T003V/AUDIT_REPORT.md) | Independent audit report and disposition. | DA-T003V audit decision `PASS`. |
| [DA-T003V Findings](../../audits/nullforge/DA-T003V/FINDINGS.md) | Independent audit findings summary. | No blocking findings; DA-T003V remains historical negative human evidence only. |
| [DA-T003V Repair Prompt](../../audits/nullforge/DA-T003V/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for DA-T003V audit `PASS`. |
| [DA-T003S Context Bundle](../../plans/nullforge/DA-T003S/CONTEXT_BUNDLE.md) | Curated context for human-gated Rust/Cargo setup path. | Repo-local plan artifact. |
| [DA-T003S Context Bundle Manifest](../../plans/nullforge/DA-T003S/CONTEXT_BUNDLE_MANIFEST.md) | DA-T003S context source list and exclusions. | Repo-local plan artifact. |
| [DA-T003S Plan](../../plans/nullforge/DA-T003S/PLAN.md) | Bounded plan for Rust/Cargo setup path. | Repo-local plan artifact; latest implementor prompt explicitly authorized setup execution. |
| [DA-T003S Acceptance](../../plans/nullforge/DA-T003S/ACCEPTANCE.md) | DA-T003S planning acceptance criteria and checks. | Repo-local plan artifact; superseded only where the latest implementor prompt explicitly authorized setup/probe execution. |
| [DA-T003S Implementor Prompt](../../plans/nullforge/DA-T003S/IMPLEMENTOR_PROMPT.md) | DA-T003S implementor instructions from planner handoff. | Repo-local plan artifact; latest user prompt expanded scope to minimum approved setup/probes. |
| [DA-T003S Setup Path](qa/RUST_CARGO_SETUP_PATH.md) | Human-approved Rust/Cargo setup path and setup evidence. | DA-T003S source after audit `PASS`; setup evidence only and not DA-T003 resume proof. |
| [DA-T003S Implementation Report](../../reports/nullforge/DA-T003S/IMPLEMENTATION_REPORT.md) | Implementor report. | Created by DA-T003S implementor. |
| [DA-T003S Changed Files](../../reports/nullforge/DA-T003S/CHANGED_FILES.md) | Changed-file inventory. | Created by DA-T003S implementor. |
| [DA-T003S Test Results](../../reports/nullforge/DA-T003S/TEST_RESULTS.md) | Required check and setup/probe results. | Created by DA-T003S implementor. |
| [DA-T003S Auditor Prompt](../../reports/nullforge/DA-T003S/AUDITOR_PROMPT.md) | Independent auditor prompt. | Created by DA-T003S implementor. |
| [DA-T003S Audit Report](../../audits/nullforge/DA-T003S/AUDIT_REPORT.md) | Independent audit report and disposition. | DA-T003S audit decision `PASS`. |
| [DA-T003S Findings](../../audits/nullforge/DA-T003S/FINDINGS.md) | Independent audit findings summary. | No blocking findings; DA-T003S remains setup-evidence-only work. |
| [DA-T003S Repair Prompt](../../audits/nullforge/DA-T003S/REPAIR_PROMPT.md) | Bounded repair prompt if later drift is found. | No repair required for DA-T003S audit `PASS`. |
| [DA-T003 Resume Context Bundle](../../plans/nullforge/DA-T003-RESUME/CONTEXT_BUNDLE.md) | Curated context for DA-T003 resume after DA-T003S setup evidence. | Repo-local plan artifact; not scaffold implementation proof. |
| [DA-T003 Resume Context Bundle Manifest](../../plans/nullforge/DA-T003-RESUME/CONTEXT_BUNDLE_MANIFEST.md) | DA-T003 resume context source list and exclusions. | Repo-local plan artifact; not scaffold implementation proof. |
| [DA-T003 Resume Plan](../../plans/nullforge/DA-T003-RESUME/PLAN.md) | Bounded plan for DA-T003 resume. | Repo-local plan artifact; requires fresh resume probes before scaffold creation. |
| [DA-T003 Resume Acceptance](../../plans/nullforge/DA-T003-RESUME/ACCEPTANCE.md) | DA-T003 resume acceptance criteria and required checks. | Repo-local plan artifact. |
| [DA-T003 Resume Implementor Prompt](../../plans/nullforge/DA-T003-RESUME/IMPLEMENTOR_PROMPT.md) | DA-T003 resume implementor instructions. | Repo-local plan artifact. |
| [DA-T003 Resume Implementation Report](../../reports/nullforge/DA-T003-RESUME/IMPLEMENTATION_REPORT.md) | DA-T003-RESUME implementor report. | Created by DA-T003-RESUME; records fresh tool gate pass, bounded scaffold creation, app-local pnpm/icon repair, exact app-local install/build pass, process-level `tauri dev` launch evidence, and generated-output cleanup. |
| [DA-T003 Resume Changed Files](../../reports/nullforge/DA-T003-RESUME/CHANGED_FILES.md) | Changed-file inventory for DA-T003-RESUME. | Records app-local scaffold files, app-local lockfiles, status/source updates, and DA-T003-RESUME reports only. |
| [DA-T003 Resume Test Results](../../reports/nullforge/DA-T003-RESUME/TEST_RESULTS.md) | Required probe, install/build, launch-smoke, and boundary-check results. | Records `rustc`/`cargo`/`node`/`pnpm` available, app-local install/build pass, historical pre-repair Vite watcher and icon blockers, human-authorized app-local repairs, final process-level launch evidence, and no screenshot-level UI proof. |
| [DA-T003 Resume Auditor Prompt](../../reports/nullforge/DA-T003-RESUME/AUDITOR_PROMPT.md) | Independent auditor prompt for DA-T003-RESUME. | Created by DA-T003-RESUME implementor; asks auditor to review bounded scaffold, app-local pnpm/icon repair, install/build proof, process-level launch evidence, and proof boundaries. |
| [DA-T003 Resume Audit Report](../../audits/nullforge/DA-T003-RESUME/AUDIT_REPORT.md) | Independent audit report and disposition for DA-T003-RESUME. | DA-T003-RESUME audit decision `PASS`; process-level `nullforge-desktop.exe` launch evidence accepted for the launch-only scaffold, with no screenshot-level UI proof. |
| [DA-T003 Resume Findings](../../audits/nullforge/DA-T003-RESUME/FINDINGS.md) | Independent audit findings and cleanup status for DA-T003-RESUME. | No blocking findings; non-blocking stale icon-blocker wording finding cleaned up by documentation-only follow-up. |
| [DA-T003 Resume Repair Prompt](../../audits/nullforge/DA-T003-RESUME/REPAIR_PROMPT.md) | Bounded repair/cleanup prompt for DA-T003-RESUME drift. | No blocking repair required; cleanup prompt is retained only for future wording drift. |
| [DA-T004 Context Bundle](../../plans/nullforge/DA-T004/CONTEXT_BUNDLE.md) | Curated context for the first desktop bridge smoke. | Repo-local plan artifact. |
| [DA-T004 Context Bundle Manifest](../../plans/nullforge/DA-T004/CONTEXT_BUNDLE_MANIFEST.md) | DA-T004 context source list and exclusions. | Repo-local plan artifact. |
| [DA-T004 Plan](../../plans/nullforge/DA-T004/PLAN.md) | Bounded plan for exactly one temporary dev-only bridge smoke command. | Repo-local plan artifact. |
| [DA-T004 Acceptance](../../plans/nullforge/DA-T004/ACCEPTANCE.md) | DA-T004 acceptance criteria and required checks. | Repo-local plan artifact. |
| [DA-T004 Implementor Prompt](../../plans/nullforge/DA-T004/IMPLEMENTOR_PROMPT.md) | DA-T004 implementor instructions. | Repo-local plan artifact; latest human prompt explicitly authorized `engine.cli_help_smoke` as the temporary dev-only first bridge proof. |
| [DA-T004 Implementation Report](../../reports/nullforge/DA-T004/IMPLEMENTATION_REPORT.md) | DA-T004 implementor report. | Created by DA-T004 implementor; records one app-local `engine.cli_help_smoke` bridge command, fixed `.venv-qa-t005` help-smoke target, app-local dependency updates, build/check evidence, launch evidence, and boundaries. |
| [DA-T004 Changed Files](../../reports/nullforge/DA-T004/CHANGED_FILES.md) | Changed-file inventory for DA-T004. | Records app-local bridge/UI/dependency files, status/source updates, and DA-T004 reports only. |
| [DA-T004 Test Results](../../reports/nullforge/DA-T004/TEST_RESULTS.md) | Required DA-T004 check results. | Records app-local install/build/check results, fixed CLI help-smoke result, Tauri process-level launch evidence, cleanup state, skipped `rustfmt` reason, and no screenshot-level visual UI or button-click proof. |
| [DA-T004 Auditor Prompt](../../reports/nullforge/DA-T004/AUDITOR_PROMPT.md) | Independent auditor prompt for DA-T004. | Created by DA-T004 implementor; asks auditor to verify the single-command bridge smoke and forbidden-scope boundaries. |
| [DA-T004 Audit Report](../../audits/nullforge/DA-T004/AUDIT_REPORT.md) | Independent audit report and disposition for DA-T004. | DA-T004 audit decision `PASS`; accepts the bounded single-command bridge smoke with explicit evidence limits and no screenshot/button-click proof. |
| [DA-T004 Findings](../../audits/nullforge/DA-T004/FINDINGS.md) | Independent audit findings and observations for DA-T004. | No blocking findings; records non-blocking observation that audit-time process-query reruns were sandbox-blocked while implementation test results recorded cleanup success. |
| [DA-T004 Repair Prompt](../../audits/nullforge/DA-T004/REPAIR_PROMPT.md) | Bounded repair prompt if later DA-T004 drift is found. | No blocking repair required for DA-T004 audit `PASS`. |
| [WB-T001 Context Bundle](../../plans/nullforge/WB-T001/CONTEXT_BUNDLE.md) | Curated context for artifact metadata read-only viewer. | Repo-local plan artifact; scopes WB-T001 to displaying DA-T004 bridge-returned `artifacts` only. |
| [WB-T001 Context Bundle Manifest](../../plans/nullforge/WB-T001/CONTEXT_BUNDLE_MANIFEST.md) | WB-T001 context source list and exclusions. | Repo-local plan artifact. |
| [WB-T001 Plan](../../plans/nullforge/WB-T001/PLAN.md) | Bounded plan for read-only artifact metadata display. | Repo-local plan artifact. |
| [WB-T001 Acceptance](../../plans/nullforge/WB-T001/ACCEPTANCE.md) | WB-T001 acceptance criteria and required checks. | Repo-local plan artifact. |
| [WB-T001 Implementor Prompt](../../plans/nullforge/WB-T001/IMPLEMENTOR_PROMPT.md) | WB-T001 implementor instructions. | Repo-local plan artifact. |
| [WB-T001 Implementation Report](../../reports/nullforge/WB-T001/IMPLEMENTATION_REPORT.md) | WB-T001 implementor report. | Created by WB-T001 implementor; records frontend-only read-only artifact metadata display and evidence boundaries. |
| [WB-T001 Changed Files](../../reports/nullforge/WB-T001/CHANGED_FILES.md) | Changed-file inventory for WB-T001. | Records `App.tsx`, `styles.css`, status/source updates, and WB-T001 reports only. |
| [WB-T001 Test Results](../../reports/nullforge/WB-T001/TEST_RESULTS.md) | Required WB-T001 check results. | Records app-local build pass, diff hygiene, forbidden-scope scans, and no screenshot/button-click proof. |
| [WB-T001 Auditor Prompt](../../reports/nullforge/WB-T001/AUDITOR_PROMPT.md) | Repo-local auditor prompt for WB-T001. | Used for repo-local closeout; WB-T001 audit decision is `PASS`. |
| [WB-T001 Audit Report](../../audits/nullforge/WB-T001/AUDIT_REPORT.md) | Repo-local audit report and disposition for WB-T001. | WB-T001 audit decision `PASS`; closes the read-only returned-artifact metadata viewer with explicit evidence limits. |
| [WB-T001 Findings](../../audits/nullforge/WB-T001/FINDINGS.md) | Repo-local audit findings and observations for WB-T001. | No blocking or reject-level findings; records accepted evidence limits for no screenshot/button-click/Tauri dev/non-empty runtime artifact proof. |
| [WB-T001 Repair Prompt](../../audits/nullforge/WB-T001/REPAIR_PROMPT.md) | Bounded repair prompt if later WB-T001 drift is found. | No blocking repair required for WB-T001 audit `PASS`. |
| [MB-T002 Context Bundle](../../plans/nullforge/MB-T002/CONTEXT_BUNDLE.md) | Curated context for M1 closeout synthesis. | Repo-local plan artifact. |
| [MB-T002 Context Bundle Manifest](../../plans/nullforge/MB-T002/CONTEXT_BUNDLE_MANIFEST.md) | MB-T002 context source list and exclusions. | Repo-local plan artifact. |
| [MB-T002 Plan](../../plans/nullforge/MB-T002/PLAN.md) | Bounded plan for docs/evidence-only M1 closeout. | Repo-local plan artifact. |
| [MB-T002 Acceptance](../../plans/nullforge/MB-T002/ACCEPTANCE.md) | MB-T002 acceptance criteria and required checks. | Repo-local plan artifact. |
| [MB-T002 Implementor Prompt](../../plans/nullforge/MB-T002/IMPLEMENTOR_PROMPT.md) | MB-T002 implementor instructions. | Repo-local plan artifact. |
| [MB-T002 Implementation Report](../../reports/nullforge/MB-T002/IMPLEMENTATION_REPORT.md) | MB-T002 implementor report. | Created by MB-T002 implementor; records docs/evidence closeout synthesis and boundaries. |
| [MB-T002 Changed Files](../../reports/nullforge/MB-T002/CHANGED_FILES.md) | Changed-file inventory for MB-T002. | Created by MB-T002 implementor. |
| [MB-T002 Test Results](../../reports/nullforge/MB-T002/TEST_RESULTS.md) | Required MB-T002 docs/evidence check results. | Created by MB-T002 implementor. |
| [MB-T002 Auditor Prompt](../../reports/nullforge/MB-T002/AUDITOR_PROMPT.md) | Fresh independent auditor prompt for MB-T002. | Created by MB-T002 implementor; audit `PASS` accepted by human. |
| [MB-T002 Human Gate Decision](../../reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md) | Human decision record accepting MB-T002 audit `PASS`, closing M1 narrowly, approving M1.5 with carryforward, and keeping M2 paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. | PASS + human accepted; M1 closed narrowly; M1.5 approved with carryforward; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| [MB-T002 Human Gate Closeout Report](../../reports/nullforge/MB-T002/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human gate closeout report and status/source update summary. | PASS + human accepted; records additive/crosswalked corpus and vault design memory/navigation boundaries. |
| [MB-T002 Human Gate Test Results](../../reports/nullforge/MB-T002/HUMAN_GATE_TEST_RESULTS.md) | Docs/evidence check results for the MB-T002 human gate record. | Documents docs-only checks; no app/build/runtime/M1.5/M2 commands. |
| [NullForge Desktop Gitignore](../../apps/nullforge-desktop/.gitignore) | App-local ignore rules for dependency/build outputs. | DA-T003-RESUME scaffold file; ignores `node_modules/`, `dist/`, `src-tauri/target/`, and `src-tauri/gen/`. |
| [NullForge Desktop HTML](../../apps/nullforge-desktop/index.html) | Static app entry HTML. | DA-T003-RESUME launch-only scaffold file. |
| [NullForge Desktop Package Manifest](../../apps/nullforge-desktop/package.json) | App-local pnpm package manifest and scripts. | DA-T004 adds only app-local `@tauri-apps/api` for the single bridge-smoke UI; no root package file exists. |
| [NullForge Desktop pnpm Lock](../../apps/nullforge-desktop/pnpm-lock.yaml) | App-local resolved Node package graph. | DA-T004 app-local dependency artifact; no root lockfile. |
| [NullForge Desktop pnpm Workspace Settings](../../apps/nullforge-desktop/pnpm-workspace.yaml) | App-local pnpm 11 build-script approval settings. | DA-T003-RESUME repair file; approves only `esbuild` for Vite dependency installation and does not create a root workspace. |
| [NullForge Desktop TypeScript Config](../../apps/nullforge-desktop/tsconfig.json) | App-local TypeScript config. | DA-T003-RESUME scaffold file. |
| [NullForge Desktop Vite Config](../../apps/nullforge-desktop/vite.config.ts) | App-local Vite config. | DA-T003-RESUME scaffold file; Vite dev server is loopback only and ignores Tauri generated/build outputs. |
| [NullForge Desktop React App](../../apps/nullforge-desktop/src/App.tsx) | DA-T004 bridge-smoke UI plus WB-T001 artifact metadata display plus WB-T002 static DCM display plus WB-T003 static Logic Factory proof display plus WB-T004 static Visual Replay proof display plus WB-T005 static EvidenceCard proof display. | Adds exactly one user-triggered `engine.cli_help_smoke` invoke action, bounded result display, read-only `result.artifacts` display, static read-only DatasetCapabilityMap display, static read-only Logic Factory proof display, static read-only Visual Replay proof display, and static read-only EvidenceCard proof display; no file read/import, workspace, sidecar, bridge expansion, dataset runtime import, compiler execution, TestPlan execution, replay runtime execution, EvidenceCard runtime validation, network, telemetry, public release, broker/live, AI/model, or financial advice behavior. |
| [NullForge Desktop React Main](../../apps/nullforge-desktop/src/main.tsx) | React mount entrypoint. | DA-T003-RESUME scaffold file. |
| [NullForge Desktop Styles](../../apps/nullforge-desktop/src/styles.css) | DA-T004 bridge-smoke UI, WB-T001 artifact metadata styling, WB-T002 static DCM display styling, WB-T003 static Logic Factory proof styling, WB-T004 static Visual Replay proof styling, and WB-T005 static EvidenceCard proof styling. | Styles bounded read-only proof surfaces while preserving app-local UI scope; no runtime authority. |
| [NullForge Desktop Cargo Manifest](../../apps/nullforge-desktop/src-tauri/Cargo.toml) | App-local Rust/Tauri manifest. | DA-T004 adds only app-local `serde` for bounded bridge response serialization; no root Cargo manifest exists. |
| [NullForge Desktop Cargo Lock](../../apps/nullforge-desktop/src-tauri/Cargo.lock) | App-local resolved Rust package graph. | DA-T004 app-local dependency artifact; no root Cargo lockfile. |
| [NullForge Desktop Tauri Build Script](../../apps/nullforge-desktop/src-tauri/build.rs) | Tauri build script. | DA-T003-RESUME scaffold file; default Tauri build behavior requires a Windows ICO file for launch smoke. |
| [NullForge Desktop Icon](../../apps/nullforge-desktop/src-tauri/icons/icon.ico) | App-local Windows icon required by Tauri resource generation. | DA-T003-RESUME repair asset; minimal local icon only, not branding/legal/trademark proof. |
| [NullForge Desktop Tauri Config](../../apps/nullforge-desktop/src-tauri/tauri.conf.json) | Tauri app config. | DA-T003-RESUME scaffold file; bundle inactive, static window only. |
| [NullForge Desktop Default Capability](../../apps/nullforge-desktop/src-tauri/capabilities/default.json) | Minimal Tauri capability file. | DA-T003-RESUME scaffold file; empty permission list. |
| [NullForge Desktop Rust Main](../../apps/nullforge-desktop/src-tauri/src/main.rs) | DA-T004 app-local Tauri command entrypoint. | Implements exactly one Tauri command, `engine.cli_help_smoke`, using fixed `.venv-qa-t005` Python/help arguments, timeout, bounded output excerpts, and structured `OK`/`ERROR`/`TIMEOUT`/`BLOCKED` responses; no plugins, sidecar, workspace, network, telemetry, updater, signing, public release, broker/live, AI/model, or financial advice behavior. |


## M4 Visual Replay proof artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M4 Visual Replay Contract](visual_replay/VISUAL_REPLAY_CONTRACT.md) | Visual Replay object/event/overlay contract and proof boundary. | M4 audit PASS source; contract proof only, not aggregate evidence. |
| [M4 Synthetic Replay Fixture](milestones/M4/M4_SYNTHETIC_REPLAY_FIXTURE.md) | VR-T002 synthetic ReplayCard fixture summary. | M4 audit PASS source; synthetic fixture only, no real market data. |
| [M4 Replay Render-State Contract](visual_replay/REPLAY_RENDER_STATE_CONTRACT.md) | Deterministic render-state object contract. | M4 audit PASS source; data contract only, no runtime renderer. |
| [M4 Replay Render-State Dry Run](milestones/M4/M4_REPLAY_RENDER_STATE_DRY_RUN.md) | VR-T003 render-state fixture summary. | M4 audit PASS source; deterministic synthetic fixture only. |
| [M4 Read-only Visual Replay Viewer](milestones/M4/M4_READ_ONLY_VISUAL_REPLAY_VIEWER.md) | WB-T004 static desktop Visual Replay viewer source note. | M4 audit PASS source; static read-only display only. |
| [M4 Intrabar Ambiguity Policy](visual_replay/INTRABAR_AMBIGUITY_AND_OVERLAY_POLICY.md) | OHLC-only ambiguity and overlay non-claim policy. | M4 audit PASS source; exact first-hit order remains unknown unless marked synthetic assumption. |
| [M4 Limitations And Non-Claims](milestones/M4/M4_LIMITATIONS_AND_NON_CLAIMS.md) | M4 limitation and downstream gate record. | Active limitation record; no aggregate evidence, EvidenceCard, market edge, real backtest, or financial advice claim. |
| [M4 Evidence Matrix](milestones/M4/M4_EVIDENCE_MATRIX.md) | M4 proof and non-proof matrix. | M4 audit PASS source; human gate pending. |
| [M4 Acceptance](milestones/M4/M4_ACCEPTANCE.md) | M4 audit acceptance summary pending human gate. | Human accepted as narrow Visual Replay proof; M5 package generation only authorized and M5 implementation paused. |
| [M4 Handoff](milestones/M4/M4_HANDOFF.md) | MB-T006 M4 closeout handoff. | Human accepted as narrow Visual Replay proof; M5 package generation only authorized and M5 implementation paused. |
| [VR-T001 Audit](../../audits/nullforge/VR-T001/AUDIT_REPORT.md) | VR-T001 audit. | PASS. |
| [VR-T002 Audit](../../audits/nullforge/VR-T002/AUDIT_REPORT.md) | VR-T002 audit. | PASS. |
| [VR-T003 Audit](../../audits/nullforge/VR-T003/AUDIT_REPORT.md) | VR-T003 audit. | PASS. |
| [WB-T004 Audit](../../audits/nullforge/WB-T004/AUDIT_REPORT.md) | WB-T004 audit. | PASS. |
| [VR-T004 Audit](../../audits/nullforge/VR-T004/AUDIT_REPORT.md) | VR-T004 audit. | PASS. |
| [MB-T006 Audit](../../audits/nullforge/MB-T006/AUDIT_REPORT.md) | MB-T006 audit. | PASS; human gate recorded. |
| [MB-T006 Human Gate Decision](../../reports/nullforge/MB-T006/HUMAN_GATE_DECISION.md) | Human decision accepting M4 audit PASS and authorizing M5 package generation only. | Human gate record; M5 implementation paused. |
| [MB-T006 Human Gate Closeout Report](../../reports/nullforge/MB-T006/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human gate closeout report. | Records M4 narrow closeout and M5 package-generation-only authorization. |
| [MB-T006 Human Gate Test Results](../../reports/nullforge/MB-T006/HUMAN_GATE_TEST_RESULTS.md) | Human gate docs/scope check results. | Docs-only check record; no M5 implementation commands. |

## M5 EvidenceCard proof artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M5 EvidenceCard Contract](evidence/EVIDENCECARD_CONTRACT.md) | EvidenceCard object/field contract and required field model. | M5 audit PASS source; contract proof only, not runtime evidence. |
| [M5 Evidence Traceability And Required Panels](evidence/EVIDENCE_TRACEABILITY_AND_REQUIRED_PANELS.md) | Required traceability questions and visible EvidenceCard panels. | M5 audit PASS source; docs-only policy. |
| [M5 Source Artifact Boundary](evidence/SOURCE_ARTIFACT_BOUNDARY.md) | Source authority classes and placeholder rules. | M5 audit PASS source; docs-only policy. |
| [M5 Synthetic EvidenceCard Fixture](../../fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json) | EC-T003 synthetic EvidenceCard fixture. | M5 audit PASS source; synthetic fixture only, no real engine run. |
| [M5 Synthetic EvidenceCard Manifest](../../fixtures/nullforge/m5/evidence_cards/MANIFEST.json) | EC-T003 fixture manifest. | M5 audit PASS source; synthetic-only manifest. |
| [M5 Decision Gating](evidence/EVIDENCECARD_DECISION_GATING.md) | Decision states, promotion blockers, and non-claim copy. | M5 audit PASS source; docs-only policy. |
| [M5 Validation Dry Run](evidence/EVIDENCECARD_VALIDATION_DRY_RUN.md) | Documentation-level validation dry-run. | M5 audit PASS source; no runtime validation, no user validation. |
| [M5 Interpretation Checklist](evidence/EVIDENCECARD_INTERPRETATION_CHECKLIST.md) | Future first-user interpretation checklist. | M5 audit PASS source; checklist only, no actual user/product validation. |
| [M5 Synthetic EvidenceCard Fixture Note](milestones/M5/M5_SYNTHETIC_EVIDENCECARD_FIXTURE.md) | Milestone note for EC-T003 fixture. | M5 audit PASS source; synthetic fixture summary. |
| [M5 Decision And Non-Claim Copy](milestones/M5/M5_DECISION_AND_NON_CLAIM_COPY.md) | Milestone note for EC-T004 decision/copy policy. | M5 audit PASS source. |
| [M5 Validation Dry Run Note](milestones/M5/M5_VALIDATION_DRY_RUN.md) | Milestone note for EC-T005 validation dry-run. | M5 audit PASS source. |
| [M5 Handoff](milestones/M5/M5_HANDOFF.md) | MB-T007 M5 closeout handoff. | Human accepted; M6 package generation only authorized and M6 implementation paused. |
| [M5 Acceptance](milestones/M5/M5_ACCEPTANCE.md) | M5 audit and human acceptance summary. | Human accepted as narrow synthetic EvidenceCard proof; M6 package generation only authorized. |
| [M5 Evidence Matrix](milestones/M5/M5_EVIDENCE_MATRIX.md) | M5 proof and non-proof matrix. | M5 audit PASS source; narrow synthetic EvidenceCard proof only. |
| [M5 Limitations And Non-Claims](milestones/M5/M5_LIMITATIONS_AND_NON_CLAIMS.md) | M5 limitation and downstream gate record. | Active limitation record; M6 implementation paused and M6 package review required before execution authorization. |
| [EC-T001 Audit](../../audits/nullforge/EC-T001/AUDIT_REPORT.md) | EC-T001 audit. | PASS. |
| [EC-T002 Audit](../../audits/nullforge/EC-T002/AUDIT_REPORT.md) | EC-T002 audit. | PASS. |
| [EC-T003 Audit](../../audits/nullforge/EC-T003/AUDIT_REPORT.md) | EC-T003 audit. | PASS. |
| [EC-T004 Audit](../../audits/nullforge/EC-T004/AUDIT_REPORT.md) | EC-T004 audit. | PASS. |
| [EC-T005 Audit](../../audits/nullforge/EC-T005/AUDIT_REPORT.md) | EC-T005 audit. | PASS. |
| [WB-T005 Audit](../../audits/nullforge/WB-T005/AUDIT_REPORT.md) | WB-T005 audit. | PASS. |
| [MB-T007 Audit](../../audits/nullforge/MB-T007/AUDIT_REPORT.md) | MB-T007 audit. | PASS; human accepted. |
| [MB-T007 Human Gate Decision](../../reports/nullforge/MB-T007/HUMAN_GATE_DECISION.md) | Human decision accepting M5 audit PASS and authorizing M6 package generation only. | Human gate record; M6 implementation paused. |
| [MB-T007 Human Gate Closeout Report](../../reports/nullforge/MB-T007/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human gate closeout report. | Records M5 narrow closeout and M6 package-generation-only authorization. |
| [MB-T007 Human Gate Test Results](../../reports/nullforge/MB-T007/HUMAN_GATE_TEST_RESULTS.md) | Human gate docs/scope check results. | Docs-only check record; no M6 implementation commands. |

## M6 Windows Packaging Spike artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M6 Windows Packaging Boundary](packaging/WINDOWS_PACKAGING_BOUNDARY.md) | Windows packaging boundary, threat model, and non-release claim posture. | M6 audit PASS source; packaging/readiness boundary only. |
| [M6 App And Engine Packaging Inventory](packaging/APP_ENGINE_PACKAGING_INVENTORY.md) | Read-only app/engine packaging inventory. | M6 audit PASS source; no package/dependency/config changes. |
| [M6 Generated Output Exclusion Policy](packaging/GENERATED_OUTPUT_EXCLUSION_POLICY.md) | Generated-output exclusion and commit gate policy. | M6 audit PASS source; no generated outputs committed. |
| [M6 Unsigned Local Build Spike Command Plan](packaging/UNSIGNED_LOCAL_BUILD_SPIKE_COMMAND_PLAN.md) | Unsigned local build/readiness command plan and command gates. | M6 audit PASS source; command plan only, no build/package command proof. |
| [M6 Stop-Gate Checklist](packaging/M6_STOP_GATE_CHECKLIST.md) | Stop checklist for dependency, Tauri, bridge, sidecar, release, data, and M7 gates. | M6 audit PASS source. |
| [M6 Tauri/Installer/Signing/Updater/Dependency Gate Matrix](packaging/TAURI_INSTALLER_SIGNING_UPDATER_DEPENDENCY_GATE_MATRIX.md) | Gate matrix for package manager, Tauri config/capabilities, installer, signing, updater, generated output, bridge/sidecar, claims, and M7. | M6 audit PASS source; no-change decision record. |
| [M6 Sidecar Process Packaging Decision](packaging/SIDECAR_PROCESS_PACKAGING_DECISION.md) | Sidecar/process packaging decision and no-expansion boundary. | M6 audit PASS source; no sidecar/process expansion. |
| [M6 Packaging Evidence Manifest](packaging/PACKAGING_EVIDENCE_MANIFEST.md) | M6 packaging evidence manifest. | M6 audit PASS source; documentation evidence only. |
| [M6 Desktop Return ZIP Contract](packaging/DESKTOP_RETURN_ZIP_CONTRACT.md) | Local Desktop return ZIP contents and exclusions. | M6 audit PASS source; not release artifact. |
| [M6 Owner Handoff Runbook](packaging/OWNER_HANDOFF_RUNBOOK.md) | Owner review and human-gate handoff runbook. | M6 audit PASS source; M7 later completed with audit PASS and human acceptance. |
| [M6 Handoff](milestones/M6/M6_HANDOFF.md) | MB-T008 M6 closeout handoff. | Audit PASS; human accepted; M7 later completed with audit PASS and human acceptance. |
| [M6 Acceptance](milestones/M6/M6_ACCEPTANCE.md) | M6 audit and human acceptance summary. | Audit PASS; human accepted. |
| [M6 Evidence Matrix](milestones/M6/M6_EVIDENCE_MATRIX.md) | M6 proof and non-proof matrix. | M6 audit PASS source; packaging/readiness boundary only. |
| [M6 Limitations And Non-Claims](milestones/M6/M6_LIMITATIONS_AND_NON_CLAIMS.md) | M6 limitation and downstream gate record. | Active limitation record; M7 later completed with audit PASS and human acceptance; M8 protocol ready / human trial pending. |
| [PKG-T001 Audit](../../audits/nullforge/PKG-T001/AUDIT_REPORT.md) | PKG-T001 audit. | PASS. |
| [PKG-T002 Audit](../../audits/nullforge/PKG-T002/AUDIT_REPORT.md) | PKG-T002 audit. | PASS. |
| [PKG-T003 Audit](../../audits/nullforge/PKG-T003/AUDIT_REPORT.md) | PKG-T003 audit. | PASS. |
| [PKG-T004 Audit](../../audits/nullforge/PKG-T004/AUDIT_REPORT.md) | PKG-T004 audit. | PASS. |
| [PKG-T005 Audit](../../audits/nullforge/PKG-T005/AUDIT_REPORT.md) | PKG-T005 audit. | PASS. |
| [PKG-T006 Audit](../../audits/nullforge/PKG-T006/AUDIT_REPORT.md) | PKG-T006 audit. | PASS. |
| [MB-T008 Audit](../../audits/nullforge/MB-T008/AUDIT_REPORT.md) | MB-T008 audit. | PASS; human accepted. |
| [MB-T008 Human Gate Decision](../../reports/nullforge/MB-T008/HUMAN_GATE_DECISION.md) | Human decision accepting M6 audit PASS and authorizing M7 narrow MVP integration package generation only. | Human gate record; M7 later completed with audit PASS and human acceptance. |
| [MB-T008 Human Gate Closeout Report](../../reports/nullforge/MB-T008/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human gate closeout report. | Records M6 narrow closeout and original M7 implementation hold, later superseded by separate M7 execution authorization. |
| [MB-T008 Human Gate Test Results](../../reports/nullforge/MB-T008/HUMAN_GATE_TEST_RESULTS.md) | Human gate docs/scope check results. | Docs-only check record for M6 human gate; no M7 implementation commands were run during MB-T008. |
## M7 Narrow MVP Integration artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M7 Narrow MVP Integration Boundary](milestones/M7/M7_NARROW_MVP_INTEGRATION_BOUNDARY.md) | MVP-T001 boundary and forbidden-scope source. | M7 audit PASS source; synthetic integration boundary only. |
| [M7 End-To-End User Flow Contract](milestones/M7/M7_END_TO_END_USER_FLOW_CONTRACT.md) | MVP-T001 user-flow contract linking M2-M5 proof slices. | M7 audit PASS source; not runtime execution. |
| [M7 Synthetic Trace Manifest](milestones/M7/M7_SYNTHETIC_TRACE_MANIFEST.md) | MVP-T002 trace-manifest note. | M7 audit PASS source. |
| [M7 Synthetic Trace Manifest JSON](../../fixtures/nullforge/m7/mvp_trace/m7_synthetic_end_to_end_trace_manifest.json) | Synthetic trace linking M2-M5 artifacts and M8 hold. | Synthetic trace only; not executable. |
| [M7 Integration State Model](milestones/M7/M7_INTEGRATION_STATE_MODEL.md) | MVP-T003 state model. | M7 audit PASS source; M8 paused. |
| [M7 Handoff Status Transitions](milestones/M7/M7_HANDOFF_STATUS_TRANSITIONS.md) | MVP-T003 transition labels and blocked copy. | M7 audit PASS source. |
| [M7 Traceability Receipt And No-Claim Copy](milestones/M7/M7_TRACEABILITY_RECEIPT_AND_NO_CLAIM_COPY.md) | MVP-T004 receipt/copy policy. | M7 audit PASS source. |
| [M7 Traceability Receipt JSON](../../fixtures/nullforge/m7/mvp_trace/m7_traceability_receipt.json) | Receipt preserving source refs and not-run placeholders. | Synthetic receipt only. |
| [M7 Read-Only MVP Flow Viewer](milestones/M7/M7_READ_ONLY_MVP_FLOW_VIEWER.md) | WB-T006 static viewer source note. | M7 audit PASS source; no runtime file reads or bridge expansion. |
| [M7 Owner-Trial Readiness Checklist](milestones/M7/M7_OWNER_TRIAL_READINESS_CHECKLIST.md) | MVP-T005 readiness checklist for later human review. | Checklist only; does not start owner validation. |
| [M7 M8 Validation Hold Boundary](milestones/M7/M7_M8_VALIDATION_HOLD_BOUNDARY.md) | MVP-T005 M8 hold boundary. | M8 paused pending separate authorization. |
| [M7 Handoff](milestones/M7/M7_HANDOFF.md) | MB-T009 M7 handoff. | Audit PASS; human accepted. |
| [M7 Acceptance](milestones/M7/M7_ACCEPTANCE.md) | MB-T009 acceptance summary. | Audit PASS; human accepted. |
| [M7 Evidence Matrix](milestones/M7/M7_EVIDENCE_MATRIX.md) | MB-T009 proof/non-proof matrix. | Synthetic integration evidence only. |
| [M7 Limitations And Non-Claims](milestones/M7/M7_LIMITATIONS_AND_NON_CLAIMS.md) | MB-T009 limitations and non-claims. | M8 paused; no owner/product/release/trading claim. |
| [MVP-T001 Audit](../../audits/nullforge/MVP-T001/AUDIT_REPORT.md) | MVP-T001 audit. | PASS. |
| [MVP-T002 Audit](../../audits/nullforge/MVP-T002/AUDIT_REPORT.md) | MVP-T002 audit. | PASS. |
| [MVP-T003 Audit](../../audits/nullforge/MVP-T003/AUDIT_REPORT.md) | MVP-T003 audit. | PASS. |
| [MVP-T004 Audit](../../audits/nullforge/MVP-T004/AUDIT_REPORT.md) | MVP-T004 audit. | PASS. |
| [WB-T006 Audit](../../audits/nullforge/WB-T006/AUDIT_REPORT.md) | WB-T006 audit. | PASS. |
| [MVP-T005 Audit](../../audits/nullforge/MVP-T005/AUDIT_REPORT.md) | MVP-T005 audit. | PASS. |
| [MB-T009 Audit](../../audits/nullforge/MB-T009/AUDIT_REPORT.md) | MB-T009 audit. | PASS; human accepted. |
| [MB-T009 Human Gate Decision](../../reports/nullforge/MB-T009/HUMAN_GATE_DECISION.md) | Human decision accepting M7 audit PASS and authorizing M8 package generation only. | Human gate record; M8 later completed protocol setup only; owner trial pending. |
| [MB-T009 Human Gate Closeout Report](../../reports/nullforge/MB-T009/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human gate closeout report. | Records M7 narrow closeout and M8 package-generation-only authorization. |
## M8 Owner Validation Protocol artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8 Owner-Validation Boundary](milestones/M8/M8_OWNER_VALIDATION_BOUNDARY.md) | MVP-T006 owner-validation boundary, protocol scope, and synthetic-vs-real evidence rules. | M8 audit PASS source; protocol boundary only. |
| [M8 Owner Trial Task Script](milestones/M8/M8_OWNER_TRIAL_TASK_SCRIPT.md) | MVP-T007 later owner-trial task script. | Protocol template only; owner trial not run. |
| [M8 Observation Log Template](milestones/M8/M8_OBSERVATION_LOG_TEMPLATE.md) | MVP-T007 blank owner observation log template. | Blank template; not owner evidence. |
| [M8 Friction Taxonomy](milestones/M8/M8_FRICTION_TAXONOMY.md) | MVP-T007 friction categories and severity labels. | Protocol taxonomy only; not product validation. |
| [M8 Evidence-Capture Receipt](milestones/M8/M8_EVIDENCE_CAPTURE_RECEIPT.md) | MVP-T008 future evidence receipt template. | Blank template; not completed evidence. |
| [M8 No-Product-Validation Copy Policy](milestones/M8/M8_NO_PRODUCT_VALIDATION_COPY_POLICY.md) | MVP-T008 copy policy blocking claim promotion. | Active non-claim policy. |
| [M8 Decision Rubric](milestones/M8/M8_DECISION_RUBRIC.md) | MVP-T009 future owner-validation decision rubric. | Rubric only; no owner decision recorded. |
| [M8 Claim And Risk Update Policy](milestones/M8/M8_CLAIM_RISK_UPDATE_POLICY.md) | MVP-T009 claim/risk update policy. | Policy only; no owner-evidence-based update applied. |
| [M8 Repair And Continue-Testing Options](milestones/M8/M8_REPAIR_CONTINUE_TESTING_OPTIONS.md) | MVP-T009 future repair and continue-testing choices. | Options only; no owner-result choice selected. |
| [M8 Private-Alpha Hold Boundary](milestones/M8/M8_PRIVATE_ALPHA_HOLD_BOUNDARY.md) | MVP-T010 private-alpha hold boundary. | M9/private alpha paused and not authorized. |
| [M8 To M9 Gate Boundary](milestones/M8/M8_M9_GATE_BOUNDARY.md) | MVP-T010 M9 gate boundary. | M9 package generation and execution not authorized. |
| [M8 Handoff](milestones/M8/M8_HANDOFF.md) | MB-T010 M8 handoff. | Protocol ready; human trial pending. |
| [M8 Acceptance](milestones/M8/M8_ACCEPTANCE.md) | MB-T010 acceptance summary. | Protocol setup accepted by audit; owner validation not complete. |
| [M8 Evidence Matrix](milestones/M8/M8_EVIDENCE_MATRIX.md) | MB-T010 proof/non-proof matrix. | Documentation protocol evidence only. |
| [M8 Limitations And Non-Claims](milestones/M8/M8_LIMITATIONS_AND_NON_CLAIMS.md) | MB-T010 limitations and non-claims. | M9/private alpha paused; no owner/product/release/trading claim. |
| [MVP-T006 Audit](../../audits/nullforge/MVP-T006/AUDIT_REPORT.md) | MVP-T006 audit. | PASS. |
| [MVP-T007 Audit](../../audits/nullforge/MVP-T007/AUDIT_REPORT.md) | MVP-T007 audit. | PASS. |
| [MVP-T008 Audit](../../audits/nullforge/MVP-T008/AUDIT_REPORT.md) | MVP-T008 audit. | PASS. |
| [MVP-T009 Audit](../../audits/nullforge/MVP-T009/AUDIT_REPORT.md) | MVP-T009 audit. | PASS. |
| [MVP-T010 Audit](../../audits/nullforge/MVP-T010/AUDIT_REPORT.md) | MVP-T010 audit. | PASS. |
| [MB-T010 Audit](../../audits/nullforge/MB-T010/AUDIT_REPORT.md) | MB-T010 audit. | PASS; protocol ready / human trial pending. |
| [MB-T010 Package Review Notes](../../reports/nullforge/MB-T010/PACKAGE_REVIEW_NOTES.md) | Package review notes and authorization carryforward. | Package review PASS; M8 execution authorization block present. |
## Incoming package inputs

These active inputs are external package sources, not repo-local canonical docs in current M0 status. They are listed in plain text and must not be treated as resolved repo links.

```text
<nullforge-incoming-root>\01_extracts\NullForge_M0_Repo_Source_Import_v0_4_Package\tickets\nullforge\ADR-T001-name-platform-stack-engine-adr.md
<nullforge-incoming-root>\01_extracts\NullForge_M0_Repo_Source_Import_v0_4_Package\milestones\nullforge\M0-repo-source-import\MILESTONE_BRIEF.md
<nullforge-incoming-root>\01_extracts\NullForge_M0_Repo_Source_Import_v0_4_Package\milestones\nullforge\M0-repo-source-import\TICKET_QUEUE.md
<nullforge-incoming-root>\01_extracts\NullForge_M0_Repo_Source_Import_v0_4_Package\milestones\nullforge\M0-repo-source-import\HUMAN_GATE_TRIGGERS.md
```

Repo-local paths below are pending or absent in PF-T002 and are intentionally not linked:

```text
tickets/nullforge/ADR-T001-name-platform-stack-engine-adr.md
milestones/nullforge/M0-repo-source-import/MILESTONE_BRIEF.md
milestones/nullforge/M0-repo-source-import/TICKET_QUEUE.md
milestones/nullforge/M0-repo-source-import/HUMAN_GATE_TRIGGERS.md
```

## Design memory

Imported Volume 00-07 files preserve generated planning context and may be used as design memory for later scoped tickets. Design memory does not override current ResearchCore Engine truth and does not authorize implementation by itself.

## Archive

Archive material is memory without authority. PF-T002 does not import an archive folder. Older source packages, old chat logs, superseded prompts, and prior drafts remain outside active repo-local truth unless a later audited ticket explicitly promotes them.

## Quarantine

Quarantine is for unresolved, conflicting, risky, private, or unreviewed material. Quarantined material has no governance power. Raw/full ES.zip contents, private/local data, ES-derived fixtures, broker-live materials, and unresolved identity/platform claims remain gated.

## Prompts

Prompt files are not canonical volume content. PF-T001 did not import package prompt files as standalone source docs, and PF-T002 does not import M0 prompt files into repo paths. Prompt text may describe workflow intent, but it is not active truth unless promoted by a later audited doc.

## Pending downstream docs

| Item | Expected role | Status |
|---|---|---|
| `ADR-T003` | Future scoped decision if later required. | Pending downstream; not created or started. |
| Rust/Cargo setup action or scoped plan change | Historical setup path for making `rustc` and `cargo` visible to a later resume shell. | DA-T003S setup evidence recorded with audit `PASS`; DA-T003-RESUME independently verified Rust/Cargo availability in the restarted PowerShell Codex shell. |
| `DA-T003` resume launch-smoke repair | Human-authorized repair for pnpm 11 build approval and Tauri Windows icon requirement. | Closed by DA-T003-RESUME audit `PASS`; repair files exist under `apps/nullforge-desktop/`; process-level `tauri dev` launch evidence was accepted; no screenshot-level UI proof was captured. |
| `MB-T002` audit/human gate | Fresh independent audit and human closeout decision. | MB-T002 is PASS + human accepted; M1 closed narrowly; M1.5 approved with carryforward; M2 was paused at MB-T002 closeout; later M2 has MB-T004 audit PASS and human acceptance. |
| `M1.5` Full Corpus Expansion + Obsidian Vault Baseline | Planning/context milestone approved with carryforward after MB-T002 PASS and human acceptance. | M1.5 has MB-T003 audit PASS and human gate acceptance; draft corpus remains non-authoritative. |
| `M2` Dataset Studio Fixture + DatasetCapabilityMap Proof | Narrow synthetic fixture/DCM proof milestone. | M2 has MB-T004 audit PASS and human acceptance. |
| `M3` Logic Factory Compiler Proof | Narrow LogicCard/compiler contract, handwritten fixture, dry-run CompiledLogicSpec/TestPlan, controls, and read-only viewer milestone. | M3 has MB-T005 audit PASS and human acceptance; M4 later completed with MB-T006 audit PASS pending human gate. |
| `M4` Visual Replay Proof | Narrow synthetic Visual Replay proof milestone. | Human accepted by MB-T006 gate record. |
| `M5` EvidenceCard Proof | Narrow synthetic EvidenceCard proof milestone. | MB-T007 audit PASS accepted by human gate. |
| `M6` Windows Packaging Spike | Narrow Windows packaging/readiness boundary milestone. | MB-T008 audit PASS accepted by human gate. |
| `M7` MVP Integration | Narrow synthetic MVP integration proof. | Audit PASS; human accepted. |
| `M8` Owner Trial / Validation | Owner-validation protocol milestone. | Protocol ready; human trial pending; owner validation not complete. |
| `M9` Private Alpha | Future downstream milestone if separately authorized. | Paused; package generation, execution, and private alpha not authorized. |
| M0 milestone and ticket queue repo import | Potential future source import or handoff task. | Incoming-package-only; not created or started in DA-T002. |

## M8S Evidence-First Workbench UI Repair artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8S Handoff](milestones/M8S/M8S_HANDOFF.md) | M8S closeout handoff and owner UI review state. | Active M8S source; UI repair only; no packaged executable or product validation claim. |
| [M8S Theme System](milestones/M8S/M8S_THEME_SYSTEM.md) | Theme token and selector implementation summary. | Active M8S source; React/CSS/localStorage only; no dependency or Tauri permission change. |
| [M8S Evidence Matrix](milestones/M8S/M8S_EVIDENCE_MATRIX.md) | M8S proof/non-proof matrix. | Build proof and localhost proof recorded; screenshot visual proof not captured by Codex. |
| [M8S Limitations And Non-Claims](milestones/M8S/M8S_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and non-claims. | Active limitation record. |
| [M8S Owner UI Review Checklist](milestones/M8S/M8S_OWNER_UI_REVIEW_CHECKLIST.md) | Owner visual review checklist for the repaired dev app. | Owner review template only; owner validation results not recorded. |
| [M8S Visual Proof Not Captured](milestones/M8S/VISUAL_PROOF_NOT_CAPTURED.md) | Records why Codex screenshot proof was not captured. | Browser backend unavailable; owner visual review required. |
| [MB-T012 Audit](../../audits/nullforge/MB-T012/AUDIT_REPORT.md) | M8S closeout audit. | PASS. |

## M8T Product-Grade Workbench Shell Navigation artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8T Handoff](milestones/M8T/M8T_HANDOFF.md) | M8T closeout handoff and owner product UI review state. | Active M8T source; UI shell/navigation repair only; no packaged executable or product-validation claim. |
| [M8T Owner UI Review Checklist](milestones/M8T/M8T_OWNER_UI_REVIEW_CHECKLIST.md) | Owner checklist for reviewing navigation, focused pages, production feel, theme, boundaries, and bridge smoke. | Owner review template only; owner validation results not recorded. |
| [M8T Limitations And Non-Claims](milestones/M8T/M8T_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and non-claims. | Active limitation record. |
| [M8T Milestone Brief](../../milestones/M8T-product-grade-ui-shell/MILESTONE_BRIEF.md) | M8T owner feedback and bounded scope. | Milestone source; no broad app build authorization. |
| [M8T Acceptance](../../milestones/M8T-product-grade-ui-shell/ACCEPTANCE.md) | Acceptance criteria for page navigation, theme, boundaries, and build/scan closeout. | Milestone acceptance source. |
| [MB-T013 Audit](../../audits/nullforge/MB-T013/AUDIT_REPORT.md) | M8T closeout audit. | PASS after checks at closeout. |

## M8U Product Content Hygiene + Premium Workbench Polish artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8U Handoff](milestones/M8U/M8U_HANDOFF.md) | M8U closeout handoff and owner premium UI review state. | Active M8U source; UI/content/design polish only; no packaged executable or product-validation claim. |
| [M8U Owner Premium UI Review Checklist](milestones/M8U/M8U_OWNER_PREMIUM_UI_REVIEW_CHECKLIST.md) | Owner checklist for reviewing premium polish, content hygiene, page states, theme, boundaries, and bridge smoke. | Owner review template only; owner validation results not recorded. |
| [M8U Limitations And Non-Claims](milestones/M8U/M8U_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and non-claims. | Active limitation record. |
| [M8U Content Inventory](milestones/M8U/M8U_CONTENT_INVENTORY.md) | M8U content pressure points and repair summary. | Active M8U content hygiene record. |
| [M8U Milestone Brief](../../milestones/M8U-product-content-premium-ui/MILESTONE_BRIEF.md) | M8U owner feedback and bounded scope. | Milestone source; no broad app build authorization. |
| [M8U Acceptance](../../milestones/M8U-product-content-premium-ui/ACCEPTANCE.md) | Acceptance criteria for content hygiene, premium polish, theme, boundaries, build, and return ZIP. | Milestone acceptance source. |
| [MB-T014 Audit](../../audits/nullforge/MB-T014/AUDIT_REPORT.md) | M8U closeout audit. | PASS after checks at closeout. |

## M8V Customer-Facing Product Shell Hardening artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8V Handoff](milestones/M8V/M8V_HANDOFF.md) | M8V closeout handoff and owner customer-grade UI review state. | Active M8V source; product-surface hardening only; no packaged executable or product-validation claim. |
| [M8V Owner Customer-Grade UI Review Checklist](milestones/M8V/M8V_OWNER_CUSTOMER_GRADE_UI_REVIEW_CHECKLIST.md) | Owner checklist for customer-facing shell language, page model, readiness states, theme, and engine-check diagnostics. | Owner review template only; owner validation results not recorded. |
| [M8V Limitations And Non-Claims](milestones/M8V/M8V_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and non-claims. | Active limitation record. |
| [M8V App Copy Scan](milestones/M8V/M8V_APP_COPY_SCAN.md) | Required app-source internal-label and unsafe-claim scan summary. | App-source scan record; no runtime proof beyond build/source checks. |
| [M8V Milestone Brief](../../milestones/M8V-customer-facing-product-shell/MILESTONE_BRIEF.md) | M8V owner feedback and bounded scope. | Milestone source; no functional expansion authorization. |
| [M8V Acceptance](../../milestones/M8V-customer-facing-product-shell/ACCEPTANCE.md) | Acceptance criteria for customer-facing copy, page model, empty states, diagnostics separation, theme, build, scans, and return ZIP. | Milestone acceptance source. |
| [MB-T015 Audit](../../audits/nullforge/MB-T015/AUDIT_REPORT.md) | M8V closeout audit. | PASS after checks at closeout. |


## M8W Visual System Page Surface artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8W Handoff](milestones/M8W/M8W_HANDOFF.md) | M8W closeout handoff and owner visual system review state. | Active M8W source; UI-only visual/page-surface work; no packaged executable or product-validation claim. |
| [M8W Owner Visual System Review Checklist](milestones/M8W/M8W_OWNER_VISUAL_SYSTEM_REVIEW_CHECKLIST.md) | Owner checklist for reviewing the visual system, focused pages, no-fake-data surfaces, theme, and engine check. | Owner review template only; owner validation results not recorded. |
| [M8W Limitations And Non-Claims](milestones/M8W/M8W_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and non-claims. | Active limitation record. |
| [M8W App Copy Scan](milestones/M8W/M8W_APP_COPY_SCAN.md) | Required app-source internal-label, unsafe-claim, and fake-preview content scan summary. | App-source scan record; no runtime proof beyond build/source checks. |
| [M8W Design Direction Summary](milestones/M8W/M8W_DESIGN_DIRECTION_SUMMARY.md) | Records how preview direction was translated without fake data. | Design-memory interpretation record; written specs governed implementation. |
| [M8W Milestone Brief](../../milestones/M8W-visual-system-page-surfaces/MILESTONE_BRIEF.md) | M8W owner feedback, extracted pack context, and bounded scope. | Milestone source; no functional expansion authorization. |
| [M8W Acceptance](../../milestones/M8W-visual-system-page-surfaces/ACCEPTANCE.md) | Acceptance criteria for visual system, page surfaces, theme, scans, build, ZIP, and launch. | Milestone acceptance source. |
| [MB-T016 Audit](../../audits/nullforge/MB-T016/AUDIT_REPORT.md) | M8W closeout audit. | PASS after app-source scans and build. |

## M8X Calm Pro Shell + Brand Restoration + Progressive Disclosure artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8X Source Context And Owner Critique](milestones/M8X/M8X_SOURCE_CONTEXT_AND_OWNER_CRITIQUE.md) | Records owner problem, prompt-as-source-pack handling, missing expected bundle paths, and M8W baseline. | Active M8X source context; does not invent missing screenshots/assets. |
| [M8X Brand And Disclosure Implementation](milestones/M8X/M8X_BRAND_AND_DISCLOSURE_IMPLEMENTATION.md) | Records brand, shell density, and disclosure implementation summary. | Active M8X implementation source; UI-only. |
| [M8X App Copy Scan](milestones/M8X/M8X_APP_COPY_SCAN.md) | Required app-source internal-label, fake-preview, and unsafe-claim scan summary. | App-source scan record; no runtime proof beyond build/source checks. |
| [M8X Owner Calm Pro UI Review Checklist](milestones/M8X/M8X_OWNER_CALM_PRO_UI_REVIEW_CHECKLIST.md) | Owner checklist for reviewing logo, calm density, disclosure, trust boundaries, theme, and engine check. | Owner review template only; owner validation results not recorded. |
| [M8X Evidence Matrix](milestones/M8X/M8X_EVIDENCE_MATRIX.md) | Proof/non-proof matrix for M8X. | UI repair evidence only. |
| [M8X Limitations And Non-Claims](milestones/M8X/M8X_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and non-claims. | Active limitation record. |
| [M8X Handoff](milestones/M8X/M8X_HANDOFF.md) | M8X closeout handoff and owner calm-pro UI review state. | Active M8X source; UI-only repair; no packaged executable or product-validation claim. |
| [MB-T017 Test Results Summary](../../reports/nullforge/MB-T017/TEST_RESULTS_SUMMARY.md) | Build and scan result summary. | PASS after checks at closeout. |
| [MB-T017 Audit](../../audits/nullforge/MB-T017/AUDIT_REPORT.md) | M8X milestone closeout audit. | PASS. |
## M8Y Logo-Gated Premium Shell Rebuild artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8Y Source Context And Rebuild Decision](milestones/M8Y/M8Y_SOURCE_CONTEXT_AND_REBUILD_DECISION.md) | Records extracted pack, preflight, owner logo reference handling, and scaffold rebuild decision. | Active M8Y source context; UI-only rebuild authority. |
| [M8Y Frontend Scaffold Rebuild](milestones/M8Y/M8Y_FRONTEND_SCAFFOLD_REBUILD.md) | Records modular app-local source structure and scope boundaries. | Active M8Y implementation source; no dependency/Tauri/bridge expansion. |
| [M8Y Logo And Brand Integration](milestones/M8Y/M8Y_LOGO_AND_BRAND_INTEGRATION.md) | Records logo restoration approach and limitation. | Active M8Y brand source; app-local SVG/CSS only. |
| [M8Y App Copy Scan](milestones/M8Y/M8Y_APP_COPY_SCAN.md) | Required app-source internal/fake/claim scan summary. | App-source scan record; no runtime proof beyond build/source checks. |
| [M8Y Owner Premium Shell Review Checklist](milestones/M8Y/M8Y_OWNER_PREMIUM_SHELL_REVIEW_CHECKLIST.md) | Owner checklist for reviewing logo, shell, disclosure, operability, and boundaries. | Owner review template only; owner validation results not recorded. |
| [M8Y Evidence Matrix](milestones/M8Y/M8Y_EVIDENCE_MATRIX.md) | Proof/non-proof matrix for M8Y. | UI rebuild evidence only. |
| [M8Y Limitations And Non-Claims](milestones/M8Y/M8Y_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and non-claims. | Active limitation record. |
| [M8Y Handoff](milestones/M8Y/M8Y_HANDOFF.md) | M8Y closeout handoff and owner premium shell review state. | Active M8Y source; UI-only rebuild; no packaged executable or product-validation claim. |
| [MB-T017 M8Y Test Results Summary](../../reports/nullforge/MB-T017/M8Y_TEST_RESULTS_SUMMARY.md) | Build and scan result summary. | PASS after checks at closeout. |
| [MB-T017 M8Y Audit](../../audits/nullforge/MB-T017/M8Y_AUDIT_REPORT.md) | M8Y milestone closeout audit. | PASS. |
## M8Z Clean-Room Premium Frontend Shell Rebuild artifacts

| Source | Purpose | Truth status |
|---|---|---|
| [M8Z Source Context And Owner Rejection](milestones/M8Z/M8Z_SOURCE_CONTEXT_AND_OWNER_REJECTION.md) | Records extracted pack, preflight, and owner rejection context. | Active M8Z source context; UI-only rebuild authority. |
| [M8Z Logo Gate](milestones/M8Z/M8Z_LOGO_GATE.md) | Records owner logo asset path and implementation. | Active M8Z brand source; owner raster displayed directly. |
| [M8Z Clean-Room Frontend Rebuild](milestones/M8Z/M8Z_CLEAN_ROOM_FRONTEND_REBUILD.md) | Records new active source structure and removed old imports. | Active M8Z implementation source; no dependency/Tauri/bridge expansion. |
| [M8Z App Copy Scan](milestones/M8Z/M8Z_APP_COPY_SCAN.md) | Required old-import, internal, fake-data, and unsafe-claim scan summary. | App-source scan record; no runtime proof beyond build/source checks. |
| [M8Z Owner Review Checklist](milestones/M8Z/M8Z_OWNER_REVIEW_CHECKLIST.md) | Owner checklist for reviewing logo, shell, pages, and boundaries. | Owner review template only; owner validation results not recorded. |
| [M8Z Evidence Matrix](milestones/M8Z/M8Z_EVIDENCE_MATRIX.md) | Proof/non-proof matrix for M8Z. | UI rebuild evidence only. |
| [M8Z Limitations And Non-Claims](milestones/M8Z/M8Z_LIMITATIONS_AND_NON_CLAIMS.md) | Carryforward limitations and non-claims. | Active limitation record. |
| [M8Z Handoff](milestones/M8Z/M8Z_HANDOFF.md) | M8Z closeout handoff and owner clean-room UI review state. | Active M8Z source; UI-only rebuild; no packaged executable or product-validation claim. |
| [MB-T018 Test Results Summary](../../reports/nullforge/MB-T018/TEST_RESULTS_SUMMARY.md) | Build and scan result summary. | PASS after checks at closeout. |
| [MB-T018 Audit](../../audits/nullforge/MB-T018/AUDIT_REPORT.md) | M8Z milestone closeout audit. | PASS. |

## M8Z-D6A Docs-Only Design Authority Import

| Source | Purpose | Truth status |
|---|---|---|
| [Design Authority README](design/README.md) | Entry point and inventory for imported D5 design authority. | Active design authority docs/assets import; docs-only; not implementation authority. |
| [Product Identity](design/PRODUCT_IDENTITY.md) | NullForge product identity, design posture, and microcopy. | D5 design authority; future implementation still separately gated. |
| [Information Architecture](design/INFORMATION_ARCHITECTURE.md) | Shell/page hierarchy and Batch A IA. | D5 design authority; no runtime/workspace behavior authorized. |
| [Screen Catalog](design/SCREEN_CATALOG.md) | Screen list and authority states. | D5 design authority; Batch A scope reference only. |
| [Visual Style Board](design/VISUAL_STYLE_BOARD.md) | Obsidian Lab visual direction. | D5 design authority; anchored to approved D4B/D4D references. |
| [Screen Previews](design/SCREEN_PREVIEWS.md) | Batch A screen preview descriptions. | D5 design authority; not screenshot proof of repo implementation. |
| [Design Tokens](design/DESIGN_TOKENS.md) | Token guidance for future scoped UI work. | Design guidance only; no CSS/app code changed by D6A. |
| [Component System](design/COMPONENT_SYSTEM.md) | Component and composition guidance. | Design guidance only; no React/Tauri implementation authorized. |
| [Copy Rulebook](design/COPY_RULEBOOK.md) | Copy and claim-boundary guidance. | Active copy guidance; product/trading/financial validation claims remain forbidden. |
| [Visual QA Rubric](design/VISUAL_QA_RUBRIC.md) | Future visual QA criteria. | Required reference for later UI ticket audits. |
| [Implementation Handoff](design/IMPLEMENTATION_HANDOFF.md) | Future implementation gate and forbidden-scope rules. | Explicitly says D5/D6A is not implementation authority. |
| [Screenshot Review Form](design/SCREENSHOT_REVIEW_FORM.md) | Future screenshot review template. | Template only; no D6A screenshot proof claim. |
| [Human Design Gate](design/HUMAN_DESIGN_GATE.md) | Human visual gate requirements. | Human gate remains required before implementation pass/release claims. |
| [Anti-Pattern Catalog](design/ANTI_PATTERN_CATALOG.md) | Visual and UX failure modes to avoid. | D5 design authority; guides later work. |
| [Screen Preview Review](design/SCREEN_PREVIEW_REVIEW.md) | Review record for current previews. | D5 design review record. |
| [D5 Source Manifest](design/source/MANIFEST.md) | Imported D5 source manifest and source checksums. | Source evidence for D6A import. |
| [D5 SHA256SUMS](design/source/SHA256SUMS.txt) | D5 payload checksums. | Source checksum record; imported payload hashes were verified before copy. |
| [D5 Source Boundary Notes](design/source/SOURCE_AND_BOUNDARY_NOTES.md) | Source notes, remote drift note, and non-authorization. | Active boundary record; includes M8Z return ZIP SHA evidence. |
| [D4B Shell Home Reference](design/assets/design-reference/approved_d4b_shell_home_lab_cockpit.png) | Approved Lab Cockpit / Shell Home visual anchor. | Approved D4B visual authority reference. |
| [D4B Theme Reference](design/assets/design-reference/approved_d4b_theme_reference.jpeg) | Approved D4B theme reference. | Approved D4B visual authority reference. |
| [D4D Workspaces Reference](design/assets/design-reference/approved_d4d_workspaces_theme_matched.png) | Workspaces supporting visual reference. | Good enough for now; future implementation still gated. |
| [D4D Settings Appearance Reference](design/assets/design-reference/approved_d4d_settings_appearance_theme_matched.png) | Settings/Appearance supporting visual reference. | Good enough for now; future implementation still gated. |
| [M8Z-D6A Milestone Brief](milestones/M8Z-D6A/MILESTONE_BRIEF.md) | D6A milestone goal, scope, and non-goals. | Active D6A control doc. |
| [M8Z-D6A Ticket Queue](milestones/M8Z-D6A/TICKET_QUEUE.md) | Serial T001/T002 queue and path boundaries. | Active D6A control doc. |
| [M8Z-D6A Human Gate Triggers](milestones/M8Z-D6A/HUMAN_GATE_TRIGGERS.md) | Stop conditions and forbidden actions. | Active D6A control doc. |
