# Devpost Submission Copy — Smart Hive Companion

> Draft only. Before submission, replace any statements that do not match the tested, deployed build and add verified accomplishments.

## Tagline

**Every hive has a story. Keep its care, history and next steps in one place.**

## Inspiration

Smallholder beekeepers manage living colonies through repeated observations, seasonal decisions and timely follow-up. Yet useful details can end up scattered across notebooks, loose records and memory. When a beekeeper needs to revisit what happened in one hive or prepare for a discussion with an extension worker or cooperative, finding a clear history can be difficult. We wanted to make that everyday management work easier to organise without pretending that software can replace a beekeeper's judgement.

## What it does

Smart Hive Companion is a connected web workspace for managing apiaries and hive-care records. A beekeeper can register apiaries and individual hives, log inspections, record planned and completed harvests, keep a beekeeper-led harvest checklist, and track follow-up tasks. The dashboard highlights overdue tasks and concerns that the user has recorded. Users can export their records as CSV or JSON for a consent-aware discussion with a cooperative, SACCO or extension worker.

## How we built it

We built the application with Next.js, React, TypeScript and Tailwind CSS. Supabase provides email/password authentication and PostgreSQL storage. Row Level Security policies scope all five data tables to the authenticated owner, while composite foreign keys ensure that hive and apiary relationships cannot cross user accounts. The interface uses a warm ivory, honey-amber, forest-green and charcoal visual system with apiculture imagery. The application requires internet access; it does not claim offline operation.

## Challenges we ran into

A key design challenge was keeping the application useful without overstating what its records mean. Inspection observations are user-entered and are not a veterinary diagnosis. The harvest checklist helps a beekeeper record their own assessment but does not decide whether honey is ready. Another challenge was making cloud access secure: the schema uses ownership constraints and RLS on every user-data table, and must be tested with separate accounts before release. We also kept this Companion product separate from the earlier Smart Hives sensor-monitoring simulator and IoT concept.

## Accomplishments that matter

The MVP brings apiary setup, hive registration, inspection history, harvest records, follow-up actions and community export into one workflow. It is designed for mobile-first use and a connected account model, with explicit privacy boundaries and a clear record of what the application does not do. The 28 December production build, TypeScript check and nine domain/demo tests passed. Two confirmed synthetic accounts tested five record types and cross-account data isolation using the live API. Authenticated production routes returned HTTP 200. A separately labelled fictional sample tour allows judges to try the inspection workflow without sharing any real data. No field validation or measured impact is claimed.

## What's next

We want to review the inspection language with practising Ugandan beekeepers, test the workflow with consent from a small group, improve export formats for extension support, and evaluate whether optional group sharing would be valuable. Those are future steps, not completed user research or measured impact.

## Built with

Next.js · React · TypeScript · Tailwind CSS · Supabase Auth · PostgreSQL · Row Level Security · Vercel · Vitest

## Division

College/University

## AI and prior-work disclosure

AI assistance was used for requirements refinement, UI/UX planning, code drafting, SQL/RLS drafting, test planning and documentation. The participant must verify and be able to explain the final implementation. The Companion app is a new, separate record-management product informed by the broader Smart Hives problem context; it does not reuse the previous simulator dashboard, firmware, sensor telemetry, CAD or SMS flows. See `docs/AI_ASSISTANCE_DISCLOSURE.md` for the detailed disclosure and update it with actual implementation and verification evidence.
