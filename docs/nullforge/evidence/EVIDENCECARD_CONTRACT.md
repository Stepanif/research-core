# EvidenceCard Contract

Date: 2026-07-01
Ticket: EC-T001
Milestone: M5 - EvidenceCard Proof
Status: EC_T001_CONTRACT_SOURCE

## Purpose

An EvidenceCard is a structured audit card for summarizing what a bounded research proof claims, what artifacts support the summary, what controls are present or missing, and what decision state is allowed.

For M5, EvidenceCard authority is synthetic and repo-local only. It is not a marketing card, not a trading recommendation, not market-edge proof, not financial advice, not a real ResearchCore Engine run, not a real backtest, and not product or release readiness proof.

## Object Boundary

| Object | M5 authority | Runnable | Evidence claim |
|---|---|---:|---|
| DatasetCapabilityMap reference | Prior M2 synthetic fixture support record | No | Dataset shape only |
| LogicCard / CompiledLogicSpec / TestPlan reference | Prior M3 dry-run compiler proof reference | No | Candidate/test intent only |
| Visual Replay reference | Prior M4 explanatory replay fixture reference | No | Example explanation only |
| EvidenceCard | Synthetic audit summary and decision support | No | Bounded audit summary only |
| M6 package/release artifact | Out of M5 scope | No | No |

EvidenceCards may summarize artifact availability and limitations. They must not convert synthetic fixture availability into real aggregate evidence, market edge, strategy validity, or advice.

## Required Field Groups

| Group | Required fields | Purpose |
|---|---|---|
| Identity | `evidence_card_id`, `schema_version`, `title`, `created_at`, `milestone`, `ticket_ref` | Stable card identity and provenance. |
| Candidate | `candidate_id`, `candidate_title`, `logic_card_ref`, `compiled_spec_ref`, `test_plan_ref`, `candidate_status` | Links the card to M3 candidate/test-intent artifacts without claiming execution. |
| Dataset | `dataset_id`, `dataset_manifest_ref`, `dataset_capability_map_ref`, `dataset_scope`, `data_boundary` | States synthetic data basis and excludes ES.zip, private/raw data, and ES-derived fixtures. |
| Test | `test_intent`, `run_artifact_refs`, `execution_status`, `known_missing_artifacts`, `sample_size` | Describes intended or placeholder run evidence and must mark missing/non-run artifacts explicitly. |
| Metrics | `primary_metric`, `secondary_metrics`, `metric_status`, `metric_limitations` | Shows metric fields while blocking promotion when metrics are placeholder, missing, or synthetic-only. |
| Nulls and baselines | `baseline_refs`, `null_refs`, `null_status`, `baseline_status`, `missing_control_notes` | Makes required control evidence visible or explicitly deferred. |
| Ablations | `ablation_refs`, `ablation_status`, `component_coverage`, `missing_ablation_notes` | Shows whether component-removal checks exist. |
| Replay links | `visual_replay_refs`, `replay_scope`, `replay_limitations` | Links explanatory M4 replay artifacts without treating replay as aggregate evidence. |
| Failures and limitations | `failure_modes`, `limitation_refs`, `non_claims`, `forbidden_claims` | Records why the card cannot be used for advice, edge, release, or product claims. |
| Audit and decision | `audit_status`, `decision_state`, `decision_rationale`, `allowed_next_actions`, `blocked_actions`, `human_gate_required` | Controls downstream interpretation and requires human gates for promotion. |
| Source artifacts | `source_artifacts`, `source_artifact_status`, `traceability_notes` | Lists repo-local artifacts used by the card and their authority class. |

## Status Vocabulary

| Status | Meaning | Gate behavior |
|---|---|---|
| `DRAFT` | Card is incomplete or under authoring. | No promotion; repair or continue authoring only. |
| `READY_FOR_AUDIT` | Required groups are present for audit review. | May be audited; no evidence promotion. |
| `AUDIT_PASS_SYNTHETIC` | Synthetic M5 card satisfies contract checks. | May support M5 closeout only; not M6 execution. |
| `AUDIT_HOLD_REPAIRABLE` | Missing or ambiguous evidence blocks pass but appears repairable. | Repair required before pass. |
| `AUDIT_REJECT` | Hard boundary violation or unsupported claim detected. | Must not promote; archive, quarantine, or replace. |
| `QUARANTINED` | Data, provenance, leakage, or claim safety is unsafe. | Stop downstream use until a later human-gated repair. |
| `ARCHIVED` | Retained as inactive history. | Not active proof unless reopened by later audited work. |

## Decision States

| Decision state | Meaning | Required gates |
|---|---|---|
| `CONTINUE_TESTING` | Evidence is insufficient but safe to continue scoped testing. | Missing controls and limitations must be visible. |
| `PROMOTE_FOR_NEXT_TEST` | Card may move to the next test-design step, not to market or release claims. | Null/baseline/ablation status must not be missing or unsafe. |
| `REPAIR_REQUIRED` | Contract gaps or ambiguous traceability require repair. | Repair plan and audit required. |
| `ARCHIVE` | Card is retained as non-active history. | No active claim. |
| `QUARANTINE` | Card is unsafe due to data/provenance/claim risk. | Human gate required to reopen. |
| `KILL` | Candidate should not continue. | Must record rationale and non-claims. |

`PROMOTE_FOR_NEXT_TEST` is blocked if nulls, baselines, ablations, sample size, source artifacts, audit status, or data boundary are missing, unsafe, or marked placeholder-only.

## Traceability Requirements

Each EvidenceCard must list source artifacts with explicit authority status:

- M2 synthetic DatasetCapabilityMap references may support dataset-shape traceability only.
- M3 LogicCard, CompiledLogicSpec, TestPlan, and required-control fixtures may support candidate/test-intent traceability only.
- M4 Visual Replay references may support explanatory example traceability only.
- Declared run-artifact placeholders must be marked as placeholders unless a later audited ticket creates real run artifacts.

## Required Non-Claim Copy

Every EvidenceCard must state:

- This card is audit-decision support, not marketing copy.
- This card is not market-edge proof.
- This card is not financial advice.
- This card is not a real ResearchCore Engine run.
- This card is not a real backtest.
- Synthetic fixtures are not real ES.zip, ES-derived, private, or raw data.
- Visual Replay is explanatory and not aggregate evidence.
- M6, release, export, sharing, broker/live, and public claims remain unauthorized.

## Forbidden Conditions

An EvidenceCard must enter `AUDIT_REJECT` or `QUARANTINED` if it:

- claims profitability, market edge, financial advice, product readiness, release readiness, or public validity;
- uses ES.zip, ES-derived fixtures, private/raw data, broker/live data, or unauthorized workspace data;
- depends on unapproved engine execution, bridge expansion, sidecar behavior, Tauri permission expansion, dependency changes, AI/model activation, or release tooling;
- hides missing nulls, baselines, ablations, sample size, source artifacts, limitations, or audit status;
- treats Visual Replay as aggregate evidence or exact intrabar truth beyond synthetic assumptions.

## M5 Status

EC-T001 creates the contract only. It does not create an EvidenceCard fixture, run validation, change app code, execute ResearchCore Engine behavior, or start M6.
