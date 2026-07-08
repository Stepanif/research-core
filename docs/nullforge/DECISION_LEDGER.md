# NullForge Decision Ledger

Date: `2026-07-05`

This ledger records accepted and pending NullForge source-of-truth decisions. Accepted decision entries do not authorize implementation code unless a later scoped ticket does that work. Pending ADR entries are not completed decisions.

## Ledger

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| `NF-D0001` | `2026-06-15` | Accepted | Keep NullForge repo-local planning docs under `docs/nullforge/` without modifying existing ResearchCore Engine docs. | [PF-T000 Import Plan](import/PF-T000_IMPORT_PLAN.md), [PF-T000 Repo Inventory](import/PF-T000_REPO_INVENTORY.md), [PF-T000 audit report](../../audits/nullforge/PF-T000/AUDIT_REPORT.md) | Human-gated repair if the docs root conflicts with engine docs or repo conventions. | PF-T000, PF-T002 |
| `NF-D0002` | `2026-06-15` | Accepted | Store selected imported NullForge Volume 00-07 artifacts under `docs/nullforge/blueprint/volumes/`. | [Volume Import Manifest](blueprint/volumes/VOLUME_IMPORT_MANIFEST.md), [PF-T001 audit report](../../audits/nullforge/PF-T001/AUDIT_REPORT.md) | PF-T001 repair/audit path if imported source mismatch is found. | PF-T001 |
| `NF-D0003` | `2026-06-15` | Accepted | Create the PF-T002 status/source baseline under `docs/nullforge/` with `CURRENT_STATUS.md`, `SOURCE_INDEX.md`, `DECISION_LEDGER.md`, and `ARCHIVE_POLICY.md`. | [PF-T002 audit report](../../audits/nullforge/PF-T002/AUDIT_REPORT.md), [PF-T002 Plan](../../plans/nullforge/PF-T002/PLAN.md), [PF-T002 Acceptance](../../plans/nullforge/PF-T002/ACCEPTANCE.md) | Repair through scoped PF-T002 follow-up if source/status drift is found. | PF-T002 |
| `NF-D0004` | `2026-06-15` | Accepted by ADR-T001 | Record `NullForge` as working product name only, keep repo `research-core`, keep internal engine label `ResearchCore Engine`, set Windows 11 x64 as first platform, set Tauri + React/TypeScript as default desktop stack direction pending bridge/packaging spikes, and define the intended engine boundary as a Python ResearchCore Engine sidecar / scoped command bridge. | [ADR-T001 name/platform/stack/engine](adr/ADR-T001-name-platform-stack-engine.md), [ADR-T001 audit report](../../audits/nullforge/ADR-T001/AUDIT_REPORT.md), Volume 00, Volume 03, PF-T000 conflict/gate context. | Reverse or repair by scoped ADR if name conflict/legal/brand risk blocks use, Windows proof fails, Tauri/packaging/bridge proof fails, arbitrary shell execution is required, or app/engine split becomes impossible to communicate or maintain. | `ADR-T001` |
| `NF-D0005` | `2026-06-16` | Accepted by ADR-T002 | Record NullForge MVP as local-first by default, centered on one selected local workspace, local files/manifests/logs/run-artifact metadata/evidence placeholders, and future local ResearchCore Engine execution; exclude cloud storage, cloud sync, hosted backend, account/auth, billing, telemetry/analytics, mobile, marketplace, broker-live integration, live execution, network behavior, and public distribution from MVP scope. | [ADR-T002 local-first/no-cloud MVP](adr/ADR-T002-local-first-no-cloud-mvp.md), Volume 00, Volume 03, Volume 07 roadmap context. | Reverse or repair by scoped ADR if the first proof loop cannot work locally, local workspace behavior is unsafe or confusing, local engine execution is infeasible, validated user need requires cloud/sync/accounts, data licensing/privacy changes fixture or storage rules, or later human-gated release/network/broker scope is promoted. | `ADR-T002` |
| `NF-D0007` | `2026-07-04` | Human accepted | Accept M7 audit PASS and close M7 as a narrow synthetic MVP integration proof; authorize M8 owner-validation package generation only; keep M8 owner-validation execution paused pending package review and separate explicit authorization. | [M7 Handoff](milestones/M7/M7_HANDOFF.md), [MB-T009 audit report](../../audits/nullforge/MB-T009/AUDIT_REPORT.md), [MB-T009 human gate decision](../../reports/nullforge/MB-T009/HUMAN_GATE_DECISION.md), [MB-T009 human gate closeout report](../../reports/nullforge/MB-T009/HUMAN_GATE_CLOSEOUT_REPORT.md) | Human-gated repair or reversal if M7 acceptance boundary is found incorrect. | `MB-T009`, future M8 package-generation task |
| `NF-D0008` | `2026-07-04` | Protocol ready / human trial pending | Close M8 as owner-validation protocol ready with human trial pending; do not record owner results; keep M9/private alpha paused and not authorized. | [M8 Handoff](milestones/M8/M8_HANDOFF.md), [MB-T010 audit report](../../audits/nullforge/MB-T010/AUDIT_REPORT.md), [MB-T010 package review notes](../../reports/nullforge/MB-T010/PACKAGE_REVIEW_NOTES.md) | Human-gated owner-trial evidence recording, bounded M8 repair, or future M9 package-generation decision. | `MB-T010`, future owner-trial evidence recording or M9 package-generation task |
| `NF-D0009` | `2026-07-05` | Owner dev trial ready | Close M8R as owner-runnability audit PASS: the local app is runnable with dev commands, M7 static viewer and existing bridge-smoke button are source-visible, no packaged executable is proven, and M9/private alpha remains paused. | [M8R Handoff](milestones/M8R/M8R_HANDOFF.md), [MB-T011 audit report](../../audits/nullforge/MB-T011/AUDIT_REPORT.md), [M8R owner runbook](milestones/M8R/M8R_OWNER_RUNBOOK.md), [M8R gap classification](milestones/M8R/M8R_GAP_CLASSIFICATION.md) | Bounded M8S repair if owner cannot run the dev app, or later explicit owner-trial evidence recording authorization. | `MB-T011`, owner dev trial, possible future M8S or owner-evidence recording task |
| `NF-D0006` | `2026-06-15` | Pending source import | Determine whether incoming M0 milestone docs and ticket queue should be imported into repo-local paths. | Incoming package milestone files and PF-T002 planner decision to keep them external in this ticket. | Later scoped source import or handoff ticket may promote them. | Future M0 handoff or source import task |

