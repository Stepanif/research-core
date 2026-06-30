# LogicCard Contract

Date: 2026-06-30
Ticket: LF-T001
Status: LF_T001_CONTRACT_SOURCE

## Purpose

A LogicCard is a structured candidate definition for the Logic Factory compiler proof. It turns a research idea into an explicit, reviewable object with hypothesis, data dependency, timing, rules, controls, and provenance fields.

For M3, a LogicCard has draft authority only. It is not runnable, not evidence, not a strategy recommendation, and not a market-edge claim.

## Object Boundary

| Object | M3 authority | Runnable | Evidence |
|---|---|---:|---:|
| Raw idea | Unstructured note only | No | No |
| LogicCard | Structured draft candidate | No | No |
| CompiledLogicSpec | Dry-run compiler output that is legal to bind to a TestPlan fixture | No | No |
| TestPlan fixture | Dry-run bridge object for future engine-run planning | No in M3 | No |
| EvidenceCard | Out of M3 scope | No | No |

M3 proves only an inspectable compiler-contract path. It does not run ResearchCore Engine strategy logic, perform a real backtest, activate generated logic, or promote any output as evidence.

## Lifecycle States

| State | Meaning | May advance when | Must stop when |
|---|---|---|---|
| `DRAFT` | LogicCard is being authored and may be incomplete. | Required fields are present and internally coherent. | Required fields are missing or provenance is unclear. |
| `READY_FOR_REVIEW` | Required fields appear present and the card is ready for human/compiler review. | Timing, data, controls, and provenance pass precompile checks. | Any required field is ambiguous, missing, or unsupported. |
| `READY_FOR_COMPILE` | The card is eligible for dry-run compiler validation. | DatasetCapabilityMap dependencies are supported and no leakage rule is violated. | Dataset capability, timing, or control requirements are unresolved. |
| `COMPILE_HOLD` | The card is not rejected, but a repairable issue blocks compilation. | Missing or ambiguous items are repaired. | Repair would require forbidden data, runtime authority, or scope expansion. |
| `COMPILE_REJECTED` | The card violates a hard rule. | Only a new or materially repaired LogicCard may be reviewed later. | Future-data leakage, forbidden data, unbounded execution, or unsafe provenance is detected. |
| `COMPILED_DRY_RUN_READY` | A future ticket may create a deterministic CompiledLogicSpec dry-run fixture. | LF-T002 and later fixture tickets prove the compiler contract path. | The card is treated as evidence or executable strategy logic. |
| `ARCHIVED` | The card is retained as non-active design memory. | Human or later audited workflow reopens it. | It is used as active proof without re-review. |
| `QUARANTINED` | The card is unsafe for downstream use. | A later human-gated repair explicitly resolves the cause. | Private data, ES-derived data without approval, generated-promotion, or leakage risk remains. |

## Status Labels

| Label | Class | Meaning |
|---|---|---|
| `OK_REQUIRED_FIELDS_PRESENT` | pass-through | Required fields are populated for review. |
| `OK_DATASET_CAPABILITY_REFERENCED` | pass-through | DatasetCapabilityMap dependency is declared. |
| `HOLD_MISSING_REQUIRED_FIELD` | hold | A required field is absent. |
| `HOLD_AMBIGUOUS_TIMING` | hold | Observation, decision, entry, or exit timing is unclear. |
| `HOLD_UNSUPPORTED_DATA_CAPABILITY` | hold | DatasetCapabilityMap does not support a declared dependency. |
| `HOLD_CONTROL_REQUIREMENTS_INCOMPLETE` | hold | Null or ablation requirements are missing or incomplete. |
| `HOLD_PROVENANCE_INCOMPLETE` | hold | Source, author, generated-origin, or review status is unclear. |
| `REJECT_FUTURE_DATA_LEAKAGE` | reject | The card uses data unavailable at the declared decision time. |
| `REJECT_FORBIDDEN_DATA_SOURCE` | reject | The card depends on full ES.zip, private data, or ES-derived fixture material not authorized for repo commit. |
| `REJECT_UNBOUNDED_EXECUTION` | reject | The card requires arbitrary code, shell execution, bridge expansion, sidecar behavior, or engine internals changes. |
| `REJECT_MARKET_CLAIM` | reject | The card claims profitability, market edge, financial advice, public readiness, or product validity. |

## Required Fields

