# DESIGN_TOKENS.md — NullForge

Project: NullForge / ResearchCore
Generated: 2026-07-08
Artifact status: DESIGN_AUTHORITY_DRAFT_FOR_OWNER_REVIEW
Authority: Design authority package after approved D4B/D4D visual exploration; not implementation authority by itself.
Remote truth note: GitHub main may still be stale at M1/WB-T001; uploaded/local M8Z and approved design artifacts are unmerged working evidence.
Hard boundary: No code implementation, M9/private alpha, workspace activation, dataset import, bridge expansion, dependency/Tauri permission change, push, merge, release, packaging, AI/model activation, broker/live behavior, or trading/financial/product-validation claim is authorized by this pack.

## Token status

These are semantic design tokens for implementation planning. Exact values may be tuned during frontend implementation to match screenshots, but the **roles and hierarchy** should not be changed casually.

## Color tokens

```json
{
  "color": {
    "bg": {
      "app": "#05070B",
      "appDepth": "#070B11",
      "sidebar": "#080D14",
      "topbar": "#05070B",
      "footer": "#05070B"
    },
    "surface": {
      "base": "#0B111A",
      "raised": "#101721",
      "card": "#121A24",
      "cardHover": "#16202C",
      "glass": "rgba(18, 26, 36, 0.72)",
      "inset": "#0A0F16"
    },
    "border": {
      "subtle": "rgba(224, 232, 245, 0.08)",
      "medium": "rgba(224, 232, 245, 0.14)",
      "strong": "rgba(224, 232, 245, 0.22)",
      "focusGold": "rgba(226, 177, 62, 0.82)"
    },
    "accent": {
      "gold": "#D9A93A",
      "goldSoft": "#F2C85B",
      "goldMuted": "#8F6B25",
      "cyanTrace": "#5AAEB8"
    },
    "text": {
      "primary": "#F4F0E6",
      "secondary": "#B9C0CA",
      "muted": "#7C8490",
      "inverse": "#05070B",
      "gold": "#F2C85B"
    },
    "status": {
      "pass": "#4AC66D",
      "passBg": "rgba(74, 198, 109, 0.12)",
      "hold": "#D9A93A",
      "holdBg": "rgba(217, 169, 58, 0.13)",
      "reject": "#E05A4F",
      "rejectBg": "rgba(224, 90, 79, 0.13)",
      "info": "#5AAEB8",
      "infoBg": "rgba(90, 174, 184, 0.12)",
      "neutral": "#9098A4",
      "neutralBg": "rgba(144, 152, 164, 0.10)"
    }
  }
}
```

## Typography tokens

| Token | Use | Suggested size/weight |
|---|---|---|
| `type.appTitle` | NULLFORGE lockup | 28–32 / 700 |
| `type.productSubtitle` | Local Research Workbench | 14–16 / 400 |
| `type.screenTitle` | Page title | 28–34 / 600 |
| `type.screenSubtitle` | Screen description | 15–17 / 400 |
| `type.sectionTitle` | Panel heading | 18–20 / 600 |
| `type.cardTitle` | Card title | 16–18 / 600 |
| `type.body` | Normal UI copy | 14–16 / 400 |
| `type.caption` | Metadata/help | 12–13 / 400 |
| `type.badge` | Status badges | 11–12 / 600 |
| `type.mono` | IDs/paths/hashes only | 12–13 / 500 |

## Spacing tokens

```json
{
  "space": {
    "2xs": 4,
    "xs": 8,
    "sm": 12,
    "md": 16,
    "lg": 24,
    "xl": 32,
    "2xl": 48,
    "3xl": 64
  }
}
```

## Radius tokens

| Token | Value | Use |
|---|---:|---|
| `radius.xs` | 6 | small controls |
| `radius.sm` | 8 | buttons / badges |
| `radius.md` | 12 | rows / cards |
| `radius.lg` | 16 | primary panels |
| `radius.xl` | 20 | hero/shell surfaces |
| `radius.pill` | 999 | pills/toggles |

## Shadow / depth tokens

```text
shadow.panel = 0 12px 40px rgba(0,0,0,0.28)
shadow.card = 0 8px 28px rgba(0,0,0,0.22)
shadow.focus = 0 0 0 1px rgba(226,177,62,0.55), 0 0 24px rgba(226,177,62,0.08)
```

## Layout tokens

| Token | Use |
|---|---|
| `layout.sidebarWidth` | 300–320 px in desktop preview. |
| `layout.topbarHeight` | 90–104 px. |
| `layout.footerHeight` | 56–64 px. |
| `layout.contentMax` | Use available desktop width; avoid narrow web container feel. |
| `layout.panelGap` | 24–32 px. |
| `layout.cardGap` | 16–24 px. |

## Density tokens

| Density | Meaning | Use now? |
|---|---|---|
| Clean | More breathing room; best for focus and first-run screens. | Default. |
| Balanced | More information; returning-user workbench. | Later option. |
| Expert | Dense professional cockpit. | Settings-only, not default. |

## Motion tokens

Use restrained transitions only:

```text
motion.fast = 120ms
motion.normal = 180ms
motion.slow = 260ms
easing.standard = cubic-bezier(0.2, 0, 0, 1)
```

Respect reduce-motion in Settings / Appearance.

## Token anti-rules

```text
No raw colors inside components except token definitions.
No bright white app background.
No neon accents by default.
No status by color alone; pair color with text/icon.
No gold overload; accent gold is precious.
```
