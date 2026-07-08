# M1 Limitations And Non-Claims

## Classification Semantics

| Classification | Meaning |
|---|---|
| `BLOCKING_M1_CLOSEOUT` | Must be repaired before M1 can close. |
| `NONBLOCKING_CARRYFORWARD` | Does not invalidate narrow M1 proof; must remain explicit. |
| `BLOCKING_M1_5` | Prevents planning/context expansion or vault baseline. |
| `BLOCKING_M2` | Must be resolved or explicitly scoped before the relevant M2 proof can close; may be M2 work. |
| `BLOCKING_RELEASE` | Must be resolved before production/public distribution. |
| `DEFERRED` | Intentionally outside current milestone horizon. |

## Limitation Register

| Limitation / non-claim | M1 closeout classification | Downstream gate | Required treatment |
|---|---|---|---|
| No screenshot-level visual UI proof | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_RELEASE`; likely earlier UX proof | Preserve as explicit non-proof; use later scoped visual/manual proof ticket. |
| No button-click/UI invocation proof | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` where interactive flow is claimed | Later scoped runtime interaction test. |
| No WB-T001 Tauri dev launch proof | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` if WB behavior is relied on | Rerun only under a scoped ticket. |
| No runtime non-empty artifact-array proof | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` / MVP integration | Generate or return lawful artifacts only through later scoped bridge/run work. |
| No artifact production proof | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` / run integration | Later ResearchCore operation and artifact manifest ticket. |
| No artifact indexing/file-access proof | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` | Define workspace and least-privilege file boundary before implementation. |
| No general bridge | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` | New ADR/ticket for command registry and structured operations. |
| No packaged Python sidecar | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_RELEASE` | Packaging architecture and clean-machine proof later. |
| No workspace creation/selection | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` | Workspace model and permission gate required. |
| No dataset import | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` closeout | M2 Dataset Studio scope. |
| No DatasetCapabilityMap behavior | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` closeout | M2 capability-map proof. |
| No Logic Factory behavior | `DEFERRED` | Later compiler milestone | Compiler before generator. |
| No Visual Replay behavior | `DEFERRED` | Later replay milestone | Example display cannot become proof. |
| No EvidenceCard behavior | `DEFERRED` | Later evidence milestone | Nulls, ablations, and limits remain required. |
| No clean-machine install | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_RELEASE` | Packaging spike and clean Windows profile/machine test later. |
| No installer/signing/updater | `DEFERRED` | `BLOCKING_RELEASE` | Human-gated release work only. |
| No user/product validation | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_RELEASE` and promotion beyond MVP | Separate validation/owner trial. |
| No market/trading validity | `NONBLOCKING_CARRYFORWARD` | Always evidence-gated | Never infer from desktop technical proof. |
| No financial-advice safety proof | `DEFERRED` | `BLOCKING_RELEASE` for public claims | Keep product framed as research tooling. |
| No data-license clearance | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_M2` for committed fixture; `BLOCKING_RELEASE` | Use synthetic fixture unless approved. |
| No legal/trademark clearance for NullForge | `DEFERRED` | `BLOCKING_RELEASE` | Working name only. |
| No public release readiness | `NONBLOCKING_CARRYFORWARD` | `BLOCKING_RELEASE` | Do not imply production. |

## Current Blocker Assessment

Known `BLOCKING_M1_CLOSEOUT` findings: none identified by MB-T002 implementor synthesis.

Known `BLOCKING_M1_5` findings: none identified if M1.5 remains planning/context only.

Final blocker classification belongs to the fresh independent MB-T002 auditor and then the human gate.

## Core Non-Claims

```text
A build pass is not user validation.
A process appearing is not screenshot proof.
A fixed CLI-help bridge is not a general engine API.
An artifacts field is not artifact production.
A passed compile is not market edge.
A vault is not source of truth.
An expanded corpus is not implementation.
M1.5 approval is not M2 approval.
```
