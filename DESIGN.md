---
name: El Juri-Portfolio
description: Pizarra personal para ver tu patrimonio hoy — tiza, celeste y vidrio sobre pizarra oliva.
colors:
  ink: "#14150f"
  slate-deep: "#0e0f0a"
  surface: "#1b1c14"
  surface-raised: "#24261c"
  surface-glass: "rgba(20, 21, 15, 0.72)"
  paper: "#e8e4d4"
  chalk-dust: "#e8e4d4"
  celeste: "#6badc9"
  celeste-dim: "#4a8fad"
  peso: "#c9a227"
  profit: "#8fd4a8"
  loss: "#d97a5f"
  muted: "#a8a290"
  subtle: "#6b6858"
  border: "#33352a"
  border-light: "#40422f"
  crypto-accent: "#a78bfa"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontWeight: 600
    fontStyle: italic
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(1.875rem, 5vw, 2.25rem)"
    fontWeight: 600
    fontStyle: italic
    lineHeight: 1.1
  title:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    letterSpacing: "0.15em"
  mono-data:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontVariantNumeric: tabular-nums
rounded:
  sm: "0.5rem"
  md: "0.75rem"
  full: "9999px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.celeste}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.5rem"
  button-primary-hover:
    backgroundColor: "#7ec0db"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1rem"
  card:
    backgroundColor: "{colors.surface-glass}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1rem"
  field-input:
    backgroundColor: "rgba(14, 15, 10, 0.6)"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1rem"
---

# Design System: El Juri-Portfolio

## Overview

**Creative North Star: "El Juri-Portfolio"**

A personal chalkboard for one owner's book of holdings — not a broker terminal, not a SaaS dashboard. The interface reads as olive-black slate under soft chalk: Fraunces numerals with hand-drawn underlines, dusty glass cards floating on the board, and cool Río Celeste marks for actions and Argentine-market accents. Gold peso ticks and muted green profit tones carry financial meaning without shouting.

Quiet and tactile. Depth comes from glass-on-slate (backdrop blur, tonal borders) rather than neon glow or heavy drop shadows. Motion is chalk dust settling and lines drawing in — never bounce or confetti. The product explicitly rejects fintech light mode, purple SaaS gradients, and generic multi-tenant dashboard chrome.

**Key Characteristics:**

- Dark olive slate base (`#0e0f0a` → `#14150f`) with a framed pizarra edge and subtle chalk noise texture
- Hero totals in italic Fraunces with animated chalk underline SVG (`ChalkHeroNumber`)
- Glass cards: `surface-glass` + 12px blur + celeste-tinted hairline borders
- Río Celeste (`#6badc9`) for primary actions, nav active state, focus rings, and AR-market section rules
- Category color dots and left rules: crypto violet, AR celeste, plazo gold, efectivo green
- Tabular IBM Plex Mono for amounts, labels, and uppercase section stamps
- Spanish UI copy; density comfortable on phone and laptop

## Colors

Warm-dark chalkboard with cool marks and semantic financial hues.

### Primary

- **Río Celeste** (`#6badc9`): Primary accent — buttons, active nav, focus outlines, chalk underlines, AR-market section rules. Display name evokes Argentine sky chalk on slate.
- **Río Celeste Dim** (`#4a8fad`): Deeper celeste for subdued emphasis when full accent would compete with hero numbers.

### Secondary

- **Peso Gold** (`#c9a227`): Plazo fijo category, peso/dólar ticks, warm radial glow in the pizarra background. Secondary warmth against cool celeste.

### Tertiary

- **Crypto Violet** (`#a78bfa`): Crypto category dot, section rule, and chart series only — not a global accent.

### Neutral

- **Slate Deep** (`#0e0f0a`): Page background bottom gradient anchor.
- **Ink** (`#14150f`): Core dark surface, scrollbar track, primary button text on celeste.
- **Surface** (`#1b1c14`): Solid panel base when glass is not used.
- **Surface Raised** (`#24261c`): Hover rows, ghost button hover fill.
- **Surface Glass** (`rgba(20, 21, 15, 0.72)`): Default card and modal panel fill with blur.
- **Chalk Dust / Paper** (`#e8e4d4`): Primary text on dark (`paper`, `chalk-dust` are the same value).
- **Muted** (`#a8a290`): Secondary body text, field labels, quantity columns.
- **Subtle** (`#6b6858`): Tertiary text, placeholders, timestamps.
- **Border** (`#33352a`): Default dividers, ghost button borders, section rule default.
- **Border Light** (`#40422f`): Hover border escalation, scrollbar thumb.