| Section | Field | Required | Purpose |
|---|---|---:|---|
| Identity | `logic_card_id` | Yes | Stable identifier such as `logiccard.m3.synthetic.valid.breakout.v1`. |
| Identity | `version` | Yes | Contract version of this card instance. |
| Identity | `title` | Yes | Human-readable card name. |
| Identity | `lifecycle_state` | Yes | One lifecycle state from this contract. |
| Identity | `status_labels` | Yes | Zero or more labels from this contract. |
| Hypothesis | `hypothesis_statement` | Yes | Plain-language candidate idea. |
| Hypothesis | `expected_behavior` | Yes | What the candidate expects to observe, without profit or advice claims. |
| Data | `dataset_id` | Yes | Dataset or fixture identifier. For M3 this must stay synthetic/authorized. |
| Data | `dataset_manifest_ref` | Yes | Repo-local manifest or source reference. |
| Data | `dataset_capability_map_ref` | Yes | DatasetCapabilityMap artifact used for compile eligibility. |
| Data | `capability_dependencies` | Yes | Required capabilities such as OHLCV bars or timeframe support. |
| Timing | `observation_window` | Yes | Inputs observed before decision time. |
| Timing | `decision_time` | Yes | Moment at which the card would decide. |
| Timing | `entry_time` | Yes | Earliest possible entry timing after decision. |
| Timing | `exit_time_or_rule` | Yes | Exit timing or exit rule. |
| Timing | `no_future_data_rule` | Yes | Explicit statement that future bars, outcomes, or holdout results are unavailable to the signal. |
| Rules | `signal_inputs` | Yes | Declared inputs and transformations. |
| Rules | `entry_rule` | Yes | Candidate entry condition in deterministic prose or structured fixture form. |
| Rules | `exit_rule` | Yes | Candidate exit condition in deterministic prose or structured fixture form. |
| Rules | `risk_controls` | Yes | Bounded risk controls or explicit reason for none in fixture context. |
| Controls | `required_nulls` | Yes | Required null families for later comparison. |
| Controls | `required_ablations` | Yes | Required ablations when the card has multiple components. |
| Test intent | `target_metric` | Yes | Intended evaluation metric, without claiming success. |
| Test intent | `split_policy` | Yes | Train/validation/holdout or fixture split intent. |
| Test intent | `cost_assumptions` | Yes | Explicit cost/slippage assumption or fixture-only placeholder. |
| Provenance | `author_or_source` | Yes | Human/source attribution. |
| Provenance | `generated_origin` | Yes | `NONE`, `HUMAN_AUTHORED`, or quarantined generated-origin descriptor. |
| Provenance | `review_status` | Yes | Review status for compiler input. |
| Provenance | `non_claims` | Yes | Explicit non-claims carried with the card. |

## DatasetCapabilityMap Dependency

A LogicCard may not enter `READY_FOR_COMPILE` unless every declared `capability_dependencies` entry is supported by the referenced DatasetCapabilityMap or is explicitly held with a limitation.

For M3, the only allowed data basis is the previously accepted M2 synthetic fixture/DCM proof path or later M3 handwritten synthetic fixtures. Full ES.zip, private/local data, and ES-derived fixture material remain forbidden.

## Null And Ablation Requirement

Nulls and ablations are required controls, not optional decoration.

- A LogicCard must declare at least one required null family before TestPlan readiness.
- A multi-component LogicCard must declare ablations that remove or neutralize named components.
- Nulls and ablations must preserve no-leakage rules and split boundaries.
- Null and ablation definitions are not evidence by themselves.

## Generated Logic Boundary

Generated LogicCards or generated variants, if authorized in a later milestone, must remain quarantined until human review, compiler checks, DatasetCapabilityMap compatibility, required controls, TestPlan binding, run artifacts, EvidenceCard creation, and audit. LF-T001 does not authorize AI/model activation or generator execution.

## Non-Claims

A LogicCard does not prove:

- market edge, profitability, or strategy validity;
- financial advice safety;
- real ResearchCore Engine execution;
- real backtest behavior;
- product readiness or public release readiness;
- legal, trademark, or data-license clearance;
- full ES.zip support;
- private-data handling;
- Tauri permission, bridge, sidecar, or workspace behavior;
- Visual Replay, EvidenceCard, or M4 readiness.

Compile eligibility means only that a card is legal to test in a future scoped workflow. It is not evidence and must not be promoted as a claim.
