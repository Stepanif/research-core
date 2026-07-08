# M1.5 Volume 00-07 To Candidate 15-Volume Crosswalk

Date: 2026-06-29

Status: `M1_5_CANDIDATE_CROSSWALK`

Authority: Repo-local planning/source-alignment artifact. This crosswalk is additive and crosswalked; it does not replace, rename, delete, or silently supersede the imported Volume 00-07 corpus. The candidate 15-volume pattern is not active implementation truth until later audit and human acceptance.

## Entry Boundary

M1.5 is approved with carryforward after MB-T002 audit `PASS` and human acceptance. M2 remains paused. This artifact does not prove or implement Dataset Studio, a general bridge, a packaged sidecar, workspace behavior, artifact production/indexing/file access, data import, Logic Factory, Visual Replay, EvidenceCard, public release, trading validity, financial-advice safety, legal/trademark clearance, or data-license clearance.

## Classification Legend

| Classification | Meaning |
|---|---|
| `KEEP` | Preserve existing source as-is and cite it as inherited planning source. |
| `REPAIR` | Future docs cleanup may clarify the source, without changing product behavior. |
| `EXPAND` | Add missing planning/source material in later M1.5 artifacts. |
| `SPLIT` | Divide an existing broad volume into narrower destination topics. |
| `MERGE` | Combine related source sections into one destination topic. |
| `DEFER` | Keep topic future-facing and out of M1.5 implementation. |
| `SUPERSEDE_WITH_LINK` | Future replacement is permitted only with explicit linkback, audit, and human gate; not used as silent replacement in FC-T002. |

## Candidate 15-Volume Destination Pattern

| Candidate volume | Destination topic | Primary source mapping | Classification |
|---|---|---|---|
| 00 | Doctrine, naming, claims, MVP cutline, anti-goals | Existing Volume 00, MB-T002 gate, M1 handoff | `KEEP` / `MERGE` |
| 01 | Source authority, workspace, archive, quarantine, repo truth | Existing Volume 01, source index, decision ledger | `KEEP` / `EXPAND` |
| 02 | Role loop, QA gates, human gates, audit loop | Existing Volume 02 | `KEEP` / `SPLIT` |
| 03 | Milestone batch execution, prompt packs, repair policy | Existing Volume 02 and Volume 07 | `SPLIT` / `MERGE` / `EXPAND` |
| 04 | Desktop shell and narrow bridge proof boundary | Existing Volume 03, MB-T002 artifacts | `KEEP` / `REPAIR` |
| 05 | Sidecar, packaging, and general bridge future boundary | Existing Volume 03 | `SPLIT` / `DEFER` |
| 06 | Dataset Studio, ES intake, workspace/data boundary | Existing Volume 04 | `DEFER` / `EXPAND` |
| 07 | DatasetCapabilityMap, fixture policy, data-license gates | Existing Volume 04 | `SPLIT` / `DEFER` |
| 08 | Logic Factory and LogicCard lifecycle | Existing Volume 05 | `DEFER` |
| 09 | Compiler contract, generator, null ablation, test-plan bridge | Existing Volume 05 | `SPLIT` / `DEFER` |
| 10 | Visual Replay, Evidence Cards, result interpretation | Existing Volume 06 | `DEFER` |
| 11 | Audit decision UX and evidence review boundaries | Existing Volume 06 and Volume 02 | `SPLIT` / `MERGE` / `DEFER` |
| 12 | Roadmap, milestones, backlog, ticket dependency model | Existing Volume 07 | `KEEP` / `EXPAND` |
| 13 | Obsidian vault baseline, note model, navigation-only rule | Volume 01 plus M1.5 VLT tickets | `EXPAND` |
| 14 | Graphify navigation, source refresh, prompt index, closeout gates | Volume 07 plus M1.5 GPH/PF/MB tickets | `EXPAND` / `MERGE` |

## Existing Volume To Destination Crosswalk

| Existing source | Destination volumes | Classification | Notes |
|---|---|---|---|
| Volume 00 - North Star, doctrine, naming, claims, MVP cutline, anti-goals | 00 | `KEEP` / `MERGE` | Preserved as doctrine baseline. Any future shorter or reorganized doctrine file must link back; no silent replacement. |
| Volume 01 - Workspace, repo, context, source of truth, archive, quarantine | 01, 13, 14 | `KEEP` / `SPLIT` / `EXPAND` | Repo truth remains central. Vault and Graphify inherit navigation/source-boundary rules but do not become authority. |
| Volume 02 - Planner, implementor, auditor loop, QA gates, human gates, Codex execution | 02, 03, 11 | `KEEP` / `SPLIT` / `MERGE` | Role-loop governance remains active planning source. Milestone-batch and evidence-review procedures may be separated for clarity. |
| Volume 03 - Windows Tauri desktop architecture, ResearchCore Engine bridge, sidecar contract, packaging spike | 04, 05 | `KEEP` / `SPLIT` / `DEFER` | M1 proved only the narrow dev bridge shell boundary. General bridge, sidecar, packaging, installer, signing, updater, and release readiness remain non-proofs. |
| Volume 04 - Dataset Studio, ES intake, fixture policy, DatasetCapabilityMap, timeframe/chart rules | 06, 07 | `DEFER` / `SPLIT` | Dataset/data work remains M2-gated. FC-T002 imports no ES.zip content, fixtures, or data-license claims. |
| Volume 05 - Logic Factory, LogicCard lifecycle, compiler contract, generator, null ablation, test-plan bridge | 08, 09 | `DEFER` / `SPLIT` | Future product planning only; no compiler, engine, or bridge implementation. |
| Volume 06 - Visual Replay, Evidence Cards, audit-decision UX, result interpretation boundaries | 10, 11 | `DEFER` / `SPLIT` / `MERGE` | Future UX/evidence planning only; no app behavior or artifact viewer implementation. |
| Volume 07 - Roadmap, milestones, ticket backlog, prompt packs, first execution batch | 03, 12, 14 | `KEEP` / `SPLIT` / `MERGE` / `EXPAND` | Roadmap and prompt-pack material informs M1.5 sequencing; M2 remains paused until M1.5 closeout audit PASS and human approval. |

## Supersession Rule

FC-T002 does not use `SUPERSEDE_WITH_LINK` to replace any current source. It defines the only acceptable future pattern: a later audited artifact may supersede a section only if it links to the prior source, states what is retained or changed, preserves raw/source records, and receives the required human gate when source authority changes.

## Additive Expansion Queue

| Future ticket | Crosswalk dependency |
|---|---|
| FC-T003 | Convert this candidate crosswalk into a generation order and prompt index. |
| FC-T004 | Draft non-authoritative full-corpus candidate volumes from the FC-T003 map. |
| VLT-T001/VLT-T002 | Expand destination volume 13 as vault boundary and scaffold planning. |
| GPH-T001 | Expand destination volume 14 for Graphify navigation boundaries. |
| PF-T003 | Expand destination volume 14 for repo import/source refresh planning. |
| MB-T003 | Close M1.5 and keep M2 paused for human gate. |

## Non-Implementation Boundary

No M2 implementation, Dataset Studio implementation, Tauri/bridge/sidecar/workspace behavior, dependencies, raw/private data, fixtures, ES.zip import, external vault mutation, Graphify execution, app/engine/package/schema/test/CI/release changes, AI/model behavior, broker/live behavior, or public/product/trading/legal/data-license claims are introduced by this crosswalk.
