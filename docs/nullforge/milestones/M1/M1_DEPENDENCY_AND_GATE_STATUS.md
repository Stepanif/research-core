# M1 Dependency And Gate Status

## Dependency Spine

```text
M0 / MB-T001 PASS
-> QA readiness chain
-> QA-T005 PASS
-> DA-T001 PASS
-> DA-T002 PASS
-> DA-T003 HOLD
-> DA-T003R/H/V/S PASS evidence chain
-> DA-T003-RESUME PASS
-> DA-T004 PASS
-> WB-T001 PASS
-> MB-T002 implemented, audit pending
```

## Status Table

| Dependency | Operational status | Historical authority | Current interpretation |
|---|---|---:|---|
| M0 / `MB-T001` | Complete | `PASS` | Repo/source baseline is inherited. |
| `QA-T005` | Complete | `PASS` | Narrow `.venv-qa-t005` CLI-help readiness only. |
| `DA-T001` | Complete | `PASS` | Planned bridge contract only. |
| `DA-T002` | Complete | `PASS` | Planned scaffold only. |
| `DA-T003` | Historical blocked attempt | `HOLD` | `HOLD` remains true for original attempt. |
| `DA-T003R` | Complete | `PASS` | Docs-only repair decision. |
| `DA-T003H` | Complete | `PASS` | Human availability gate. |
| `DA-T003V` | Complete | `PASS` | Historical negative human evidence. |
| `DA-T003S` | Complete | `PASS` | Human-approved setup evidence only. |
| `DA-T003-RESUME` | Complete | `PASS` | Separate resumed scaffold/build/process-launch proof. |
| `DA-T004` | Complete | `PASS` | One fixed temporary dev-only bridge smoke. |
| `WB-T001` | Complete | `PASS` | Read-only bridge-returned artifact metadata display. |
| `MB-T002` | Implemented, audit pending | Pending | Must be independently audited before M1 closeout. |

## Historical HOLD Rule

Later `PASS` evidence makes the original Rust/Cargo blocker operationally resolved for the resumed path, but does not erase or rewrite the original `DA-T003` `HOLD`.

## Gates That Remain Closed After M1 PASS

These remain closed unless a later scoped ticket and human gate opens them:

- general bridge command set;
- sidecar/package architecture;
- workspace filesystem access;
- artifact indexing/file access;
- dataset import;
- ES.zip or ES-derived fixture commit;
- DatasetCapabilityMap;
- Logic Factory;
- Visual Replay;
- Evidence Cards;
- AI activation;
- broker/live execution;
- cloud/auth/billing/telemetry;
- installer/signing/updater;
- public release;
- name/trademark claims.

## M1.5 Planning Gate

M1.5 may begin only after:

1. MB-T002 local implementation/report artifacts exist.
2. A fresh auditor returns `PASS`.
3. The human accepts M1 closeout.
4. The human explicitly approves M1.5 as planning/context work.
5. M2 feature implementation remains paused.

## Human Approval Triggers

Stop before:

- dependency changes;
- Tauri capability/permission changes;
- filesystem access;
- external process/sidecar expansion;
- environment mutation;
- raw/private data or fixture inclusion;
- repo identity changes;
- AI/model activation;
- public sharing/export;
- installer/signing/updater/release work;
- scope expansion beyond MB-T002.
