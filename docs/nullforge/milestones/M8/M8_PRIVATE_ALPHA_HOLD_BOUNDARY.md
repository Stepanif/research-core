# M8 Private-Alpha Hold Boundary

Date: 2026-07-04
Ticket: MVP-T010
Milestone: M8 Owner Validation Protocol
Status: Hold boundary

## Purpose

This boundary keeps private alpha paused after M8 protocol setup. M8 may prepare owner-validation protocol artifacts, but it does not authorize private alpha, public release, installer/signing/updater work, distribution, or customer-facing trial activity.

## Private Alpha Is Not Authorized By

- M7 human acceptance.
- M8 package review.
- M8 protocol setup.
- Blank owner observation templates.
- Future partial owner notes.
- Synthetic technical proof artifacts.
- Static read-only viewer documentation.

## Minimum Future Preconditions

Before private alpha can even be considered in a later milestone, a separate human gate must address:

- Owner trial evidence and decision status.
- Product-validation boundaries and non-claims.
- Real engine/data/runtime proof needs.
- Privacy, data-license, legal/trademark, release, installer, signing, updater, support, and distribution readiness.
- Security and permission review for any Tauri, bridge, sidecar, process, workspace, AI/model, broker/live, or network expansion.

## Explicit Holds

```text
M9_PRIVATE_ALPHA_PAUSED
PRIVATE_ALPHA_NOT_AUTHORIZED
PUBLIC_RELEASE_NOT_AUTHORIZED
INSTALLER_SIGNING_UPDATER_NOT_AUTHORIZED
```

## Stop Gates

Stop if M8 work is asked to invite users, prepare distribution, package installers, sign binaries, add updater behavior, enable telemetry/network/cloud/broker/live behavior, expand permissions, use private data, run real engine/data workflows, or claim product validation.

## Current Verdict

M8 can make private-alpha boundaries clearer. It cannot make NullForge private-alpha ready.
