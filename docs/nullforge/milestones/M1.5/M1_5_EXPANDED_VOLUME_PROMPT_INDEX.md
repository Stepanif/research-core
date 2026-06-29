# M1.5 Expanded Volume Prompt Index

Date: 2026-06-29

Status: `M1_5_PROMPT_INDEX_NON_AUTHORITATIVE`

Authority: Drafting index only. These prompts are not source truth, not product requirements, not implementation instructions, and not authorization to start M2.

## Prompt Rules

- Prompts must generate candidate docs only under the FC-T004 draft area.
- Every generated candidate must carry `DRAFT_CANDIDATE_NON_AUTHORITATIVE`.
- Prompts must preserve links to imported Volume 00-07, FC-T001, FC-T002, and FC-T003.
- Prompts must not ask for code, dependencies, data import, filesystem access, Tauri capability changes, sidecar/process behavior, Graphify execution, or release claims.
- M2 remains paused.

## Prompt Index

| Candidate volume | Draft prompt intent | Required source basis | Must forbid |
|---|---|---|---|
| 00 | Restate doctrine, naming, claims, MVP cutline, and anti-goals. | Volume 00; MB-T002; M1 handoff | Product/release/trading/legal/data-license claims. |
| 01 | Expand source authority, workspace, archive, quarantine, and repo truth rules. | Volume 01; source index; decision ledger | Source replacement and external workspace mutation. |
| 02 | Clarify role loop, QA gates, human gates, and audit loop. | Volume 02 | Self-grading and audit bypass. |
| 03 | Define milestone batch execution, prompt packs, and repair policy. | Volume 02; Volume 07; launcher package | Treating package prompts as repo truth. |
| 04 | Preserve desktop shell and narrow bridge proof boundary. | Volume 03; MB-T002 evidence | General bridge, sidecar, package, installer, updater, or release proof claims. |
| 05 | Bound future sidecar, packaging, and general bridge work. | Volume 03 | Sidecar/process implementation or Tauri permission changes. |
| 06 | Bound Dataset Studio, ES intake, and workspace/data behavior. | Volume 04 | ES.zip import, raw/private data access, or workspace mutation. |
| 07 | Bound DatasetCapabilityMap, fixtures, and data-license gates. | Volume 04 | Fixture generation or legal/data-license validation claims. |
| 08 | Bound Logic Factory and LogicCard lifecycle. | Volume 05 | Engine/compiler/product implementation. |
| 09 | Bound compiler contract, generator, null ablation, and test-plan bridge. | Volume 05 | Test/runtime bridge implementation. |
| 10 | Bound Visual Replay, Evidence Cards, and interpretation. | Volume 06 | UI/runtime/evidence viewer implementation. |
| 11 | Bound audit decision UX and evidence review. | Volume 06; Volume 02 | UX implementation or release-readiness claims. |
| 12 | Update roadmap, milestones, backlog, and dependencies. | Volume 07; M1.5 queue | Starting M2 before M1.5 audit PASS and human approval. |
| 13 | Draft vault baseline, note model, and navigation-only rule. | Volume 01; VLT tickets | Treating vault as repo truth or mutating external vault storage. |
| 14 | Draft Graphify navigation, source refresh, prompt index, and closeout gates. | Volume 07; GPH/PF/MB tickets | Treating Graphify as authority or running Graphify. |

## FC-T004 Hand-Off

FC-T004 may use this index to create non-authoritative draft candidate volume files. FC-T004 must not promote those drafts to active source truth and must not modify implementation, data, app, engine, schema, test, dependency, CI, release, vault runtime, or Graphify runtime paths.
