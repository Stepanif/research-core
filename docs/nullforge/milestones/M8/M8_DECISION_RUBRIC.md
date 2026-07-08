# M8 Owner-Validation Decision Rubric

Date: 2026-07-04
Ticket: MVP-T009
Milestone: M8 Owner Validation Protocol
Status: Decision rubric

## Purpose

This rubric defines how a later human-authorized owner trial can choose a next action. It does not record owner results and does not authorize M9, private alpha, release, or claim promotion.

## Required Inputs For Later Use

- Completed owner observation log supplied by Filip.
- Evidence-capture receipt authorized for recording.
- Friction taxonomy classifications.
- Current branch and commit under review.
- Confirmation that no private data, ES.zip, real engine run, dependency change, Tauri permission/config change, bridge/sidecar/workspace expansion, AI/model activation, broker/live behavior, release work, or private-alpha step occurred.

## Decision Options

| Option | Use when | Result |
|---|---|---|
| `ACCEPT_PROTOCOL_ONLY` | Owner can understand the synthetic flow and the protocol is adequate, but no broader validation claim is allowed. | M8 protocol can be human accepted; M9 remains separately gated. |
| `REPAIR_M8_PROTOCOL` | Wording, navigation, traceability, or evidence-capture structure needs bounded repair. | Create a scoped repair package or ticket. |
| `CONTINUE_OWNER_TESTING` | Evidence is partial or more owner observations are needed before a decision. | Keep M8 open for more owner trial evidence. |
| `HOLD_BEFORE_M9` | Owner confidence is blocked or forbidden scope would be needed. | Do not generate M9/private-alpha package. |
| `REJECT_M8_PROTOCOL` | Protocol is misleading, unsafe, or cannot preserve required boundaries. | Stop and require a replacement plan. |

## PASS-Like Protocol Signals

The protocol may be ready for human acceptance only if:

- Owner can distinguish synthetic proof from real validation.
- Owner can identify what the flow proves and does not prove.
- Observation recording is bounded and authorized.
- Friction severity is not `STOP`.
- No claim promotion is needed.
- M9/private alpha remains paused unless later separately authorized.

## HOLD Signals

Use hold if:

- Owner evidence is missing, partial, or ambiguous.
- A real engine run, private data, ES.zip, bridge expansion, sidecar expansion, dependency change, Tauri permission/config change, workspace expansion, AI/model activation, broker/live behavior, release work, or private-alpha step is needed.
- Product-validation, market-edge, trading-validity, financial-advice, private-alpha, or release claims are pressured.

## Decision Boundary

This rubric can support a later owner decision. It cannot by itself make that decision.