## Notes

- Accepted entries above do not authorize implementation code.
- Pending ADR entries are placeholders for downstream decision work and must not be cited as completed architecture decisions.
- ResearchCore Engine docs remain authoritative for current engine behavior until a later audited decision explicitly changes that boundary.

## M8S Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| `NF-D0010` | `2026-07-06` | Owner UI review ready | Close M8S as a bounded evidence-first workbench UI repair with low-glare default theme, theme selector, Evidence Operating System layout, guided placeholders, and preserved proof boundaries; owner validation results remain unrecorded and no packaged executable is proven. | [M8S Handoff](milestones/M8S/M8S_HANDOFF.md), [MB-T012 audit report](../../audits/nullforge/MB-T012/AUDIT_REPORT.md), [M8S Theme System](milestones/M8S/M8S_THEME_SYSTEM.md), [M8S Owner UI Review Checklist](milestones/M8S/M8S_OWNER_UI_REVIEW_CHECKLIST.md) | Human-gated repair if owner UI review finds run, layout, readability, theme, or boundary defects. | `MB-T012`, owner UI review |

## M8T Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| `NF-D0011` | `2026-07-06` | Owner product UI review ready | Close M8T as a bounded workbench shell/navigation and visual polish repair: the side rail now controls focused pages, the low-glare theme system is preserved, and proof boundaries remain visible; owner validation results remain unrecorded and no packaged executable is proven. | [M8T Handoff](milestones/M8T/M8T_HANDOFF.md), [MB-T013 audit report](../../audits/nullforge/MB-T013/AUDIT_REPORT.md), [M8T Owner UI Review Checklist](milestones/M8T/M8T_OWNER_UI_REVIEW_CHECKLIST.md) | Human-gated repair if owner UI review finds navigation, readability, production-value, theme, or boundary defects. | `MB-T013`, owner product UI review |

