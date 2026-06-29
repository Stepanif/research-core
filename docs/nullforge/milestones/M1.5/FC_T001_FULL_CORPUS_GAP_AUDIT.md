# FC-T001 Full Corpus Source Baseline And Gap Audit

Date: 2026-06-29

Milestone: `M1.5 - Full Corpus Expansion + Obsidian Vault Baseline`

Status: `M1_5_SOURCE_BASELINE_GAP_AUDIT`

Authority: Repo-local planning artifact. This audit is source/context alignment only and does not authorize M2 implementation.

## Human-Gated Entry Basis

MB-T002 is complete with audit `PASS` and human acceptance:

```text
ACCEPT_MB_T002_AUDIT_PASS
CLOSE_M1_AS_NARROW_DESKTOP_BRIDGE_PROOF
APPROVE_M1_5_WITH_CARRYFORWARD
CONFIRM_M2_REMAINS_PAUSED
CONFIRM_FULL_CORPUS_EXPANSION_IS_ADDITIVE_AND_CROSSWALKED
CONFIRM_OBSIDIAN_VAULT_IS_DESIGN_MEMORY_AND_NAVIGATION_ONLY
```

M1.5 may proceed only as planning/context/source-alignment work. M2 remains paused.

## Current Repo-Local Source Baseline

| Source set | Current status | FC-T001 interpretation |
|---|---|---|
| MB-T002 human gate | `PASS` accepted by human | Lawful M1.5 entry basis. |
| M1 proof boundary | Narrow desktop bridge proof only | Carry forward non-proofs. |
| Imported Volume 00-07 corpus | Present under `docs/nullforge/blueprint/volumes/` | Active inherited planning corpus. |
| Decision ledger | Present | Current accepted source/stack/local-first decisions. |
| Current status/source index | Present | Repo-local truth for current state and navigation. |
| M1 closeout docs | Present | Proof limits and M2 pause remain binding. |

## Existing Imported Corpus Inventory

| Existing volume | Current purpose | Gap posture |
|---|---|---|
| Volume 00 | North Star, doctrine, naming, claims, MVP cutline, anti-goals | Keep and crosswalk. |
| Volume 01 | Workspace, repo, context, source-of-truth, archive, quarantine | Keep and expand into vault/source governance. |
| Volume 02 | Planner/implementor/auditor loop, QA gates, human gates, Codex execution | Keep and split into role-loop plus milestone-batch governance where useful. |
| Volume 03 | Windows Tauri desktop architecture, ResearchCore Engine bridge, sidecar contract, packaging spike | Keep as planning source; preserve M1 non-proof limits. |
| Volume 04 | Dataset Studio, ES intake, fixture policy, DatasetCapabilityMap, timeframe/chart rules | Defer implementation; crosswalk for later M2 only. |
| Volume 05 | Logic Factory, LogicCard lifecycle, compiler/test-plan boundary | Defer implementation; map future proof boundaries. |
| Volume 06 | Visual Replay, Evidence Cards, audit-decision UX, interpretation boundaries | Defer implementation; map future proof boundaries. |
| Volume 07 | Roadmap, milestones, ticket backlog, prompt packs, first execution batch | Keep and update with M1.5/M2 pause boundaries. |

## Target 15-Volume Destination Gap Categories

FC-T001 does not finalize the 15-volume map. It identifies the gap categories FC-T002 and FC-T003 must resolve.

| Gap category | Current coverage | Needed M1.5 treatment |
|---|---|---|
| Doctrine and claims | Strong in Volume 00 and MB-T002 | Keep, crosswalk, and preserve claim limits. |
| Source authority and archive/quarantine | Strong in Volume 01 | Expand for vault and corpus refresh boundaries. |
| Role-loop/milestone batch execution | Strong in Volume 02 plus package references | Split or expand for batch execution and repair rules. |
| Desktop bridge and shell | Present in Volume 03 plus M1 evidence | Crosswalk while preserving non-proofs. |
| Dataset Studio and data licensing | Present but future-facing in Volume 04 | Gate for M2; no data import. |
| Logic Factory | Present but future-facing in Volume 05 | Defer implementation. |
| Visual Replay/EvidenceCard | Present but future-facing in Volume 06 | Defer implementation. |
| Roadmap/ticket model | Present in Volume 07 | Update sequencing around M1.5 and M2 pause. |
| Vault baseline | Underdeveloped in current repo | Expand in VLT tickets. |
| Graphify navigation | Underdeveloped in current repo | Expand in GPH-T001. |
| Full corpus prompt/index map | Partial through package prompts | Expand in FC-T003. |
| Draft expanded candidate docs | Not present | FC-T004 creates non-authoritative drafts. |
| Repo import/source refresh | Partial through PF-T001/PF-T002 and MB-T002 | PF-T003 plans refresh, not import implementation. |
| M1.5 closeout | Not present before this milestone | MB-T003 creates handoff and M2 hold. |
| Release/legal/public claims | Explicitly gated | Keep deferred and unproven. |

## Gap Classification

| Classification | Meaning | FC-T001 result |
|---|---|---|
| `KEEP` | Preserve existing accepted source without rewriting. | Volumes 00-07 remain inherited planning sources. |
| `CROSSWALK` | Map existing material into target destination structure. | Needed for all existing volumes. |
| `EXPAND` | Add missing planning/source material. | Vault, Graphify, full prompt index, import refresh, M1.5 closeout. |
| `SPLIT` | Separate broad source into smaller target volumes/sections. | Role-loop governance and roadmap/prompt-pack material may need split treatment. |
| `DEFER` | Keep future product content out of M1.5 implementation. | Dataset Studio, Logic Factory, Visual Replay, EvidenceCard. |
| `GATED` | Requires future human/audit gate before use as implementation truth. | Data, fixtures, workspace access, sidecar, release, legal/trademark, trading, broker/live, AI. |

## Source Boundary Statements

- Repo-local docs remain current source of truth.
- External package files are workflow inputs until promoted by audited repo artifacts.
- Draft expanded corpus files are non-authoritative candidate drafts until later import and audit.
- The Obsidian vault is design memory/navigation only, not repo truth.
- Graphify is navigation/context aid only, not authority.
- M2 remains paused until M1.5 closes with audit `PASS` and human approval.

## Required Follow-On Work

| Next ticket | Dependency from FC-T001 |
|---|---|
| FC-T002 | Use this gap audit to create the Volume 00-07 to 15-volume crosswalk. |
| FC-T003 | Use crosswalk to define final target map, generation order, and prompt index. |
| FC-T004 | Create draft expanded candidate volume set with non-authoritative headers. |
| VLT-T001/VLT-T002 | Expand vault boundary and scaffold plan from gap categories. |
| GPH-T001 | Expand Graphify boundary from navigation gap. |
| PF-T003 | Plan repo import/source refresh without destructive replacement. |
| MB-T003 | Close M1.5 and keep M2 paused for human gate. |

## Non-Implementation Confirmation

FC-T001 introduces no app code, engine code, tests, schemas, dependencies, Tauri capability, bridge command, sidecar/process behavior, raw/private data, fixtures, external vault mutation, Graphify execution, AI/model behavior, broker/live behavior, release, or M2 implementation.
