# Repo To Vault Link Map

Date: 2026-06-29

Status: `M1_5_REPO_TO_VAULT_LINK_MAP`

Authority: Repo-local planning/source-alignment artifact. This map suggests future navigation links only; it is not source replacement and does not create vault files.

## Link Principles

- Repo artifacts are source truth after applicable audit/human gates.
- Vault notes may link to repo artifacts but must not become repo truth.
- Vault links do not grant permission, source authority, data access, or release authority.
- M2 remains paused.

## Candidate Link Map

| Repo source | Future vault area | Link purpose |
|---|---|---|
| `docs/nullforge/CURRENT_STATUS.md` | `00_Index/` | Status navigation, not copied authority. |
| `docs/nullforge/SOURCE_INDEX.md` | `00_Index/` | Source navigation hub. |
| `docs/nullforge/DECISION_LEDGER.md` | `01_Decisions/` | Decision summaries with repo links. |
| `reports/nullforge/MB-T002/HUMAN_GATE_DECISION.md` | `02_Milestones/M1/` | M1 closeout and M1.5 entry reference. |
| `docs/nullforge/milestones/M1.5/M1_5_FULL_CORPUS_MAP.md` | `03_Source_Crosswalks/` | Corpus map navigation. |
| `docs/nullforge/blueprint/m1_5_full_corpus_drafts/README.md` | `03_Source_Crosswalks/` | Draft candidate navigation with non-authority warning. |
| `docs/nullforge/vault/VAULT_AUTHORITY_BOUNDARY.md` | `00_Index/` | Vault boundary anchor. |
| `docs/nullforge/vault/VAULT_ARCHITECTURE.md` | `00_Index/` | Vault architecture anchor. |

## Forbidden Link Uses

Links must not be used to import raw/private data, expose secrets, bypass repo review, treat vault notes as current-status authority, run Graphify, mutate workspace files, claim product/release/trading/legal/data-license readiness, or start M2.
