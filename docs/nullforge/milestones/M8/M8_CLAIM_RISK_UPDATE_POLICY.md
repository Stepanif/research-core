# M8 Claim And Risk Update Policy

Date: 2026-07-04
Ticket: MVP-T009
Milestone: M8 Owner Validation Protocol
Status: Policy

## Purpose

This policy governs how future owner signals may update NullForge claims and risk language without overpromoting M8 protocol evidence.

## Allowed Updates After Later Human Gate

If owner evidence is supplied and explicitly authorized for recording, docs may record:

- Owner understood or did not understand the synthetic proof boundary.
- Owner observed specific friction categories.
- Owner selected repair, continue-testing, hold, reject, or protocol-only acceptance.
- Owner requested clearer wording or traceability.
- Owner identified missing proof required before any later milestone.

## Disallowed Updates

Owner signals must not be converted into:

- Product validation.
- Market validation or market edge.
- Trading validity.
- Financial-advice safety.
- Real engine execution proof.
- Real data import proof.
- Release readiness.
- Installer/signing/updater readiness.
- Private-alpha readiness.
- M9 execution authorization.

## Risk Language Rules

- Raise risk when owner confusion or trust-boundary friction appears.
- Lower only a specific protocol risk when owner evidence directly supports it.
- Do not lower release, market, trading, financial-advice, private-data, or product-validation risk from M8 protocol evidence alone.
- If claim language becomes ambiguous, downgrade it to a narrower protocol-only statement.

## Required Review Before Claim Changes

Before any later source-of-truth claim update:

1. Verify evidence was owner-supplied and authorized.
2. Verify the evidence maps to a rubric option.
3. Verify no stop gate was triggered.
4. Verify M9/private alpha remains paused unless separately authorized.
5. Verify no forbidden runtime/data/dependency/config behavior occurred.

## Current Verdict

M8 may define this policy only. No claim or risk is updated from owner evidence in this ticket.
