# M1.5 Repo Import And Source Refresh Plan

Date: 2026-06-29

Status: `M1_5_SOURCE_REFRESH_PLAN`

Authority: Repo-local planning/source-alignment artifact. This plan refreshes navigation and status only. It does not promote draft expanded volumes to final active source and does not start M2.

## Source Refresh Basis

| Ticket | Output class | Authority posture |
|---|---|---|
| FC-T001 | Full corpus source baseline and gap audit | M1.5 planning source. |
| FC-T002 | Volume 00-07 to candidate 15-volume crosswalk | M1.5 planning source; no silent supersession. |
| FC-T003 | Full corpus map and prompt index | M1.5 planning source; prompts are not truth. |
| FC-T004 | Draft expanded full-corpus candidate volume set | Non-authoritative draft candidates only. |
| VLT-T001 | Vault authority boundary and architecture | M1.5 planning source; vault design memory/navigation only. |
| VLT-T002 | Vault scaffold plan and note templates | M1.5 planning source; no external vault mutation. |
| GPH-T001 | Graphify boundary and refresh plan | M1.5 planning source; Graphify navigation/context only. |

## Status Update Rule

`CURRENT_STATUS.md` may note that PF-T003 has refreshed M1.5 navigation through GPH-T001 and that MB-T003 is next. It must continue to state:

- M1.5 remains planning/context/source-alignment work only;
- M2 remains paused until M1.5 closes with audit PASS and human approval;
- draft expanded volumes are `DRAFT_M1_5_EXPANSION_CANDIDATE` and `NOT_ACTIVE_SOURCE_UNTIL_AUDIT_AND_HUMAN_GATE`;
- vault is design memory/navigation only, not repo truth;
- Graphify is navigation/context only, not source truth.

## Source Index Update Rule

`SOURCE_INDEX.md` may add links to M1.5 planning artifacts. It must not:

- mark FC-T004 drafts as final active source;
- treat prompts as truth;
- treat vault or Graphify as authority;
- replace imported Volume 00-07 source;
- claim product/release/trading/legal/data-license validation.

## Import Boundary

No external package content, raw/private data, ES.zip contents, fixtures, external vault files, Graphify outputs, app files, engine files, schemas, tests, dependencies, CI files, or release files are imported by PF-T003.

## Next Ticket

MB-T003 should close M1.5 with handoff/audit and keep M2 paused for human gate. MB-T003 may decide whether candidate draft material is ready for human review, but PF-T003 does not promote it.

## Non-Implementation Confirmation

No implementation code, runtime behavior, Tauri/bridge/sidecar/workspace behavior, dependency, raw/private data, fixture, external vault mutation, Graphify execution, app/engine/package/schema/test/CI/release change, AI/model behavior, broker/live behavior, or public/product/trading/legal/data-license claim is introduced.
