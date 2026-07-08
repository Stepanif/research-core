# M1.5 Full 15-Volume Corpus Map

Date: 2026-06-29

Status: `M1_5_CANDIDATE_FULL_CORPUS_MAP`

Authority: Repo-local planning/source-alignment artifact. This map is additive and crosswalked from the imported Volume 00-07 corpus. It does not replace current repo truth, does not promote draft content to active source, and does not authorize M2 implementation.

## Authority Header Required For Future Drafts

Every FC-T004 draft candidate volume must include an authority header with:

- status: `DRAFT_CANDIDATE_NON_AUTHORITATIVE`;
- source basis: imported Volume 00-07, FC-T001 gap audit, FC-T002 crosswalk, and this FC-T003 map;
- rule: repo source of truth remains current accepted docs until a later audit and human gate;
- boundary: vault is design memory/navigation only and Graphify is navigation only;
- M2 status: paused.

## Generation And Import Order

| Order | Candidate volume | Reason |
|---:|---|---|
| 1 | 00 Doctrine, naming, claims, MVP cutline, anti-goals | Sets claim boundaries before later drafts. |
| 2 | 01 Source authority, workspace, archive, quarantine, repo truth | Establishes source-of-truth and quarantine rules. |
| 3 | 02 Role loop, QA gates, human gates, audit loop | Defines governance before batch execution. |
| 4 | 03 Milestone batch execution, prompt packs, repair policy | Applies governance to ticket loops. |
| 5 | 04 Desktop shell and narrow bridge proof boundary | Preserves M1 proof and non-proof limits. |
| 6 | 05 Sidecar, packaging, and general bridge future boundary | Keeps future bridge/sidecar work deferred. |
| 7 | 06 Dataset Studio, ES intake, workspace/data boundary | Maps M2-gated data work without implementation. |
| 8 | 07 DatasetCapabilityMap, fixture policy, data-license gates | Makes data-license/fixture limits explicit. |
| 9 | 08 Logic Factory and LogicCard lifecycle | Maps future logic planning. |
| 10 | 09 Compiler contract, generator, null ablation, test-plan bridge | Maps future proof machinery without building it. |
| 11 | 10 Visual Replay, Evidence Cards, result interpretation | Maps future evidence UX. |
| 12 | 11 Audit decision UX and evidence review boundaries | Connects role loop to future UX boundaries. |
| 13 | 12 Roadmap, milestones, backlog, ticket dependency model | Updates sequencing after subject domains are bounded. |
| 14 | 13 Obsidian vault baseline, note model, navigation-only rule | Adds vault boundary after source rules exist. |
| 15 | 14 Graphify navigation, source refresh, prompt index, closeout gates | Adds navigation/source-refresh/closeout plan last. |

## Destination Map

| Candidate volume | Working title | Source mappings | Authority posture |
|---|---|---|---|
| 00 | Doctrine, Naming, Claims, MVP Cutline, Anti-Goals | Volume 00; MB-T002 decision; M1 handoff | Preserve and restate accepted claim limits. |
| 01 | Source Authority, Workspace, Archive, Quarantine, Repo Truth | Volume 01; source index; decision ledger | Preserve repo truth and archive/quarantine boundaries. |
| 02 | Role Loop, QA Gates, Human Gates, Audit Loop | Volume 02 | Preserve and clarify no-role-grades-own-work loop. |
| 03 | Milestone Batch Execution, Prompt Packs, Repair Policy | Volume 02; Volume 07; M1.5 launcher | Planning only; package prompts are not truth. |
| 04 | Desktop Shell And Narrow Bridge Proof Boundary | Volume 03; MB-T002 reports/audits | M1 proof only; no general bridge claim. |
| 05 | Sidecar, Packaging, And General Bridge Future Boundary | Volume 03 | Deferred future planning; no sidecar/process behavior. |
| 06 | Dataset Studio, ES Intake, Workspace/Data Boundary | Volume 04 | M2-gated; no ES.zip import or workspace access. |
| 07 | DatasetCapabilityMap, Fixture Policy, Data-License Gates | Volume 04 | M2-gated; no fixtures or data-license validation claim. |
| 08 | Logic Factory And LogicCard Lifecycle | Volume 05 | Future-facing; no product behavior. |
| 09 | Compiler Contract, Generator, Null Ablation, Test-Plan Bridge | Volume 05 | Future-facing; no engine/compiler implementation. |
| 10 | Visual Replay, Evidence Cards, Result Interpretation | Volume 06 | Future-facing; no app UX implementation. |
| 11 | Audit Decision UX And Evidence Review Boundaries | Volume 06; Volume 02 | Future-facing; no evidence viewer runtime. |
| 12 | Roadmap, Milestones, Backlog, Ticket Dependency Model | Volume 07 | Planning roadmap only; M2 remains paused. |
| 13 | Obsidian Vault Baseline, Note Model, Navigation-Only Rule | Volume 01; VLT tickets | Vault design memory/navigation only, not repo truth. |
| 14 | Graphify Navigation, Source Refresh, Prompt Index, Closeout Gates | Volume 07; GPH/PF/MB tickets | Graphify navigation only; source refresh additive and audited. |

## Import Rule

Future imports from draft candidate volumes must be additive and crosswalked. They must preserve links to the imported Volume 00-07 source and the FC-T002 crosswalk. Any source-of-truth replacement requires audit and human approval.

## Non-Implementation Confirmation

No M2 implementation, Dataset Studio implementation, Tauri/bridge/sidecar/workspace behavior, dependencies, raw/private data, fixtures, ES.zip import, external vault mutation, Graphify execution, app/engine/package/schema/test/CI/release changes, AI/model behavior, broker/live behavior, or public/product/trading/legal/data-license claims are introduced.
