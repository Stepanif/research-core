# Compiler Validation Contract

Date: 2026-06-30
Ticket: LF-T002
Status: LF_T002_CONTRACT_SOURCE

## Purpose

The Logic Factory compiler is a gatekeeper. It checks whether a LogicCard is explicit, causally valid, compatible with declared dataset capabilities, and ready to become a deterministic dry-run CompiledLogicSpec fixture in a later M3 ticket.

The compiler is not a profitability engine, evidence generator, AI/model generator, strategy runner, backtest runner, ResearchCore Engine adapter, bridge command, sidecar, or public-release claim.

## Inputs

| Input | Required | Boundary |
|---|---:|---|
| LogicCard | Yes | Must follow `docs/nullforge/logic/LOGICCARD_CONTRACT.md`. |
| Dataset manifest reference | Yes | For M3, must point to synthetic or otherwise explicitly authorized repo-local fixture metadata only. |
| DatasetCapabilityMap reference | Yes | Must point to accepted docs-local capability evidence. |
| Compiler contract version | Yes | This document's status/version for deterministic interpretation. |
| Control declarations | Yes | Required nulls and ablations from the LogicCard. |
| Test intent | Yes | Target metric, split policy, and cost assumptions without performance claims. |

Full ES.zip, private/local data, ES-derived fixture material without human license-safety approval, arbitrary scripts, external models, bridge commands, sidecars, and ResearchCore Engine internals are not compiler inputs for M3.

## Outputs

| Output | Meaning | Evidence status |
|---|---|---|
| `COMPILE_PASS` | The LogicCard satisfies the validation contract and may be transformed into a deterministic dry-run CompiledLogicSpec fixture by a later scoped ticket. | Not evidence. |
| `COMPILE_HOLD` | A repairable or ambiguous issue blocks compilation. | Not evidence. |
| `COMPILE_REJECT` | A hard safety, causality, provenance, data, execution, or claim violation blocks compilation. | Not evidence. |

Any future CompiledLogicSpec fixture must carry compiler version, parent LogicCard id, DatasetCapabilityMap reference, warnings, non-claims, and failure history. A compile pass never proves market edge, profitability, strategy validity, financial advice safety, product readiness, or public release readiness.

## Result Semantics

| Result | Use when | May proceed to | Must not proceed to |
|---|---|---|---|
| `COMPILE_PASS` | All required checks pass with no blocking failure and any warnings are explicitly carried forward. | Dry-run CompiledLogicSpec fixture generation in LF-T004. | Evidence promotion, real engine run, backtest, public claim, M4. |
| `COMPILE_HOLD` | The issue is incomplete, ambiguous, or repairable without forbidden scope. | Human or later ticket repair. | TestPlan readiness, engine run, evidence claim. |
| `COMPILE_REJECT` | The issue is unsafe, causally invalid, forbidden, or requires scope expansion. | Archive, quarantine, or new human-gated repair. | Compile output, TestPlan readiness, engine run, evidence claim. |

## Validation Checks

| Check | PASS condition | HOLD condition | REJECT condition |
|---|---|---|---|
| Required fields | Every LF-T001 required field is present. | A field is missing or unclear. | Missing field hides unsafe provenance or forbidden execution. |
| Hypothesis testability | Hypothesis is explicit and falsifiable. | Hypothesis is ambiguous. | Hypothesis is a market/profit/advice claim. |
| Dataset binding | Dataset id, manifest, and DatasetCapabilityMap are declared. | Binding is incomplete. | Binding points to full ES.zip, private data, unauthorized ES-derived data, or unknown provenance. |
| Dataset capability | Required capabilities are supported or explicitly limited. | Capability is `APPROXIMATE`, `AMBIGUOUS`, or `REQUIRES_CONFIRMATION` and needs a warning or repair. | Capability is `NO` or `QUARANTINE` for a hard requirement. |
| Known-at timing | Every signal input is known at or before decision time. | Timing is unclear. | Any feature uses future bars, outcomes, targets, or holdout information. |
| Execution timing | Entry cannot occur before the decision information exists. | Entry/exit timing is ambiguous. | Entry requires impossible same-bar or pre-signal execution. |
| Transform causality | Windows, scalers, thresholds, and labels use trailing or train-only information. | Transform scope is underspecified. | Centered windows, full-sample scalers, future quantiles, or target-as-feature behavior appears. |
| Intrabar ambiguity | OHLC ambiguity has an explicit conservative or held policy. | SL/TP first-hit path is unknowable from available data. | Candidate claims path certainty not present in DatasetCapabilityMap. |
| Controls | Required nulls and ablations are declared. | Null or ablation policy is incomplete. | Controls are bypassed to claim validity. |
| Provenance | Human/source/generated-origin and review status are explicit. | Provenance is incomplete. | Generated output is unreviewed but treated as approved or evidentiary. |
| Execution authority | Candidate stays within dry-run compiler contract. | TestPlan fields are incomplete. | Arbitrary shell, bridge expansion, sidecar, dependency, or engine-internal change is required. |

