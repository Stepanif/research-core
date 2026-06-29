# NullForge Vault Baseline Scaffold Plan

Date: 2026-06-29

Status: `M1_5_VAULT_SCAFFOLD_PLAN`

Authority: Repo-local planning/source-alignment artifact. This plan does not create or mutate an external Obsidian vault folder.

## Purpose

Define a future local vault baseline scaffold that a later human-approved setup ticket may create. Until that future gate exists, this document is planning only.

## Planned Scaffold

| Planned folder | Purpose | Authority limit |
|---|---|---|
| `00_Index/` | Human entry points and dashboards. | Links only, not repo truth. |
| `01_Decisions/` | Decision summaries with repo links. | Summaries only. |
| `02_Milestones/` | Milestone handoff navigation. | Not current-status authority. |
| `03_Source_Crosswalks/` | Source maps and crosswalk notes. | Not source replacement. |
| `04_Domain_Notes/` | Domain design memory. | Not implementation truth. |
| `05_Graphify/` | Graphify navigation notes. | Graphify remains navigation only. |
| `99_Quarantine/` | Unaccepted material pending repo review. | Not authoritative. |

## Setup Gate

Actual vault folder creation is deferred. A later setup ticket must specify the local path, human approval, safety checks, forbidden files, and rollback instructions before any filesystem mutation occurs.

## Prohibitions

The vault scaffold must not include raw/private data, secrets, credentials, API keys, ES.zip contents, generated fixtures, active source replacement, current-status authority, legal/trademark/data-license clearance claims, or trading/financial-advice claims.

## M2 Boundary

M2 remains paused. This scaffold plan starts no Dataset Studio, bridge expansion, sidecar packaging, workspace behavior, artifact production/indexing/file access, Graphify execution, AI/model behavior, broker/live behavior, or release work.
