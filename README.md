# Christian Santarelli Portfolio

Static portfolio and project archive published at [seintian.altervista.org](https://seintian.altervista.org).

## Stack

- Next.js 16 (App Router, `output: "export"`, `trailingSlash: true`)
- React 19 and TypeScript 5
- Tailwind CSS v4 with CSS custom properties defined in `app/globals.css`
- `i18next` and `react-i18next` with `i18next-browser-languagedetector` (English and Italian)
- `next-themes` (light, dark, and system theme modes)
- `lucide-react` for minimal UI icons (menu, close, theme toggle)
- `nextjs-toploader` for route transition indication

No Google Fonts fetch, no runtime backend, and no client data-fetching library are used; all project, skill, experience, and education entries are statically compiled from `lib/data/` and `lib/locales/`.

## Features

- Typography, palette, and layout documented in [`DESIGN.md`](DESIGN.md)
- Featured systems grid and compact coursework/web archive
- Static per-project dossier pages (`app/[repo]/page.tsx`) with per-page `generateMetadata`, nested sub-project sections (`ProjectSubprojects.tsx`), figure galleries (`ProjectGallery.tsx`), and previous/next navigation
- Cross-section technology filtering (`ResonanceContext`) across skills, projects, and experience
- Client-side text filtering with explicit empty states and reset controls
- Bilingual UI (EN/IT) with localized CV links and post-hydration language detection
- Light/dark/system themes and keyboard navigation with `:focus-visible` outlines and `prefers-reduced-motion` support
- Zero third-party resources on page load, zero HTTP cookies, explicit-only `localStorage` persistence (`i18nextLng`, `theme`), `Referrer-Policy: same-origin`, and a bilingual GDPR notice at `/privacy/`

## Directory layout

```text
app/
  layout.tsx            # Root shell, Header, Footer, skip link
  globals.css           # Design tokens, base a11y rules, reduced motion
  page.tsx              # Home page sections
  not-found.tsx         # Custom static 404 page
  privacy/              # Bilingual GDPR privacy notice (/privacy/)
  [repo]/               # Statically generated project dossier pages
components/
  project/              # Dossier header, gallery, sub-projects, content sections, sidebar
  sections/             # Hero, Projects, Experience, Skills, Education
  ui/                   # Header, Footer, theme/language switchers, ContactButton
  ProjectCard.tsx       # Featured card and archive row components
  ExperienceTimeline.tsx
  EducationTimeline.tsx
hooks/                  # Mount state, localized CV URLs, mouse side-button nav
lib/
  context/              # ResonanceContext technology filter
  data/                 # Typed static portfolio entries
  locales/              # en.json and it.json copy
  formatText.tsx        # Inline backtick code-span rendering
  i18n.ts               # i18next initialization
public/                 # CVs, project WebP figures, SVG icons, Apache .htaccess
scripts/profile_sizes.py
types/portfolio.ts
```

## Development

Requires Node.js 20+.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```sh
npx tsc --noEmit
npm run lint
npm run build
```

`npm run build` exports static HTML/CSS/JS into `out/` and strips `.map` files via `postbuild`. Pushes to `main` deploy `./out/` to AlterVista via `.github/workflows/deploy.yml`.

## Contact

- Email: [seintian@altervista.org](mailto:seintian@altervista.org)
- GitHub: [github.com/Seintian](https://github.com/Seintian)
- LinkedIn: [linkedin.com/in/christian-santarelli-4290ab19a](https://linkedin.com/in/christian-santarelli-4290ab19a/)
