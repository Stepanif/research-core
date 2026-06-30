# M4 Evidence Matrix

Date: 2026-06-30
Milestone: M4 - Visual Replay Proof

## Evidence Matrix

| Claim | Evidence | Status |
|---|---|---|
| Visual Replay object model can be represented. | `docs/nullforge/visual_replay/VISUAL_REPLAY_CONTRACT.md` | PASS; contract proof only. |
| Synthetic ReplayCard fixture can be represented. | `fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json` | PASS; synthetic fixture only. |
| Deterministic render-state fixture can be represented. | `fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json` | PASS; data fixture only. |
| Read-only viewer can display synthetic replay data. | `apps/nullforge-desktop/src/App.tsx`, `apps/nullforge-desktop/src/styles.css`, `pnpm --dir apps\nullforge-desktop build` | PASS; static display only. |
| OHLC-only ambiguity is documented. | `docs/nullforge/visual_replay/INTRABAR_AMBIGUITY_AND_OVERLAY_POLICY.md` | PASS; policy only. |
| M5 remains paused. | `docs/nullforge/milestones/M4/M4_HANDOFF.md`, `docs/nullforge/CURRENT_STATUS.md` | PASS; M5 not started. |

## Non-Evidence Matrix

| Non-Claim | Status |
|---|---|
| Aggregate evidence | Not proven. |
| EvidenceCard | Not proven and not started. |
| Strategy validity or market edge | Not proven. |
| Real ResearchCore Engine execution | Not run. |
| Real backtest | Not run. |
| Exact intrabar first-hit truth from OHLC-only bars | Not proven; represented as unknown or synthetic assumption only. |
| Real data import or ES.zip support | Not proven. |
| Private data handling | Not proven. |
| Production charting system | Not proven. |
| Product/release readiness | Not proven. |
| Financial advice safety | Not proven. |
