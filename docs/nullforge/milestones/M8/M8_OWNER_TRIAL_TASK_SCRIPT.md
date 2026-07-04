# M8 Owner Trial Task Script

Date: 2026-07-04
Ticket: MVP-T007
Milestone: M8 Owner Validation Protocol
Status: Trial script template

## Purpose

This script defines a later owner trial Filip may run after human review. It is a protocol artifact only. It does not record owner evidence, complete owner validation, authorize private alpha, or start M9.

## Preconditions

- M7 is human accepted as a narrow synthetic MVP integration proof.
- M8 protocol artifacts are available in `docs/nullforge/milestones/M8/`.
- Filip understands that the flow is synthetic and read-only.
- No real ResearchCore Engine run, ES.zip import, private data, bridge expansion, sidecar expansion, dependency change, Tauri permission/config change, AI/model activation, broker/live behavior, installer/signing/updater work, release work, or private-alpha step is authorized by this script.

## Trial Tasks

| Step | Owner action | Observation focus |
|---|---|---|
| 1 | Read the M8 owner-validation boundary. | Does the synthetic-vs-real boundary remain clear? |
| 2 | Inspect the M7 handoff and M7 read-only flow description. | Can the end-to-end proof flow be understood without assuming real engine execution? |
| 3 | Inspect the synthetic trace manifest and evidence receipt policy. | Are provenance and non-claim limits visible? |
| 4 | Walk through the static read-only MVP flow viewer documentation. | Is the intended workflow inspectable and coherent? |
| 5 | Record friction, confusion, trust questions, and missing proof needs in the observation log template. | What blocks owner confidence or next-action clarity? |
| 6 | Apply the M8 decision rubric. | Is the correct next action accept protocol, repair, continue testing, or hold? |

## Signals To Capture

- Comprehension: what the owner believes the flow proves.
- Friction: where the owner slows down, hesitates, or needs missing context.
- Trust boundary: whether the owner can distinguish synthetic proof from real validation.
- Usefulness: whether the protocol identifies actionable next work.
- Next action: repair, continue testing, hold, or later human-gated owner-result recording.

## Stop Rules

Stop the trial if any step requires private data, ES.zip, real engine execution, workspace/file access expansion, bridge/sidecar/process expansion, dependency changes, Tauri permission/config changes, product-validation claims, market-edge claims, release claims, private-alpha claims, trading-validity claims, financial-advice claims, AI/model activation, broker/live behavior, push, merge, tag, publish, or release.

## Result Boundary

Completing this script later may create owner observations, but those observations are not recorded in the repo and do not become claims unless Filip supplies them explicitly and authorizes a separate recording gate.