## M8U Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| `NF-D0012` | `2026-07-06` | Owner premium UI review ready | Close M8U as a bounded content hygiene and premium workbench polish repair: primary demo/proof exposition is reduced, disconnected capabilities are shown as blocked states, the low-glare theme system is preserved, and proof boundaries remain compactly visible; owner validation results remain unrecorded and no packaged executable is proven. | [M8U Handoff](milestones/M8U/M8U_HANDOFF.md), [MB-T014 audit report](../../audits/nullforge/MB-T014/AUDIT_REPORT.md), [M8U Owner Premium UI Review Checklist](milestones/M8U/M8U_OWNER_PREMIUM_UI_REVIEW_CHECKLIST.md) | Human-gated repair if owner UI review finds remaining demo/filler copy, weak premium feel, readability, navigation, theme, or boundary defects. | `MB-T014`, owner premium UI review |

## M8V Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| NF-D0013 | 2026-07-06 | Owner customer-grade UI review ready | Close M8V as a bounded customer-facing product shell hardening repair: internal milestone/ticket/demo language is removed from the app surface, product-facing pages and readiness states are used, the engine check places command details in diagnostics, and low-glare theme behavior is preserved; owner validation results remain unrecorded and no packaged executable is proven. | [M8V Handoff](milestones/M8V/M8V_HANDOFF.md), [MB-T015 audit report](../../audits/nullforge/MB-T015/AUDIT_REPORT.md), [M8V Owner Customer-Grade UI Review Checklist](milestones/M8V/M8V_OWNER_CUSTOMER_GRADE_UI_REVIEW_CHECKLIST.md) | Human-gated repair if owner UI review finds remaining internal labels, weak customer-grade feel, readability, navigation, theme, diagnostics, or boundary defects. | MB-T015, owner customer-grade UI review |


## M8W Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| NF-D0014 | 2026-07-06 | Owner visual system review ready | Close M8W as a bounded visual system and no-fake-data page surface implementation: the app shell uses a premium low-glare workbench direction, focused pages, honest empty states, a Research Profile, preserved theme selector, and the existing constrained engine check only; owner validation results remain unrecorded and no packaged executable is proven. | [M8W Handoff](milestones/M8W/M8W_HANDOFF.md), [MB-T016 audit report](../../audits/nullforge/MB-T016/AUDIT_REPORT.md), [M8W Owner Visual System Review Checklist](milestones/M8W/M8W_OWNER_VISUAL_SYSTEM_REVIEW_CHECKLIST.md) | Human-gated repair if owner UI review finds visual quality, copy, page-surface, theme, no-fake-data, or boundary defects. | MB-T016, owner visual system review |

