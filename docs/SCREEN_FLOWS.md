# Screen design specification

## Design tokens

- Canvas: `cream #FAF7EF`; cards: white; borders: `line #E9E3D6`.
- Brand: `forest-900 #102719`, `forest-700 #24472F`; primary action is forest green.
- Accent: `honey-400 #DDA52E`; pale honey surfaces use `honey-50 #FFF9E8`.
- Text: `charcoal #262820`; secondary: `muted #77796E`.
- Typography: system sans-serif; 12px eyebrow labels, 14px body, 30–36px page titles, 20px card headings.
- Layout: desktop 256px left sidebar + flexible content; mobile collapsible drawer + 72px top bar.
- Components: 16–24px rounded cards, 44px minimum touch targets, status pills, search, confirmation prompts, modal/drawer forms, skeleton/loading state, alert banner, empty-state illustration.

## Landing / authentication

Split layout on desktop: full-height apiculture photograph and brand story on the left; sign-in/sign-up card on the right. On mobile, show compact brand mark, form and privacy note. Fields: email and password (minimum 8 characters). Supabase email confirmation is required if enabled. Redirect authenticated users to Dashboard.

## Dashboard

Photographic hero with short promise and Add record action. Below: four summary cards (apiaries, active hives, open follow-ups, harvest records). Two-column section: Needs attention (overdue tasks and inspection concerns) and Recent inspections. Lower support cards remind users to keep observations consistent and share records with consent. Alerts are computed from stored user entries only.

## Apiaries

Searchable responsive card grid. Each card shows apiary name, district/sub-county, active hive count and notes. Create/edit fields: name, district, optional sub-county and notes. Archive hides an apiary from active lists while retaining data. No exact GPS coordinates are collected.

## Hive register

Searchable table (mobile scroll wrapper) with hive label, apiary, type, install date and edit/archive actions. Form fields: apiary, unique local label, type (Langstroth, Kenyan Top Bar, Traditional, Other), optional installation date and notes. Hive belongs to one user-owned apiary.

## Inspection logging

Chronological cards with hive, date, activity status, brood/queen observation, stores status, concern flags, notes and follow-up state. Form includes structured selects and optional concern flags. Follow-up date is enabled when action required is selected. No disease diagnosis or automatic colony-health score.

## Harvest records

Cards distinguish planned and completed entries. Form fields: hive, status, date, optional quantity/unit, method, notes, and five beekeeper-led checklist prompts. Checklist records what the user confirms; it never outputs a readiness verdict.

## Follow-up tasks

List sorted by due date, with overdue/upcoming/completed state. Users can mark tasks complete/reopen or delete them. Tasks can be linked to an apiary and/or hive. Task status is a workflow state, not a biological alert.

## Community / extension export

Provide CSV bundle and JSON bundle download. Explain that the app does not automatically share. Before sharing, obtain permission, review sensitive notes/location details and explain the difference between observations and diagnosis. Group accounts and extension-worker logins are out of scope for this MVP.