## No-Leakage Timing Rules

Each LogicCard must be interpretable as a timeline:

```text
observation_window -> signal_time -> decision_time -> entry_time -> exit_time_or_rule
```

The compiler must enforce:

- `known_at` for every signal input is less than or equal to `decision_time`.
- `signal_time` is less than or equal to `decision_time`.
- `entry_time` is strictly after the information needed for `decision_time`.
- `exit_time_or_rule` may use only information available after entry and according to the declared rule.
- train/validation/holdout boundaries are respected.
- holdout outcomes must not shape signals, thresholds, controls, or repairs.
- next-bar return, full-sample threshold, centered window, target-as-feature, MFE/MAE-derived entry, and impossible execution-time behavior are rejected.

## DatasetCapabilityMap Dependency Rules

| DatasetCapabilityMap status | Compiler action |
|---|---|
| `YES` | May pass if all other checks pass. |
| `APPROXIMATE` | May pass only with explicit warning and limitation carried forward, or hold if approximation affects the candidate's core requirement. |
| `REQUIRES_CONFIRMATION` | Hold until confirmed by a later audited source. |
| `AMBIGUOUS` | Hold unless the candidate removes the dependency or states a conservative policy accepted by later audit. |
| `NO` | Reject when the candidate requires the capability; hold only if the dependency can be removed without changing the candidate identity. |
| `QUARANTINE` | Reject and quarantine downstream use. |

M3 may reference the accepted M2 synthetic DatasetCapabilityMap, but it must not infer real market capability, tick support, bid/ask/order-book support, trading validity, private-data handling, or full ES.zip support.

## Failure Codes

| Code | Result | Meaning | Repair route |
|---|---|---|---|
| `MISSING_REQUIRED_FIELD` | HOLD | LogicCard lacks an LF-T001 required field. | Fill the field or archive the card. |
| `AMBIGUOUS_HYPOTHESIS` | HOLD | Hypothesis is not testable. | Rewrite as falsifiable test intent. |
| `MISSING_DATASET_BINDING` | HOLD | Dataset id, manifest, or DatasetCapabilityMap is absent. | Bind accepted synthetic/authorized source. |
| `UNSUPPORTED_DATA_CAPABILITY` | HOLD/REJECT | DatasetCapabilityMap does not support a requested capability. | Remove dependency, change dataset, or stop if core requirement fails. |
| `TIMEZONE_OR_SESSION_UNCONFIRMED` | HOLD | Timezone/session assumptions affect timing but are unconfirmed. | Confirm or remove dependency. |
| `FUTURE_LOOKING_INPUT` | REJECT | Signal uses data unavailable at decision time. | Redesign signal. |
| `TARGET_AS_FEATURE` | REJECT | Target/label/outcome is used as an input. | Remove target from inputs. |
| `CENTERED_WINDOW` | REJECT | Transform uses future bars through centered window. | Use trailing-only transform. |
| `FULL_SAMPLE_SCALER` | REJECT | Threshold/scaler uses full sample or holdout. | Use train-only/trailing rule. |
| `IMPOSSIBLE_ENTRY_TIME` | REJECT | Entry precedes known signal information. | Change timing rule. |
| `AMBIGUOUS_INTRABAR_PATH` | HOLD | Available bars cannot determine first-hit path. | Add conservative policy or supported lower-timeframe evidence. |
| `NO_NULL_POLICY` | HOLD | Required null/control declarations are absent. | Add null family. |
| `NO_ABLATION_POLICY` | HOLD | Multi-component card lacks ablations. | Add named ablations. |
| `GENERATED_UNREVIEWED` | HOLD | Generated candidate lacks human review. | Quarantine until reviewed by later authorized workflow. |
| `PROVENANCE_MISSING` | HOLD | Source or review status is absent. | Record provenance or quarantine. |
| `ARBITRARY_EXECUTION_REQUIRED` | REJECT | Candidate requires shell, bridge expansion, sidecar, dependency, or engine-internal change. | Stop and trigger human gate. |
| `FORBIDDEN_DATA_SOURCE` | REJECT | Candidate depends on full ES.zip, private data, or unauthorized ES-derived rows. | Stop and trigger human gate. |
| `MARKET_CLAIM_PRESENT` | REJECT | Candidate claims edge, profit, advice, public readiness, or product validity. | Remove claim and re-review. |
| `TESTPLAN_INCOMPLETE` | HOLD | Future CompiledLogicSpec cannot bind to a dry-run TestPlan fixture. | Complete TestPlan fields in a later scoped ticket. |

## Non-Claims

This compiler validation contract does not prove or authorize:

- runtime compiler implementation;
- ResearchCore Engine strategy execution;
- real backtests or live trading;
- AI/model activation or generator execution;
- generated logic promotion;
- market edge, profitability, or financial advice;
- full ES.zip import or private-data handling;
- ES-derived fixture commit;
- Tauri permission, bridge, sidecar, or dependency expansion;
- EvidenceCard, Visual Replay, M4 package generation, or M4 implementation.
