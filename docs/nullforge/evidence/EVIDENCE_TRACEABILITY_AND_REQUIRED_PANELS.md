# Evidence Traceability And Required Panels

Date: 2026-07-01
Ticket: EC-T002
Milestone: M5 - EvidenceCard Proof
Status: EC_T002_TRACEABILITY_SOURCE

## Purpose

This document defines the minimum traceability questions and visible panels required for an M5 EvidenceCard. It extends `docs/nullforge/evidence/EVIDENCECARD_CONTRACT.md`.

An EvidenceCard must make evidence gaps visible. It must not hide missing nulls, baselines, ablations, source artifacts, sample size, audit status, or limitations behind favorable summary language.

## Required Traceability Questions

An EvidenceCard must answer each question with a repo-local source artifact, an explicit placeholder, or a visible missing/deferred state.

| Question | Required answer | Allowed M5 authority |
|---|---|---|
| Which dataset and capability map is the card based on? | `dataset_id`, manifest path, DatasetCapabilityMap path, capability statuses. | M2 synthetic fixture/DCM traceability only. |
| Which LogicCard is summarized? | LogicCard fixture path, lifecycle state, status labels, and non-claims. | M3 synthetic candidate/test-intent traceability only. |
| Which CompiledLogicSpec is referenced? | Compiled spec fixture path and dry-run status. | M3 dry-run fixture only; not runtime compiler proof. |
| Which TestPlan is referenced? | TestPlan fixture path and intended checks. | M3 dry-run bridge object only; not engine execution. |
| Which run artifacts exist? | Run artifact refs or explicit placeholder/missing entries. | M5 placeholders only unless later audited run artifacts exist. |
| Which replay examples are linked? | ReplayCard and render-state fixture paths plus replay scope. | M4 explanatory Visual Replay traceability only. |
| What decision record exists? | Audit status, decision state, rationale, allowed next action, blocked actions. | EvidenceCard audit decision support only. |

## Required Panels

Every EvidenceCard view or fixture must represent these panels, even when values are missing or placeholder-only.

| Panel | Required content | Promotion gate |
|---|---|---|
| Identity and candidate | EvidenceCard id, candidate id/title, LogicCard ref, CompiledLogicSpec ref, TestPlan ref. | Missing candidate links block `PROMOTE_FOR_NEXT_TEST`. |
| Dataset and capability | Dataset id, manifest ref, DatasetCapabilityMap ref, data boundary, capability warnings. | ES.zip, private/raw data, ES-derived data, or unknown provenance forces quarantine/reject. |
| Sample size | Sample count, split/window description, sample limitations, placeholder status. | Missing or placeholder-only sample size blocks promotion language. |
| Metrics | Primary/secondary metrics, metric status, confidence/quality limits, missing metric notes. | Placeholder or missing metrics cannot be summarized as favorable evidence. |
| Nulls and baselines | Baseline refs, null refs, status, missing-control notes. | Missing nulls or baselines block promotion language. |
| Ablations | Ablation refs, covered components, status, missing-ablation notes. | Missing required ablations block promotion language for multi-component candidates. |
| Replay links | ReplayCard refs, render-state refs, replay limitations. | Replay may explain examples only and cannot substitute for aggregate evidence. |
| Failures and limitations | Failure modes, known missing artifacts, non-claims, blocked claims. | Hidden or absent limitations block pass. |
| Source artifacts | Canonical source list, authority class, existence/status, traceability notes. | Missing or ambiguous source artifacts block promotion language. |
| Audit decision | Audit status, decision state, rationale, allowed next actions, blocked actions, human gate requirement. | Unsafe or missing audit status blocks downstream action. |

## Missing Evidence Rules

- Missing nulls block `PROMOTE_FOR_NEXT_TEST`.
- Missing baselines block `PROMOTE_FOR_NEXT_TEST`.
- Missing required ablations block `PROMOTE_FOR_NEXT_TEST`.
- Missing source artifacts block `PROMOTE_FOR_NEXT_TEST`.
- Placeholder run artifacts must be labeled as placeholders and cannot be counted as execution evidence.
- Visual Replay links must be labeled explanatory-only and cannot stand in for aggregate evidence.
- Any private/raw data, ES.zip, ES-derived fixture, broker/live source, or unknown provenance must force `QUARANTINE` or `AUDIT_REJECT`.

## Required Non-Claim Display

Each EvidenceCard must visibly state:

- audit card, not marketing card;
- not market-edge proof;
- not financial advice;
- not a real ResearchCore Engine run;
- not a real backtest;
- synthetic fixtures only;
- Visual Replay is explanatory only;
- M6, export, release, broker/live, public sharing, and product-readiness claims remain unauthorized.

## M5 Scope

EC-T002 creates docs only. It does not create a fixture, viewer, engine run, run artifact, bridge behavior, sidecar behavior, Tauri permission, dependency, export, release, or M6 work.
