# Design Direction: Christian Santarelli Portfolio

> Updated with live `antislop-pixel` reference measurements (2026-12-27). The current live CSS still implements the interim Warm Paper serif theme documented under **Current Implementation**; the **Measured Reference Direction** below is ready for confirmation before rebuilding visuals.

## Identity & Tone

Personal systems-engineering portfolio and technical project archive for tech leads, systems engineers, and technical recruiters.

- **Design Read:** Personal systems-engineering archive and technical dossier site, shifting from calm editorial serif toward a sharper, high-contrast systems publication inspired by working Rust/systems engineers.
- **Target Dial (Reference Direction):** `ENERGY 2 / RHYTHM 3 / MOTION 1`
- **Current Live Dial:** `ENERGY 1 / RHYTHM 2 / MOTION 1`

## Reference Candidates Evaluated (`antislop-pixel`)

| Candidate | Status | Viewport Captured | What It Contributes / Why Chosen or Rejected |
| --- | --- | --- | --- |
| `https://fasterthanli.me` | **Primary** | `1520x848` (`3598px` full, dsf `1.25`, 331 elements) | Crisp white canvas anchored by dark `#161a2b` header/footer bands, saturated cobalt `#2454cf` accent, left-date article index, compact 3-up active projects strip, and grounded `6px-8px` radii. Fits a low-level Rust/C systems archive. |
| `https://rauno.me` | Rejected (secondary craft note only) | `1520x848` (`6056px` full, dsf `1.25`, 187 elements) | Experimental infinite canvas (`#ededed` + `#ffff02`, `85px` body / `720px` `h3` measured). Great micro-interaction craft, unsuitable as a readable structured project dossier. |

## Measured Reference Tokens (`https://fasterthanli.me`)

Extracted strictly by `antislop-pixel` `capture.py` + `spec.py` (unmeasured properties omitted):

```css
:root {
  --color-bg: #ffffff;
  --color-surface-1: #000000;
  --color-surface-2: #2454cf;
  --color-surface-3: #161a2b;
  --color-surface-4: rgba(255, 255, 255, 0.07);
  --color-surface-5: #f3f5fa;
  --color-text: #1a1a1e;
  --color-text-2: #636363;
  --color-text-3: #16171c;
  --color-text-4: #2454cf;
  --color-border: #e2e8f0;
  --color-border-2: #161a2b;
  --color-border-3: #e3e7f0;
  --color-accent: #2454cf;
  --font-body: "Source Sans 3", sans-serif;
  --font-display: Jost, Futura, sans-serif;
  --text-h1: 65.2467px;
  --text-h2: 25.9504px;
  --text-h3: 17.7946px;
  --text-body: 12.6045px;
  --leading-body: 21.1755px;
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --space-gap-1: 4.44864px;
  --space-gap-2: 6.67296px;
  --space-gap-3: 8.15584px;
  --space-gap-4: 14.8288px;
  --space-gap-5: 16.3117px;
  --shadow-1: rgba(0, 0, 0, 0.12) 0px 1px 2px 0px, rgba(255, 255, 255, 0.12) 0px 1px 0px 0px inset;
}
```

### Measured Font Stack & GDPR Adaptation

- Reference loads `Figtree (300 900)`, `Source Sans 3 (200 900)`, and `Jost (100 900)`.
- **GDPR constraint:** This portfolio makes zero third-party requests on page load. If adopting this direction, either self-host subsetted WOFF2 files for `Jost` / `Source Sans 3` (matching `fasterthanli.me`'s approach) or pair local system geometric sans (`Futura`, `"Avenir Next"`, `system-ui`) with system monospace (`ui-monospace`). Never load Google Fonts from a CDN.

### Reference Layout Rhythm (`RHYTHM 3`)

- **Dark structural masthead (`#161a2b`)** framing stark white reading space (`#ffffff`).
- **Large left-aligned intro** + compact primary link bar (no boxed spec-sheet clutter).
- **Featured lead card** (latest/flagship thesis or systems release, single `#2454cf` CTA).
- **Date-indexed compact archive table** (`MMM DD, YYYY` | bold title + concise 1-2 line summary | key tag/metric).
- **Compact active-work shelf** (3-up or 2-up low-chrome project blocks separated by `#e3e7f0` hairlines).
- **Dark structured footer (`#161a2b`)** holding direct external links and privacy link.

## Current Implementation (Active Until Rebuild Confirmed)

All text pairings currently in `app/globals.css` are verified >= 4.5:1 (WCAG AA) and interactive borders >= 3.0:1:

| Role | Light (Warm Paper) | Dark (Matte Graphite) |
| --- | --- | --- |
| `--bg` | `#F7F6F2` | `#111315` |
| `--surface` | `#FFFFFF` | `#191C20` |
| `--surface-muted` | `#EEEDE7` | `#22262C` |
| `--ink` | `#17191C` | `#F0EEE9` |
| `--ink-muted` | `#4E555E` | `#A8B0BA` |
| `--rule` | `#DAD7CE` | `#2B3036` |
| `--border-strong` | `#747067` | `#6A737E` |
| `--accent` | `#1B4D7A` | `#7CB2E8` |
| `--accent-hover` | `#153E63` | `#98C4EE` |
| `--accent-ink` | `#FFFFFF` | `#111315` |

## Cross-Repo Differentiation

| Repo | Reference Source | Canvas & Accent | Radius & Elevation | Dial |
| --- | --- | --- | --- | --- |
| `seintian-altervista-org` | `fasterthanli.me` | `#ffffff` + `#161a2b` bands + `#2454cf` | `6px-8px`, flat + subtle 1px inset | `ENERGY 2 / RHYTHM 3 / MOTION 1` |
| `crowdfunding-protocol` | `juicebox.money` (+ `opencollective.com`) | `#fff7e8` warm cream + `#4864c8` | `8px-12px`, soft `0 6px 10px` card lift | `ENERGY 2 / RHYTHM 2 / MOTION 1` |
| `qday-aevum` | `moderntreasury.com` (+ `tigerbeetle.com` dark) | `#ffffff` / `#f8f5f4` + `#151515` + `#29735c`/`#bae0cf` | `2px-4px`, inset `1px` crisp rings | `ENERGY 2 / RHYTHM 3 / MOTION 1` |

## Rules & Constraints

- Zero external network requests on load, zero HTTP cookies, explicit-only `localStorage`.
- Both Light and Dark modes remain functional, accessible, and WCAG AA verified.
- Keep copy human and direct: let metadata chips carry origin/date/team info instead of repeating course names or raw git commit counts inside every paragraph.
