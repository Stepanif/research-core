# M8Y Source Context And Rebuild Decision

State: M8Y_PASS_READY_FOR_OWNER_PREMIUM_SHELL_REVIEW

## Inputs

- Extracted pack: `C:\Users\Filip\Downloads\NullForge_M8Y_Logo_Gated_Premium_Shell_Rebuild_Pack_v0_2`.
- Driver prompt: `NullForge_M8Y_PREMIUM_SHELL_REBUILD_AFTER_OWNER_LOGO_INTO_CODEX_v0_2.md`.
- Scaffold spec: `NullForge_M8Y_FRONTEND_SCAFFOLD_REBUILD_SPEC_v0_2.md`.
- Logo spec: `NullForge_M8Y_LOGO_AND_BRAND_INTEGRATION_SPEC_v0_2.md`.
- Checklist: `NullForge_M8Y_OWNER_REVIEW_CHECKLIST_v0_2.md`.
- Logo reference: `NullForge_owner_approved_logo_reference.jpeg`.

## Preflight

- Local accepted base: `3af4d46 feat(nullforge): add M8X calm pro shell repair`.
- Working branch created: `task/M8Y-premium-shell-rebuild`.
- Working tree was clean at preflight.

## Decision

The accepted M8X app still carried too much UI weight in one monolithic `App.tsx` and layered CSS file. M8Y therefore used the driver-preferred scaffold rebuild under `apps/nullforge-desktop/src` rather than another narrow patch on the monolith.

## Logo Reference Handling

Codex image viewing failed in the local Windows sandbox, so the raster logo was inspected through dimension and pixel sampling plus the owner-provided logo integration spec. The resulting mark is an app-local SVG/CSS approximation of the dark rounded-square blue/violet NullForge monogram with a visible wordmark. It does not import the raster, use a font file, or make legal/trademark claims.