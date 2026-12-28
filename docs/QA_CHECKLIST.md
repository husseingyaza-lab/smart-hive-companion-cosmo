# Manual QA and release checklist

Use a dedicated test Supabase project and two separate test accounts (A and B). Record date, browser/device, result and evidence for each check. Do not use real beekeeper personal data in the test seed.

## Environment and build

- [ ] Copy `.env.example` to `.env.local` and set the dedicated project URL and publishable key.
- [ ] Confirm no secret/service-role key appears in the browser bundle, `.env.example`, Git history or screenshots.
- [ ] Run `npm install`, `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
- [ ] Confirm the app loads at `http://localhost:3000` with a valid environment.
- [ ] Confirm a missing/invalid environment produces a clear configuration error rather than fake demo data.

## Authentication

- [ ] Register Account A with a test email and password.
- [ ] Confirm the email and return through `/auth/callback`.
- [ ] Sign out and sign in again.
- [ ] Refresh a protected route; session should persist.
- [ ] Open a protected route in a private window; it should redirect to `/login`.
- [ ] Attempt an incorrect password; the user should see an error without a stack trace.
- [ ] Sign out; browser should return to `/login`.

## CRUD and cloud persistence (Account A)

- [ ] Create an apiary with district and optional sub-county.
- [ ] Edit the apiary and verify updated values.
- [ ] Archive the apiary; it should disappear from active lists.
- [ ] Create a new apiary and two hives of different types.
- [ ] Edit a hive and archive it.
- [ ] Add an inspection with each structured observation and a concern flag.
- [ ] Add an inspection with a follow-up date; verify dashboard attention logic.
- [ ] Edit an inspection and verify the history reflects the change.
- [ ] Add a planned harvest and a completed harvest; verify quantity and readiness checklist persist.
- [ ] Add a task, change status to completed, reopen it, and delete it.
- [ ] Sign out, sign back in and verify records remain in Supabase.
- [ ] Sign in on a second browser/device using Account A; verify records are available there.
- [ ] Export CSV and JSON; parse both files and check all five tables are represented.

## RLS isolation (critical)

- [ ] Create Account B in a separate browser session.
- [ ] Confirm Account B sees no Account A apiaries, hives, inspections, harvests or tasks.
- [ ] Attempt direct Data API select of Account A rows using Account B's JWT; no rows should be returned.
- [ ] Attempt to update or delete an Account A row as Account B; operation must affect zero rows.
- [ ] Attempt to insert a hive referencing Account A's apiary while setting Account B as `user_id`; composite FK must reject it.
- [ ] Attempt to insert a child inspection for Account A's hive as Account B; composite FK/RLS must reject it.
- [ ] Confirm anon role cannot read or write user tables.
- [ ] Review Supabase Security / Database Advisors; resolve all critical findings before public release.

## UX and responsive behaviour

- [ ] Test mobile viewport around 360×800: sidebar menu opens/closes, no horizontal page overflow.
- [ ] Test tablet and desktop widths; navigation and tables remain usable.
- [ ] Confirm keyboard navigation, visible focus, labels and validation messages.
- [ ] Confirm empty states render with no records.
- [ ] Confirm loading and save-failure states are visible.
- [ ] Simulate a failed network request; UI must report failure and not falsely claim saved.
- [ ] Confirm image alt text and photo credit are present.
- [ ] Confirm illustrative images are not described as actual user/pilot evidence.
- [ ] Confirm the harvest checklist does not claim automated readiness or diagnosis.

## Vercel deployment

- [ ] Import the fresh public GitHub repository into Vercel.
- [ ] Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_APP_URL` in Vercel Environment Variables.
- [ ] Deploy Preview and Production.
- [ ] Add production domain and `/auth/callback` to Supabase Auth URL configuration.
- [ ] Verify sign-up, email confirmation, sign-in and sign-out on production domain.
- [ ] Repeat basic CRUD and RLS checks against production project using test accounts.
- [ ] Verify no secrets in deployment logs or client bundle.
- [ ] Save deployment URL, build log, migration version and test evidence in the project handover.

## Competition submission checks

- [ ] Confirm public GitHub repo contains only the new Companion codebase and has event-period commits.
- [ ] Confirm README setup steps work from a clean clone.
- [ ] Confirm AI disclosure and image credits are complete and accurate.
- [ ] Record a real 2–3 minute screen demo; begin with “College/University”.
- [ ] Distinguish sample data from field evidence and explain the no-offline limitation.
- [ ] Confirm Devpost division is College/University and country is Uganda.
