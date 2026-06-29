# NullForge Vault Authority Boundary

Date: 2026-06-29

Status: `M1_5_VAULT_BOUNDARY`

Authority: Repo-local planning/source-alignment artifact. This document defines the vault rule; it is not an external Obsidian vault and does not create or mutate one.

## Core Rule

The NullForge vault is design memory/navigation only. It is not repo truth, not current-status authority, not release authority, not evidence authority, and not implementation authority.

## Authority Lanes

| Lane | Authority |
|---|---|
| Repo docs and committed artifacts | Source of truth after audit/human gates. |
| `docs/nullforge/CURRENT_STATUS.md` | Current status authority inside the repo. |
| `docs/nullforge/SOURCE_INDEX.md` | Repo-managed navigation index. |
| Vault notes | Design memory, associative notes, and navigation aids only. |
| Graphify | Navigation/context graph only, not authority. |
| Chat and package prompts | Scratch/workflow inputs until promoted by repo artifacts. |
| External workspace/data folders | Not authority unless explicitly imported through a future gated process. |

## Vault Prohibitions

Vault docs and future vault notes must not contain:

- raw/private data;
- secrets, tokens, credentials, or API keys;
- current-status authority;
- source-of-truth replacement;
- legal/trademark/data-license clearance claims;
- trading validity or financial-advice safety claims;
- implementation instructions that bypass repo tickets, audit, or human gates.

## Promotion Rule

Vault material may inform future repo work only through an audited repo artifact that cites the source, preserves links, states whether it is additive or superseding, and receives any required human gate. Vault possession or links are not authorization.

## M1.5 And M2 Boundary

M1.5 may define vault boundaries and scaffold plans only. M2 remains paused until M1.5 closes with audit PASS and human approval.

## Non-Implementation Confirmation

No implementation code, runtime behavior, external vault mutation, Tauri/bridge/sidecar/workspace behavior, dependency, raw data import, fixture generation, Graphify execution, app/engine/package/schema/test/CI/release change, AI/model behavior, broker/live behavior, or public/product/trading/legal/data-license claim is introduced here.
