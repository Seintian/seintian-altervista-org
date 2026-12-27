# Design Direction: Christian Santarelli Portfolio

> Proposed direction written during the anti-slop redesign (no pre-existing `DESIGN.md` was present in the repository). Adjust any field here to steer future UI changes.

## Identity & Tone

Personal systems-engineering portfolio and technical project archive for tech leads, systems engineers, and technical recruiters. Grounded in an editorial monograph and engineering field-notes aesthetic inspired by technical journals (calm typography, hairline rules, honest evidence), not dark-neon SaaS templates.

- **Design Read:** Personal systems-engineering portfolio and technical dossier for tech leads and recruiters, in a calm editorial monograph style.
- **Dial:** `ENERGY 1 / RHYTHM 2 / MOTION 1`

## Palette (2 neutral cores + 1 accent)

All text pairings verified at >= 4.5:1 (WCAG AA) and interactive borders verified at >= 3.0:1 using `contrast-check.py`.

| Role | Light (Warm Paper) | Dark (Matte Graphite) | Purpose |
| --- | --- | --- | --- |
| `--bg` | `#F7F6F2` | `#111315` | Page canvas |
| `--surface` | `#FFFFFF` | `#191C20` | Primary elevated card/control fill |
| `--surface-muted` | `#EEEDE7` | `#22262C` | Code spans, subtle tag fills, hover wash |
| `--ink` | `#17191C` | `#F0EEE9` | Primary headings and body text |
| `--ink-muted` | `#4E555E` | `#A8B0BA` | Metadata, secondary copy, labels |
| `--rule` | `#DAD7CE` | `#2B3036` | Decorative hairline dividers |
| `--border-strong` | `#747067` | `#6A737E` | Interactive control borders (3:1+ non-text contrast) |
| `--accent` | `#1B4D7A` | `#7CB2E8` | Single deliberate accent: active filters, links, primary CTA, focus ring |
| `--accent-hover` | `#153E63` | `#98C4EE` | Hover state for primary CTA and links |
| `--accent-ink` | `#FFFFFF` | `#111315` | Foreground text on `--accent` fill |

## Typography (offline-safe, zero network fetch)

- **Display / Headings (`--font-serif`):** `"Iowan Old Style", "Bitstream Charter", "Palatino Linotype", "Book Antiqua", Georgia, serif`
  - Gives academic/technical-paper character without depending on Google Fonts or default sans clichés.
- **Body / UI (`--font-sans`):** `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
  - Fast native legibility across Linux, macOS, and Windows.
- **Technical / Indices / Dates (`--font-mono`):** `ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, "Liberation Mono", monospace`
  - Used strictly for section indices (`01` to `04`), tabular dates, code identifiers, and repo metadata.

## Layout & Rhythm

- Single-column container (`max-w-5xl`), generous vertical spacing between numbered sections (`01 Selected Projects`, `02 Experience`, `03 Technical Skills`, `04 Education & Certifications`).
- **Compositional breaks (RHYTHM 2):**
  - Hero: asymmetric split (intro + actions on left, compact factual index on right).
  - Projects: featured systems projects in a 2-column ruled grid; coursework and web archive in a flatter compact row list below.
  - Experience: single-column tabular ledger with date column beside description column.
  - Skills: category-by-row specification index with plain-text proficiency legend and toggleable cross-filtering.
  - Education: ruled academic entries with a left-accented thesis block linking to `/yatal`.
  - Project dossier pages (`/[repo]`): clean editorial reading column beside a sticky `<dl>` metadata rail, ending with previous/next dossier links.

## Radii, Elevation & Motion

- **Radii:** restrained (`4px` to `6px` for controls, cards, and tags). No pill-shaped everything; no `rounded-3xl` boxes.
- **Elevation:** flat surfaces separated by `1px` hairline rules. No ambient card shadows, no glassmorphism, no colored glows, no background grids.
- **Motion (`MOTION 1`):** color, border, and underline transitions only. No `animate-pulse`, no scroll-linked lines, no 3D card tilts, no cursor spotlights, no hover scaling. Respects `prefers-reduced-motion: reduce`.

## Identity Motif

- Numbered monospace section indices (`01` to `04`) paired with hairline rules and serif display headings, repeated consistently across the landing page and project dossier pages.

## Rules & Constraints

- No rainbow origin/category color palettes; distinguish origins (`University`, `Personal`, `Freelance`) with plain text labels.
- No fake metrics, placeholder stats, or buzzwords; every claim reflects the repository's real source data.
- Both Light and Dark modes remain fully functional via the header toggle (respecting system preference by default).
- Every interactive control stays keyboard-operable with a high-contrast `:focus-visible` ring and at least a 44px touch target on mobile.
