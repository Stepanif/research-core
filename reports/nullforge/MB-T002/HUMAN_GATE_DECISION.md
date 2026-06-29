# MB-T002 Human Gate Decision

Date: 2026-06-29

Branch: docs/MB-T002-m1-desktop-bridge-proof-handoff

Reviewed commit: 84cc50f

Audit verdict accepted: PASS

Decision: ACCEPT_MB_T002_AUDIT_PASS

M1 closeout: CLOSE_M1_AS_NARROW_DESKTOP_BRIDGE_PROOF

M1.5 entry: APPROVE_M1_5_WITH_CARRYFORWARD

M2: PAUSED

Corpus rule: additive/crosswalked, not destructive replacement

Vault rule: design memory/navigation only, not repo truth

## Recorded Human Decision

```text
ACCEPT_MB_T002_AUDIT_PASS
CLOSE_M1_AS_NARROW_DESKTOP_BRIDGE_PROOF
APPROVE_M1_5_WITH_CARRYFORWARD
CONFIRM_M2_REMAINS_PAUSED
CONFIRM_FULL_CORPUS_EXPANSION_IS_ADDITIVE_AND_CROSSWALKED
CONFIRM_OBSIDIAN_VAULT_IS_DESIGN_MEMORY_AND_NAVIGATION_ONLY
```

## Accepted M1 Proof Boundary

The accepted M1 closeout is only the narrow desktop bridge proof:

```text
project-local ResearchCore CLI-help readiness
minimal app-local Windows/Tauri shell scaffold
process-level launch evidence
one fixed temporary dev-only bridge command: engine.cli_help_smoke
one read-only display of bridge-returned result.artifacts
```

This human gate does not promote any broader product, release, dataset, trading, legal, or data-license claim.

## Carryforward Non-Proofs

The following remain unproven and carry forward as explicit limitations:

- functional NullForge MVP
- general bridge
- packaged sidecar
- workspace behavior
- artifact production/indexing/file access
- dataset import
- DatasetCapabilityMap
- Logic Factory
- Visual Replay
- EvidenceCard
- runtime non-empty artifacts
- button-click proof
- screenshot proof
- installer/signing/updater
- public release
- product/user/trading/legal/data-license validation

## Gate Effects

- MB-T002 audit `PASS` is accepted by the human.
- M1 is closed only as the narrow desktop-shell, fixed bridge smoke, and read-only returned-artifact display proof.
- M1.5 is approved with carryforward only as planning/context/source-alignment work.
- M2 remains paused.
- Full corpus expansion must be additive and crosswalked against existing repo-local truth.
- The Obsidian vault remains design memory/navigation only, not repo truth or implementation authority.
