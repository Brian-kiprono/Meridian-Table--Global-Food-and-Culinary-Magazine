# Meridian Table

An international culinary magazine, recipe archive, global food atlas, and editorial publishing platform built with React, TypeScript, Vite, and Tailwind CSS.

## Overview

**Meridian Table** pairs broadsheet magazine art direction with practical culinary tools and a replaceable data/authentication architecture. All recipes, long-form stories, ingredient profiles, regional guides, and digital issues work immediately from local structured data while keeping database, authentication, storage, and email providers cleanly abstracted.

## Features

- **Editorial Front Page (`/`)**: Asymmetric cover spread, featured stories, seasonal monograph, tested recipe showcase, 7-region atlas preview, contributor directory, weekly popularity index, and newsletter subscription.
- **Culinary Library (`/recipes`, `/recipes/:slug`)**: Live filtering by category, region, dietary preference, time, skill level, and ingredient search. Individual recipes feature mathematically accurate serving scaling (separating proportional ingredients from fixed pan oils and "to taste" items), interactive ingredient checkboxes, step-by-step Cooking Mode, concurrent live kitchen timers, print-friendly layouts, allergen disclosures, and explicitly labeled nutritional estimates.
- **Culinary Journalism (`/stories`, `/stories/:slug`)**: Long-form editorial layouts with reading progress indicator, drop caps, pull quotes, figure captions, and technical footnotes.
- **Global Food Atlas (`/regions`, `/regions/:slug`)**: Lightweight interactive SVG world coordinate map highlighting regional diversity across Africa, Europe, Asia, North America, South America, Middle East, and Oceania.
- **Ingredient Encyclopedia (`/ingredients`, `/ingredients/:slug`)**: Botanical origins, flavor profiles, storage guidance, seasonality, and substitutions.
- **Contributors & Digital Issues (`/chefs`, `/issues`)**: Clearly labeled sample contributor directory and quarterly digital monograph reader with print-ready folio formatting.
- **Global Search (`/search` & `Cmd/Ctrl + K`)**: Accent-insensitive partial matching across recipes, stories, ingredients, regions, contributors, and issues.
- **Reader Account & Sandbox Editorial Desk (`/account`, `/editorial-desk`)**: Bookmarks, reading history, Zod-validated draft creation, status transitions (`draft`, `in_review`, `scheduled`, `published`, `archived`), and media MIME/size validation—explicitly distinguishing browser-local sandbox mode from backend-enforced production RBAC.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React
- **Validation**: Zod
- **Testing**: Vitest, React Testing Library, jsdom
- **Media Optimization**: Responsive `<picture>` delivery using generated AVIF (`480w`/`960w`/`1440w`), WebP, and JPG fallbacks

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+

## Installation & Local Development (Windows / macOS / Linux)

1. Open the repository folder in Visual Studio Code.
2. Copy the environment example if customizing providers:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server on port `3000`:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` in your browser.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server on port 3000 |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript compiler type checking (`tsc --noEmit`) |
| `npm run lint` | Run type & syntax verification (`tsc --noEmit`) |
| `npm run test` | Run Vitest unit and integration test suites |
| `npm run clean` | Remove build artifacts |

## Folder Structure

```text
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── providers/MagazineProvider.tsx
│   │   └── routes/router.tsx
│   ├── assets/images/          # Generated JPG + responsive AVIF & WebP sets
│   ├── components/             # Header, Footer, SearchOverlay, ResponsiveImage, Timers
│   ├── data/                   # Structured editorial content (recipes, stories, regions, etc.)
│   ├── features/               # Page modules (home, recipes, stories, regions, ingredients, etc.)
│   ├── lib/                    # Media asset registry & SEO/JSON-LD helpers
│   ├── schemas/                # Zod validation schemas
│   ├── services/               # Replaceable auth, database, storage, search, and email providers
│   ├── types/                  # TypeScript domain models
│   └── utils/                  # Culinary scaling & formatting helpers
├── tests/                      # Vitest unit & React Testing Library integration tests
├── .env.example
├── LICENSE
├── netlify.toml
└── vercel.json
```

## Environment Variables & Backend Activation

See `.env.example` for all supported variables. **Never prefix private secrets with `VITE_`**, as Vite exposes `VITE_*` variables to browser bundles.

- **Local Mode (Default)**: Works immediately with `VITE_DATA_PROVIDER="local"`. Bookmarks and editorial sandbox drafts persist in browser `localStorage` for demonstration only.
- **Production Auth & Database (Supabase or Firebase)**:
  1. Provision a Supabase project or Firebase project.
  2. Implement `IContentRepository` (`src/services/database/contentRepository.ts`) and `IAuthProvider` (`src/services/auth/authProvider.ts`) using your chosen SDK.
  3. Enforce Row Level Security (Supabase) or Firestore Security Rules so only authenticated `editor`/`administrator` roles can publish or mutate records.
- **Storage**: Implement `IMediaStorageProvider` (`src/services/storage/mediaStorage.ts`) with signed uploads to Supabase Storage, Firebase Storage, or Cloudflare R2 (5 MB limit, AVIF/WebP/JPEG/PNG allowlist enforced).
- **Contact & Submissions**: Set `VITE_CONTACT_ENDPOINT` to a serverless POST endpoint backed by your mail provider; when unset, validated forms provide a `mailto:` dispatch fallback.

## Deployment

### Vercel
`vercel.json` is preconfigured with `npm run build`, output directory `dist`, SPA URL rewrites, immutable asset caching, and security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`). Import the GitHub repository into Vercel and deploy.

### Netlify
`netlify.toml` is preconfigured with `npm run build`, publish directory `dist`, `/* -> /index.html` SPA fallback, asset caching, and security headers. Connect the GitHub repository in Netlify and deploy.

## Security & Asset Licensing

- No secrets or API keys are committed or bundled in client code.
- External URLs are validated; forms use Zod validation, honeypot spam checks, and submission rate limiting.
- Generated editorial photography in `src/assets/images/` was created specifically for this project's demonstration archive. Replace or add licensed photography in `src/lib/mediaAssets.ts` when publishing commercially.

## License

MIT License — see [LICENSE](./LICENSE).
