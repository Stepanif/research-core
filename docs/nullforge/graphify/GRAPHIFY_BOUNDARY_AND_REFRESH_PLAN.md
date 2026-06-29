# Graphify Boundary And Refresh Plan

Date: 2026-06-29

Status: `M1_5_GRAPHIFY_BOUNDARY_PLAN`

Authority: Repo-local planning/source-alignment artifact. This plan does not run Graphify, install Graphify, create graph output, or mutate external folders.

## Core Boundary

Graphify may be used later as a context/navigation aid only. Graphify is not repo truth, not vault truth, not current-status authority, not ticket authority, not audit authority, not implementation authority, and not permission authority.

## Authority Lanes

| Item | Authority |
|---|---|
| Repo docs and committed reports/audits | Source truth after applicable gates. |
| `docs/nullforge/CURRENT_STATUS.md` | Current status authority. |
| `docs/nullforge/SOURCE_INDEX.md` | Repo navigation source. |
| Vault notes | Design memory/navigation only. |
| Graphify output | Optional graph navigation/context only. |
| Chat/package prompts | Scratch/workflow input until promoted. |

## Future Refresh Preconditions

A future Graphify refresh ticket must define:

1. exact input paths;
2. exact output paths;
3. command/tooling to run;
4. dependency status and installation policy;
5. data and secret exclusion checks;
6. authority warnings on generated output;
7. audit and human gate requirements.

## Allowed Future Inputs

Only audited repo docs may be eligible as future Graphify inputs. Draft candidate docs must retain their non-authoritative status if included for navigation.

## Forbidden Inputs And Claims

Graphify refresh must not include raw/private data, ES.zip contents, secrets, credentials, generated fixtures, broker/live details, legal/trademark/data-license claims, or current-status replacement. Graph output must not be used as permission, source truth, release truth, data authority, or implementation authority.

## M2 Boundary

M2 remains paused. This plan does not start Dataset Studio, bridge expansion, sidecar packaging, workspace behavior, artifact production/indexing/file access, Logic Factory, Visual Replay, EvidenceCard, AI/model behavior, broker/live behavior, release work, or public claims.

## Non-Execution Confirmation

GPH-T001 does not run Graphify, install tools, add dependencies, mutate external folders, generate graph files, change app/engine/package/schema/test/CI/release files, or introduce runtime behavior.
