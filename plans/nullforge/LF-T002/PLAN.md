# LF-T002 Plan

## Purpose

Define the docs-only compiler validation and no-leakage contract for M3.

## Source Context Used

- LF-T001 LogicCard contract.
- M2 accepted DatasetCapabilityMap contract and synthetic DCM dry-run output.
- M2 status, handoff, limitations, and human gate.
- Volume 2 role-loop doctrine.
- Volume 4 DatasetCapabilityMap and fixture boundary.
- Volume 5 compiler, no-leakage, failure-mode, and TestPlan bridge doctrine.
- M3 milestone brief and ticket queue.
- LF-T002 ticket.

## Allowed Files/Folders

- `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`
- `plans/nullforge/LF-T002/**`
- `reports/nullforge/LF-T002/**`
- `audits/nullforge/LF-T002/**`

## Forbidden Files/Folders/Actions

Do not touch runtime compiler code, `src/**`, `tests/**`, `schemas/**`, `.github/**`, package metadata, dependency lockfiles, app/Tauri/Rust bridge files, sidecar files, fixture files, M4 files, ES.zip/private-data paths, or existing M2 source files. Do not run strategy/backtest commands, activate AI/model/generator behavior, push, merge, release, or make public/product/market claims.

## Step-By-Step Work

1. Create LF-T002 role-loop plan artifacts from curated context.
2. Add `docs/nullforge/logic/COMPILER_VALIDATION_CONTRACT.md`.
3. Define compiler purpose, inputs, result semantics, validation checks, no-leakage timing rules, DatasetCapabilityMap status handling, failure codes, and output non-claims.
4. Create implementation report, changed-file inventory, test results, and auditor prompt.
5. Run required git/diff/forbidden-path/keyword checks.
6. Run fresh audit against LF-T002 ticket, plan, acceptance, reports, and auditor requirements.
7. Commit only after PASS and scoped staged-file review.

## Required Checks

- `git status --short --untracked-files=all`
- `git diff --name-only`
- `git diff --check`
- forbidden-path diff check
- contract keyword scan for PASS/HOLD/REJECT, no-leakage, known-at timing, DatasetCapabilityMap, failure codes, generated logic non-claim, compile-pass non-claim, ES.zip/private-data exclusion, and M4 hold language

## Security, Privacy, Data, And File-Access Considerations

LF-T002 must remain docs-only. The compiler contract must reject or hold future-looking inputs, unsafe provenance, unsupported DatasetCapabilityMap dependencies, private/raw/ES.zip data, ES-derived fixture use, arbitrary shell execution, bridge expansion, sidecar behavior, Tauri permission expansion, dependency changes, AI/model activation, and strategy execution.

## Rollback/Repair Route

Repair is limited to LF-T002 docs and role-loop artifacts. Any need to alter runtime code, engine behavior, packages, schemas, tests, app/Tauri files, bridge/sidecar files, data fixtures, or M4 material triggers a human gate.

## Human Gate Triggers

Real/private data, full ES.zip, ES-derived fixture commit, compiler implementation, generated logic activation/promotion, TestPlan runtime execution, engine strategy/backtest command, bridge expansion, Tauri permission expansion, sidecar/process work, dependency/package change, root schema/test/CI change, public/release claim, or M4 work.

## Auditor Focus

Verify that LF-T002 is a scoped docs/contract ticket, required outputs exist, validation/no-leakage/DatasetCapabilityMap/failure-code coverage exists, checks are recorded, forbidden paths are untouched, and no human gate was triggered.