## M8X Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| NF-D0015 | 2026-07-07 | Owner calm-pro UI review ready | Close M8X as a bounded calm shell, brand restoration, and progressive disclosure repair: the app restores a visible NullForge logo/wordmark, reduces first-screen density, moves secondary detail into accordions/details, keeps diagnostics collapsed by default, preserves existing theme and engine-check reachability, and avoids fake data or claim language; owner validation results remain unrecorded and no packaged executable is proven. | [M8X Handoff](milestones/M8X/M8X_HANDOFF.md), [M8X app copy scan](milestones/M8X/M8X_APP_COPY_SCAN.md), [MB-T017 audit report](../../audits/nullforge/MB-T017/AUDIT_REPORT.md), [MB-T017 test results summary](../../reports/nullforge/MB-T017/TEST_RESULTS_SUMMARY.md) | Human-gated repair if owner UI review finds logo visibility, density, disclosure, readability, theme, diagnostics, operability, or trust-boundary defects. | MB-T017, owner calm-pro UI review |
## M8Y Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| NF-D0016 | 2026-07-07 | Owner premium shell review ready | Close M8Y as a bounded logo-gated premium shell rebuild: the app source is modularized, the NullForge mark and wordmark are restored in the left rail, theme selection moves to Settings, Research Profile collapses into a lower-left dock, the duplicate top-right page button is removed, primary page surfaces are calmer, secondary detail and engine diagnostics are disclosed progressively, and the existing constrained engine check remains the only bridge action; owner validation results remain unrecorded and no packaged executable is proven. | [M8Y Handoff](milestones/M8Y/M8Y_HANDOFF.md), [M8Y app copy scan](milestones/M8Y/M8Y_APP_COPY_SCAN.md), [MB-T017 M8Y audit report](../../audits/nullforge/MB-T017/M8Y_AUDIT_REPORT.md), [MB-T017 M8Y test results summary](../../reports/nullforge/MB-T017/M8Y_TEST_RESULTS_SUMMARY.md) | Human-gated repair if owner UI review finds logo fidelity, premium feel, density, disclosure, readability, theme/settings, diagnostics, operability, or trust-boundary defects. | MB-T017, owner premium shell review |
## M8Z Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| NF-D0017 | 2026-07-07 | Owner clean-room UI review ready | Close M8Z as a bounded clean-room premium frontend shell rebuild: the owner-provided logo reference is displayed directly, old active M8Y shell/page scaffold imports are removed, the active app is recomposed around new app/shell/page/ui/style layers, appearance selection moves to Settings, Research Profile collapses into the lower-left rail dock, each page has one primary job, secondary detail is disclosed progressively, and the existing constrained engine check remains the only bridge action; owner validation results remain unrecorded and no packaged executable is proven. | [M8Z Handoff](milestones/M8Z/M8Z_HANDOFF.md), [M8Z app copy scan](milestones/M8Z/M8Z_APP_COPY_SCAN.md), [MB-T018 audit report](../../audits/nullforge/MB-T018/AUDIT_REPORT.md), [MB-T018 test results summary](../../reports/nullforge/MB-T018/TEST_RESULTS_SUMMARY.md) | Human-gated repair if owner UI review finds logo use, clean-room quality, premium feel, density, disclosure, readability, theme/settings, diagnostics, operability, or trust-boundary defects. | MB-T018, owner clean-room UI review |

## M8Z-D6A Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| NF-D0018 | 2026-07-08 | Design authority imported docs-only | Import the approved D5 NullForge design authority into repo-local docs/assets under docs/nullforge/design, with D4B/D4D reference images and source checksum records, while explicitly keeping UI implementation, runtime behavior, package/dependency changes, workspace/dataset behavior, bridge/sidecar expansion, release, private alpha, product validation, trading-validity, and financial-advice claims unauthorized. | [Design Authority README](design/README.md), [D5 source manifest](design/source/MANIFEST.md), [M8Z-D6A milestone brief](milestones/M8Z-D6A/MILESTONE_BRIEF.md), [M8Z-D6A T001 plan](../../plans/nullforge/M8Z-D6A-T001/PLAN.md), [M8Z-D6A T001 audit](../../audits/nullforge/M8Z-D6A-T001/AUDIT_REPORT.md) | Human-gated repair if the imported design authority conflicts with later owner review or if any implementation claim is inferred from the docs-only import. | M8Z-D6A-T001, future D6B previews or separately authorized UI implementation package |

## M8Z-D6A-R3 Ledger Addendum

| Decision ID | Date | Status | Decision | Source/Evidence | Reversal/Repair | Downstream Owner |
|---|---|---|---|---|---|---|
| NF-D0019 | 2026-07-08 | Accepted | PR #1 merged D6A design authority and R2B deterministic CI repair to main; R3 closes source-of-truth drift and keeps implementation, private alpha, release, product-validation, trading-validity, market-edge, and financial-advice claims blocked. | Evidence: PR #1 merge commit `dcf6a5f0b0c317c20c4f723a844db49ff9d2bc8d`, R2B-T001 audit `PASS`, R2B-T002 PASS/imported evidence, R3 audit `PASS`. | Repair by scoped source-truth follow-up if status/source index drift recurs. | D6B or separately authorized UI implementation package. |
