# Design Direction: Christian Santarelli Portfolio

Personal systems-engineering portfolio and technical project archive for engineers, hiring leads, and academic reviewers.

- **Direction:** Crisp light canvas framed by dark `#161a2b` header/footer chrome bands, cobalt `#2454cf` action accent, geometric display headings paired with system sans/mono, and `6px-12px` radii.
- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 1`

## Active Tokens (`app/globals.css`)

| Role | Light | Dark |
| --- | --- | --- |
| `--bg` | `#ffffff` | `#0f121d` |
| `--surface` | `#ffffff` | `#171c2b` |
| `--surface-muted` | `#f3f5fa` | `#1f263a` |
| `--ink` | `#1a1a1e` | `#eef1f8` |
| `--ink-muted` | `#595d68` | `#a8b2c9` |
| `--rule` | `#e2e8f0` | `#283047` |
| `--border-strong` | `#6b7280` | `#6d7894` |
| `--accent` | `#2454cf` | `#85a9ff` |
| `--accent-hover` | `#1d44aa` | `#a1beff` |
| `--accent-ink` | `#ffffff` | `#0f121d` |
| `--chrome-bg` | `#161a2b` | `#090b13` |
| `--chrome-surface` | `#222842` | `#141928` |
| `--chrome-ink` | `#f4f6fb` | `#f4f6fb` |
| `--chrome-muted` | `#b6c0d8` | `#b6c0d8` |
| `--chrome-border` | `#66759c` | `#66759c` |

## Typography & Media

- Headings (`--font-serif` alias): `"Avenir Next", Futura, system-ui, ...`
- Body (`--font-sans`): `system-ui, -apple-system, "Segoe UI", Roboto, ...`
- Code & metadata (`--font-mono`): `ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, ...`
- Project figures (`public/images/projects/<slug>/*.webp`): self-hosted WebP assets with intrinsic dimensions, `loading="lazy"`, concise captions, and native `<dialog>` lightbox.

## Constraints

- Zero external network requests on page load, zero HTTP cookies, explicit-only `localStorage`.
- Both Light and Dark modes keep >= 4.5:1 text contrast and >= 3.0:1 UI border contrast.
- Keep copy concise and factual: metadata chips carry origin, date, and team details rather than repeating them in prose.