### Semantic

- **Profit Green** (`#8fd4a8`): Positive P/L badges and efectivo section rule.
- **Loss Terracotta** (`#d97a5f`): Negative P/L badges and loss-toned modal headers.

### Named Rules

**The Río Celeste Sparrow Rule.** Celeste appears on actions, focus, active navigation, and one category lane (mercado AR). It is not wallpaper — rarity keeps the board readable.

**The Category Lane Rule.** Asset-class color lives in dots, left rules, and chart series. Never recolor the whole card background by category.

## Typography

**Display Font:** Fraunces (Georgia, serif) — italic chalk voice for product title and hero numbers.

**Body Font:** DM Sans (system-ui, sans-serif) — UI labels, buttons, descriptions.

**Label/Mono Font:** IBM Plex Mono — amounts, sort chips, section stamps, dólar ticker.

**Character:** Editorial chalk meets operator clarity. Display type is expressive but numbers stay tabular-mono for scanability.

### Hierarchy

- **Display** (Fraunces 600 italic, `text-4xl`–`text-6xl`, leading-none): Net-worth hero via `ChalkHeroNumber` and page title `El Juri-Portfolio`.
- **Headline** (Fraunces 600 italic, `text-3xl`–`text-4xl`): Modal titles via `font-chalk`.
- **Title** (DM Sans 600, `text-xl`): Row names, semibold controls.
- **Body** (DM Sans 400, `1rem`, ~65ch in prose blocks): Descriptions and primary UI copy.
- **Body Small** (DM Sans 400, `0.875rem` / `text-sm`): Banner text, subtitles, secondary sentences.
- **Caption** (IBM Plex Mono 400, `0.75rem` / `text-xs`): Sort chips, filter chips, compact amounts and USD approximations.
- **Label** (IBM Plex Mono 400, `0.625rem`, uppercase, `tracking-[0.15em]`): `field-section-label`, observatory stamp.

### Named Rules

**The Chalk vs Mono Split Rule.** Fraunces owns identity and hero scale; IBM Plex Mono owns every number the user compares. Do not put portfolio totals in body sans.

**The Observatory Stamp Rule.** Small uppercase mono labels (`Observatorio financiero`, sort keys) set context; they never compete with hero numerals in size or weight.

## Layout

Single-column app shell with `container mx-auto`, `max-w-7xl`, horizontal padding `px-3 sm:px-4`, vertical `py-4 sm:py-8`. Header stacks on mobile; user chip + `AppNav` wrap on small screens; action buttons (`Salir`, hide values, settings, add) form a second row or trailing group.

Main surfaces: hero total + currency selector, category breakdown, filter chips with sliding indicator, sortable holding list (`HoldingRow`), dólar ticker (`DolarQuotes`). Evolución route reuses the same shell and card vocabulary.

Spacing rhythm: `0.5rem` tight gaps in toolbars, `1rem`–`1.5rem` between sections, `1.5rem` modal interior padding. Lists use row padding `py-3 px-3 sm:px-4` with `border-b border-border/60`.

Responsive: FAB for add when header button scrolls off-screen; asset actions fade in on hover on desktop, always visible on touch; collapsible row detail via `collapse-region` grid animation.

## Elevation & Depth

Flat-by-default slate with glass lift — not Material elevation stacks.

Depth is conveyed by: (1) `backdrop-filter: blur(12px–16px)` on cards and modals, (2) celeste-tinted hairline borders at ~12–15% opacity, (3) subtle radial gradients on `PizarraBackground` (celeste top-left, peso bottom-right), (4) hover shadow on asset cards only at `0 4px 24px rgba(14, 15, 10, 0.4)` with border brightening.

Modal overlay: `rgba(0,0,0,0.6)` + 4px blur. No colored drop shadows on buttons except optional `shadow-celeste/20` on FAB.

### Named Rules

**The Glass Not Glow Rule.** Surfaces gain presence through blur and border tint, not outer glow or gradient fills on containers.

**The Hover Shadow Rule.** Box shadows appear on interactive asset rows at hover (desktop), not on static summary cards at rest.

## Shapes

