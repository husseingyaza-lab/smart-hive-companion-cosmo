# Smart Hive Companion 🐝

**A connected record-keeping workspace for smallholder beekeepers.**

> Build status (28 December 2026): event-period source recovered and integrated, pinned patched dependencies, verified production build, TypeScript and nine domain/demo tests, and verified two confirmed synthetic test accounts against the live Supabase data API. Production deployment: [Smart Hive Companion](https://smart-hive-companion.vercel.app). Browser-level sample walkthrough is separately labelled and does not store real records. No actual user impact or pilot is claimed. Public repo visibility and final video/submission are pending review.

Smart Hive Companion helps an apiary manager organise apiaries, register hives, record inspections, plan and document harvests, and track follow-up actions in one authenticated web application.

> This repository is the Cosmo Hacks 2026 Companion web app. It is a distinct product from the earlier Smart Hives sensor-monitoring simulator and IoT concept. It does not contain or connect to that project's simulator, firmware, telemetry, CAD, SMS flows or sensor interfaces.

## The problem

Hive care depends on regular observation and follow-through. When inspection notes are scattered across notebooks or memory, it can be difficult to review a particular colony's history, remember a follow-up visit, or prepare a useful record for an extension discussion. Smart Hive Companion provides a structured digital record for that work.

## Features

- Public fictional sample tour: try an inspection and follow-up without creating an account; data resets on refresh and is never sent to Supabase. The real workspace is connected and authenticated.

- Email/password account registration and sign-in through Supabase Auth.
- User-owned apiary profiles and hive register.
- Dated inspection logs with colony activity, brood/queen observations, stores status, concerns and follow-up dates.
- Planned and completed harvest records with a beekeeper-controlled readiness checklist.
- Follow-up task list with due-date status and completion tracking.
- Dashboard summaries, recent inspection activity and attention prompts derived from user-entered records.
- CSV and JSON export for consent-aware conversations with cooperatives, SACCOs or extension workers.
- Responsive mobile-first UI with a warm ivory, honey-amber, forest-green and charcoal design system.
- Supabase Row Level Security on every user-data table.

## Important limitations

- **Connected application:** an internet connection is required to sign in, load records and save changes. There is no offline mode or offline write queue.
- No physical sensors, hive telemetry, automated disease diagnosis, swarming prediction, real SMS delivery or hardware control.
- The harvest checklist records the beekeeper's own assessment. It does not certify that honey is ready.
- Dashboard alerts are derived from user-entered records, not measured hive conditions.
- Export does not automatically share data. Obtain permission before sending another beekeeper's records to an adviser or organisation.
- Illustrative imagery is not evidence of field testing, a pilot apiary or actual users.

## Tech stack

- Next.js 16 App Router + React + TypeScript
- Tailwind CSS 3
- Supabase Auth, Postgres and Row Level Security
- `@supabase/ssr` for cookie-based server sessions
- Vercel deployment target
- Vitest for domain helper tests

## Architecture

```text
Browser (responsive Next.js UI)
        │
        ├── Supabase Auth (email/password, cookie-backed session)
        │
        └── Supabase Data API (publishable key + authenticated JWT)
                   │
                   └── PostgreSQL tables + RLS
                       apiaries → hives → inspections / harvests
                       apiaries / hives → tasks
```

The browser uses a publishable key only. Supabase RLS enforces `auth.uid() = user_id` for select, insert, update and delete. Parent-child foreign keys include `user_id`, preventing a user from attaching their record to another account's apiary or hive. Never place a Supabase secret/service-role key in `NEXT_PUBLIC_*` or browser code.

## UI design system

| Token | Value | Use |
|---|---|---|
| Honey 50 | `#FFF9E8` | warm highlight surfaces |
| Honey 400 | `#DDA52E` | primary accent |
| Honey 600 | `#A86E13` | contrast text / accent |
| Forest 700 | `#24472F` | primary actions |
| Forest 900 | `#102719` | brand / navigation |
| Cream | `#FAF7EF` | application canvas |
| Charcoal | `#262820` | primary text |
| Muted | `#77796E` | secondary text |
| Line | `#E9E3D6` | borders |

Typography uses a system sans-serif stack for predictable rendering. Components include the forest sidebar, responsive top bar, summary cards, status pills, accessible forms, table/list views, empty states, loading states and attention alerts. Honeycomb geometry is used sparingly as a background texture.

## Apiculture imagery and credits

The dashboard and sign-in hero use an illustrative Unsplash photograph by **Vitaly Gariev**, titled “Beekeeper tending to a honeycomb with bees.” It is identified on Unsplash as free to use under the Unsplash License: [photo page](https://unsplash.com/photos/beekeeper-tending-to-a-honeycomb-with-bees-c8IOpdoEDt8). The image is not a photo of a Smart Hive Companion pilot or the user's apiary. If replacing it, preserve a source and licence record in `docs/IMAGE_CREDITS.md`.

## Setup

### Requirements

- Node.js 20.9+ (recommended current LTS)
- npm
- A **dedicated Supabase project** for Smart Hive Companion
- A GitHub account and (for deployment) a Vercel account

### 1. Install dependencies

```bash
npm ci
cp .env.example .env.local
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env.local
```

### 2. Configure Supabase

Create a new Supabase project specifically for this application. Do not reuse the OpportunityHub project or the earlier Smart Hives simulator project. In the Supabase project dashboard, copy:

- Project URL → `NEXT_PUBLIC_SUPABASE_URL`
- Publishable key → `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Paste them into `.env.local`. The publishable key is intended for browser use; do not add a secret/service-role key.

### 3. Apply the database migration

In the dedicated Supabase project, apply these versioned SQL files in order:

1. `supabase/migrations/202612230001_initial_schema.sql`
2. `supabase/migrations/202612230002_index_foreign_keys.sql`

The first migration creates the five application tables, ownership constraints, primary indexes, timestamp triggers, RLS policies and authenticated-role grants. The second adds covering indexes for composite foreign keys. For this current project, both migrations have already been applied. All five tables were verified with RLS enabled and four owner-scoped policies each; the Supabase security advisor returned no findings. A rollback-only two-owner SQL test verified owner inserts and reads across five tables, task update, cross-account isolation, foreign-key rejection and spoofed owner refusal. No fixtures persisted. The optional `supabase/seed-template.sql` is for a test account only; replace the placeholder UUID before running it. All seed data is fictional.

Current dedicated project: `smart-hive-companion` (EU Central), ref `jgtqjszwhwawrwbqlyrh`. The existing `opportunity-hub` project was not modified.

### 4. Configure Auth

In Supabase Authentication settings:

- Enable Email provider.
- Set Site URL to `http://localhost:3000` during local development.
- Add `http://localhost:3000/auth/callback` to allowed redirect URLs.
- For production, add the deployed Vercel domain and its `/auth/callback` URL.
- Keep email confirmation enabled for real accounts. Configure SMTP if deliverability or branded templates are needed.

### 5. Run locally

```bash
npm run dev
```

Open `http://localhost:3000`. Create a test account, confirm email if required, sign in, then create an apiary and at least one hive.

### 6. Verify

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Initialize a fresh public GitHub repository

Run these commands from the project folder after installing Git and GitHub CLI (`gh`). This creates a new, separate public repository and pushes the first event-period commit. Do not point it at the existing `smart-hives` repository.

```bash
git init
git add .
git commit -m "chore: start Smart Hive Companion for Cosmo Hacks 2026"
gh auth login
gh repo create smart-hive-companion --public --source=. --remote=origin --push
```

If the repository has already been created on GitHub, use `git remote add origin https://github.com/OWNER/smart-hive-companion.git` followed by `git push -u origin HEAD`.

## Folder structure

```text
smart-hive-companion/
├── app/
│   ├── (workspace)/       # authenticated application routes
│   │   ├── dashboard/
│   │   ├── apiaries/
│   │   ├── hives/
│   │   ├── inspections/
│   │   ├── harvests/
│   │   ├── tasks/
│   │   └── support-export/
│   ├── auth/callback/     # PKCE auth callback
│   ├── login/
│   ├── globals.css
│   └── layout.tsx
├── components/            # shell, auth form, workspace and UI primitives
├── docs/                  # QA, submission copy, demo script, AI disclosure
├── lib/
│   ├── domain.ts          # pure status/export helpers
│   ├── types.ts
│   └── supabase/          # browser, server and proxy clients
├── public/                # static assets
├── supabase/
│   ├── migrations/
│   └── seed-template.sql
├── tests/
├── proxy.ts
├── .env.example
├── package.json
└── tailwind.config.ts
```

## Competition provenance and separation

This app is a new Companion workflow with its own schema and codebase. It draws on the broader Smart Hives problem context (smallholder beekeeping and the need for better hive-care records), but it is not a port of the earlier sensor-monitoring simulator. No prior simulator code, firmware, CAD, sensor readings, telemetry, SMS implementation or dashboard is included here. The current repository's implementation must be committed during the official Cosmo Hacks build window and its commit history preserved. Any later use of prior research, generated text, code, photos, libraries or templates must be disclosed accurately.

## AI assistance disclosure

See [`docs/AI_ASSISTANCE_DISCLOSURE.md`](docs/AI_ASSISTANCE_DISCLOSURE.md). AI assistance was used for requirements refinement, UI structure, code drafting, SQL schema/RLS policy drafting, documentation and test planning. The participant must review, run, understand, test and be able to explain the final code. Update the disclosure with the actual tools, accepted/rejected suggestions, commits and any manual changes made during the event. Do not state that unexecuted tests or deployments passed.

## License

No open-source licence is assigned yet. Add a licence only after choosing the intended reuse terms.
