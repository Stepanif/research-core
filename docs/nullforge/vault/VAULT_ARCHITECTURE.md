# NullForge Vault Architecture

Date: 2026-06-29

Status: `M1_5_VAULT_ARCHITECTURE_PLAN`

Authority: Repo-local planning/source-alignment artifact. This is an architecture plan for a future vault baseline; it does not create or mutate an external Obsidian vault.

## Architecture Intent

The vault is a local design-memory and navigation layer that can help a human browse decisions, source links, draft ideas, ticket outcomes, and domain concepts. It must remain downstream of repo truth.

## Planned Logical Areas

| Area | Purpose | Authority limit |
|---|---|---|
| `00_Index` | Human navigation entry points. | Links only; repo remains truth. |
| `01_Decisions` | Summaries of accepted decisions with repo links. | Summaries are not decision authority. |
| `02_Milestones` | Milestone maps and handoff navigation. | Not current-status authority. |
| `03_Source_Crosswalks` | Human-friendly source maps. | Not source replacement. |
| `04_Domain_Notes` | Design-memory notes for future domain planning. | Not implementation truth. |
| `05_Graphify` | Pointers to navigation graphs or graph refresh notes. | Graphify remains navigation only. |
| `99_Quarantine` | Unaccepted or unclear material pending repo review. | Not authoritative. |

## Repo/Vault Sync Model

1. Repo artifacts are created and audited first.
2. Vault notes may summarize or link to accepted repo artifacts.
3. Vault notes must not become current-status authority.
4. Any vault-originated idea must return through a repo ticket, audit, and human gate before it can become repo truth.

## Workspace And Data Boundary

The vault must not contain raw/private data, ES.zip content, generated fixtures, secrets, credentials, workspace file snapshots, broker/live details, or external data-license assertions.

## Graphify Boundary

Graphify may consume repo docs or generated metadata in a future approved process, but Graphify output remains navigation/context aid only. This architecture doc does not run Graphify.

## M2 Boundary

M2 remains paused. Vault architecture planning does not start Dataset Studio, bridge expansion, sidecar packaging, workspace behavior, artifact production/indexing/file access, Logic Factory, Visual Replay, EvidenceCard, AI behavior, broker/live behavior, or release work.