Soft chalk corners: `0.5rem` (8px) on buttons, inputs, banners; `0.75rem` (12px) on cards and modals. Full pills for user avatar, category dots, modal icon circles, FAB.

Pizarra frame: thick outer border `#1f2013/60` (10–14px), inner hairline `#3f4132/25` with `rounded-sm` inset — evokes classroom board trim without skeuomorphic wood assets.

Chalk underline: organic SVG path under hero numbers, stroke celeste, `strokeLinecap: round`, animated dash draw.

Section rules: 3px left border on category blocks (`section-rule--crypto|argentine|plazo|efectivo`).

Inputs and ghost buttons use 1px borders; primary button is borderless fill.

## Components

### Buttons

- **Shape:** Gently rounded chalk corners (`0.5rem`).
- **Primary:** Río Celeste fill, ink text, semibold; hover `#7ec0db`; focus 2px celeste outline offset 2px; disabled 50% opacity.
- **Ghost:** Transparent, muted text, `border-border`; hover raised surface + paper text + `border-light`.
- **FAB:** Primary circle `w-14 h-14`, celeste shadow tint, `active:scale-95`.

### Chips / Tabs

- **Filter chips:** Sliding pill indicator behind group (`useSlidingIndicator`); inactive muted border, active `bg-celeste/15 text-celeste border-celeste/30`.
- **Sort chips:** Mono `text-xs`, same active/inactive pattern as nav links.
- **Nav (`AppNav`):** Card-wrapped pill links; active celeste tint; focus-visible celeste outline.

### Cards / Containers

- **Corner Style:** `0.75rem`.
- **Background:** `surface-glass` or `card-raised` for elevated panels.
- **Border:** `1px solid rgba(107, 173, 201, 0.12–0.15)`.
- **Internal Padding:** `0.75rem 1rem` default card; modals `1.5rem`.

### Inputs / Fields

- **Style:** Dark glass field `rgba(14,15,10,0.6)`, celeste hairline border, `0.5rem` radius.
- **Focus:** Border celeste + `box-shadow 0 0 0 1px celeste`; no default outline ring on input itself.
- **Labels:** `field-label` muted 0.875rem; section labels mono uppercase with top border.

### Navigation

- Two-route pill nav inside a card: Activos / Evolución.
- Active: celeste/15 background, celeste text, celeste/30 border.
- Mobile: same component, wraps with header controls.

### Chalk Hero Number (signature)

- Label: subtle mono uppercase wide tracking.
- Value: Fraunces italic large with `chalk-dust-in` animation on change.
- SVG chalk underline with `chalk-figure` draw animation.
- Secondary value: muted mono below.

### Holding Row

- Category color dot (8px circle).
- Expandable detail with `collapse-region` height animation.
- Desktop: edit/delete actions opacity 0 → 1 on row hover.

### Modal

- Overlay fade + panel scale-in (`modal-overlay-in`, `modal-panel-in`).
- `ModalHeader`: circular tone icon (celeste/profit/loss/peso at 15% bg), chalk title, subtle subtitle.

### Status & Badges

- `badge-profit` / `badge-loss`: 14% tint background, semantic text color.
- `status-banner`: compact rounded row for sync/IOL errors.

## Do's and Don'ts

### Do:

- **Do** keep the page on dark slate with paper text and glass cards — the board is always night mode.
- **Do** use Río Celeste for one primary action per viewport region and for focus-visible outlines (2px, offset 2px).
- **Do** render money and quantities in IBM Plex Mono with `tabular-nums`.
- **Do** use category colors only in dots, left rules, and chart series keys — not full-card backgrounds.
- **Do** respect `prefers-reduced-motion`: chalk draw, ticker, and modal animations already collapse to static states.
- **Do** write UI copy in Spanish and keep the observatory / personal portfolio voice from the header.

### Don't:

- **Don't** introduce light backgrounds, white cards, or default Tailwind gray palettes — breaks the pizarra.
- **Don't** use purple gradients, neon glow, or fintech "pro dashboard" chrome — anti-reference for this product.
- **Don't** put hero-scale Fraunces on dense tables or every heading — reserve it for identity and net-worth moments.
- **Don't** add drop shadows to static summary cards at rest — depth is glass and hover-only shadow on rows.
- **Don't** treat crypto violet as a second global accent alongside celeste — it is category-scoped only.
- **Don't** fabricate marketing claims, testimonials, or multi-user SaaS patterns — the product is one private book.
