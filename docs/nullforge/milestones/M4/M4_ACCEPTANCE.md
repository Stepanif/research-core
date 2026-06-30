# M4 Acceptance

Date: 2026-06-30
Milestone: M4 - Visual Replay Proof
Status: M4_AUDIT_PASS_HUMAN_GATE_PENDING

## Acceptance Summary

M4 is complete as a narrow Visual Replay proof with audit PASS pending human gate acceptance.

## Accepted Proof Surface

- `docs/nullforge/visual_replay/VISUAL_REPLAY_CONTRACT.md`
- `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json`
- `docs/nullforge/visual_replay/REPLAY_RENDER_STATE_CONTRACT.md`
- `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json`
- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `docs/nullforge/visual_replay/INTRABAR_AMBIGUITY_AND_OVERLAY_POLICY.md`

## Required Limits

- Synthetic fixture only.
- No aggregate evidence claim.
- No EvidenceCard proof.
- No market edge claim.
- No exact intrabar first-hit claim from OHLC-only bars.
- No real ResearchCore Engine execution.
- No real backtest.
- No ES.zip import.
- No ES-derived fixture commit.
- No private data.
- No dependency change.
- No Tauri permission expansion.
- No bridge expansion.
- No sidecar expansion.
- No M5 implementation.

## Human Gate

M4 is not closed as human accepted until the project owner records an explicit M4 human gate decision.

Expected state before that decision:

```text
M4_AUDIT_PASS_HUMAN_GATE_PENDING
```
