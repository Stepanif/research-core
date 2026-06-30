# LF-T001 Plan

## Purpose

Define the LogicCard lifecycle and object contract for the first M3 Logic Factory compiler proof.

## Source Context Used

- M2 accepted status, handoff, limitations, and human gate.
- M2 DatasetCapabilityMap contract.
- Volume 2 role-loop doctrine.
- Volume 4 DatasetCapabilityMap and fixture boundary.
- Volume 5 Logic Factory, LogicCard, compiler, null, ablation, and TestPlan bridge doctrine.
- M3 milestone brief and ticket queue.
- LF-T001 ticket.

## Allowed Files/Folders

- `docs/nullforge/logic/LOGICCARD_CONTRACT.md`
- `plans/nullforge/LF-T001/**`
- `reports/nullforge/LF-T001/**`
- `audits/nullforge/LF-T001/**`

## Forbidden Files/Folders/Actions

Do not touch runtime compiler code, `src/**`, `tests/**`, `schemas/**`, `.github/**`, package metadata, dependency lockfiles, app/Tauri/Rust bridge files, sidecar files, M4 files, ES.zip/private-data paths, or existing M2 source files. Do not run strategy/backtest commands, activate AI/model/generator behavior, push, merge, release, or make public/product/market claims.

## Step-By-Step Work

1. Create LF-T001 role-loop plan artifacts from the curated context.
2. Add `docs/nullforge/logic/LOGICCARD_CONTRACT.md`.
3. Define LogicCard purpose, lifecycle state vocabulary, status labels, required object fields, DatasetCapabilityMap dependency boundary, null/ablation requirement boundary, generated-logic quarantine, and non-claims.
4. Create implementation report, changed-file inventory, test results, and auditor prompt.
5. Run required git/diff/forbidden-path/keyword checks.
6. Run fresh audit against LF-T001 ticket, plan, acceptance, reports, and auditor requirements.
7. Commit only after PASS and scoped staged-file review.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- contract keyword scan for LogicCard lifecycle/status/required fields, DatasetCapabilityMap, nulls, ablations, generated logic non-claim, compile-pass non-claim, ES.zip/private-data exclusion, and M4 hold language

## Security, Privacy, Data, And File-Access Considerations

LF-T001 must remain docs-only. The contract must preserve no private data, no ES.zip, no ES-derived fixture, no file-read authority, no Tauri permission, no bridge expansion, no sidecar expansion, no dependency addition, no AI/model activation, and no strategy execution.

## Rollback/Repair Route

Repair is limited to LF-T001 docs and role-loop artifacts. Any need to alter runtime code, engine behavior, packages, schemas, tests, app/Tauri files, bridge/sidecar files, data fixtures, or M4 material triggers a human gate.

## Human Gate Triggers

Real/private data, full ES.zip, ES-derived fixture commit, compiler implementation, generated logic activation/promotion, TestPlan runtime execution, engine strategy/backtest command, bridge expansion, Tauri permission expansion, sidecar/process work, dependency/package change, root schema/test/CI change, public/release claim, or M4 work.

## Auditor Focus

Verify that LF-T001 is a scoped docs/contract ticket, required outputs exist, the contract defines lifecycle/status/required fields and non-claims, checks are recorded, forbidden paths are untouched, and no human gate was triggered.
