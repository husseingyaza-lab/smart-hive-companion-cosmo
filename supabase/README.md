# Supabase setup

1. Create a dedicated Supabase project for Smart Hive Companion. Do not reuse OpportunityHub or the earlier Smart Hives project.
2. Run `migrations/202612230001_initial_schema.sql` in SQL Editor.
3. Verify all five public tables have RLS enabled and authenticated CRUD grants.
4. Configure Auth email provider, Site URL and allowed callback URLs.
5. Test with two accounts before loading any real user data.
6. Optional: use `seed-template.sql` only in a test project after replacing the demo user UUID. The seed is fictional.
