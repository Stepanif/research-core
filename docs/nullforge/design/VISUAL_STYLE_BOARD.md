# VISUAL_STYLE_BOARD.md — NullForge

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## Approved direction

```text
Obsidian Lab — Guided Workbench
```

## Active visual references

| Reference | Path | Status |
|---|---|---|
| Shell Home / Lab Cockpit | `assets/design-reference/approved_d4b_shell_home_lab_cockpit.png` | Approved visual anchor. |
| Workspaces | `assets/design-reference/approved_d4d_workspaces_theme_matched.png` | Good enough for now. |
| Settings / Appearance | `assets/design-reference/approved_d4d_settings_appearance_theme_matched.png` | Good enough for now. |
| User-confirmed theme crop/reference | `assets/design-reference/approved_d4b_theme_reference.jpeg` | Theme lock reference. |

## Mood board in words

```text
matte obsidian
blue-black graphite depth
soft glassy panels without glossy toy sheen
restrained gold linework and focus states
warm off-white text
thin borders and quiet dividers
generous breathing room
technical but not terminal cosplay
private-lab edge through microcopy, not chaotic visuals
```

## Palette roles

| Role | Description | Suggested token |
|---|---|---|
| App background | Near-black obsidian with slight blue undertone. | `color.bg.app` |
| Sidebar background | Slightly separated graphite/black panel. | `color.bg.sidebar` |
| Work surface | Deep blue-black surface. | `color.surface.base` |
| Raised panel | Soft glass panel, subtle border. | `color.surface.raised` |
| Card panel | Slightly lighter than base, never bright. | `color.surface.card` |
| Gold accent | Primary action, active nav, key dividers. | `color.accent.gold` |
| Amber warning | HOLD / needs attention. | `color.status.hold` |
| Green success | Ready/pass/online only. | `color.status.pass` |
| Red danger | Reject/error/block only. | `color.status.reject` |
| Text primary | Warm off-white. | `color.text.primary` |
| Text secondary | Soft grey/blue. | `color.text.secondary` |

## Typography feel

```text
crisp
modern
technical
high-readability
not gamer
not corporate SaaS bland
not terminal monospace everywhere
```

Suggested font feel:

```text
Inter / Geist / system sans as main UI
optional monospace only for IDs, hashes, paths, or technical snippets
```

## Layout style

- Fixed desktop shell with left rail.
- Dark app frame with visible window boundaries.
- Large central work surface.
- Optional right-side context panel when useful.
- Footer reserved for doctrine line / version / guide.
- No white containers.
- No full-dashboard metric carpet.

## Component rhythm

| Component family | Visual rule |
|---|---|
| Action cards | Large enough to guide, not childish; strong icon + short copy + restrained button. |
| Workspace rows | Full-width, spacious, subtle hover/row actions. |
| Capability snapshot | Table-like mini-grid; precise statuses; no fake analytics. |
| Status panels | Compact and truthful; clear status labels. |
| Theme cards | Visual previews + short description, not rainbow picker. |
| Live preview | Small product mirror inside Settings only. |

## Logo treatment

- Use compact top-left logo lockup.
- Logo should feel like a product mark, not a huge splash object on every screen.
- Large logo use is acceptable only on Shell Home hero, empty states, onboarding, or brand sections.
- Do not invent a replacement logo in implementation.

## Edge / easter-egg treatment

The edge is not loud. It lives in small lines and doctrine:

```text
Nulls before conviction. Evidence before promotion.
Test before trust.
Every candidate starts untrusted.
Built for private research.
```

Do not turn this into danger cosplay, hacker clichés, gore, violent language, or attention-seeking chaos.

## Do / don't

| Do | Don't |
|---|---|
| Use dark matte depth. | Use white SaaS panels. |
| Keep gold restrained. | Use neon everywhere. |
| Use precise evidence copy. | Use “AI finds winners.” |
| Give new users a guided path. | Dump the whole platform at launch. |
| Show limitations clearly. | Hide ambiguity in hover-only detail. |
| Preserve local/private tone. | Make it feel cloud-dashboard generic. |

## Visual authority note

This board is sufficient for **Batch A docs/design authority**. Batch B/C screens still require high-fidelity preview review before implementation.
