-- Smart Hive Companion: connected cloud data model.
-- Every user-owned table has RLS and user_id ownership. Never disable RLS in production.
create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end;
$$;

create table if not exists public.apiaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (length(trim(name)) between 2 and 120),
  district text not null check (length(trim(district)) between 2 and 100),
  subcounty text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (id, user_id)
);
create table if not exists public.hives (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  apiary_id uuid not null,
  label text not null check (length(trim(label)) between 1 and 80),
  hive_type text not null default 'Langstroth' check (hive_type in ('Langstroth','Kenyan Top Bar','Traditional','Other')),
  installed_on date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (id, user_id),
  unique (user_id,apiary_id,label),
  constraint hives_apiary_owner_fk foreign key (apiary_id,user_id) references public.apiaries(id,user_id) on delete cascade
);
create table if not exists public.inspections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  hive_id uuid not null,
  inspected_at timestamptz not null default now(),
  activity_status text not null check (activity_status in ('normal','lower than expected','unusually high','not assessed')),
  brood_observations text not null check (brood_observations in ('observed','concern noted','not assessed')),
  stores_status text not null check (stores_status in ('adequate','low','uncertain','not assessed')),
  concern_flags text[] not null default '{}',
  notes text,
  action_required boolean not null default false,
  follow_up_due_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id,user_id),
  constraint inspections_hive_owner_fk foreign key (hive_id,user_id) references public.hives(id,user_id) on delete cascade,
  constraint inspection_followup_consistency check (action_required or follow_up_due_at is null)
);
create table if not exists public.harvests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  hive_id uuid not null,
  status text not null check (status in ('planned','completed')),
  harvested_at timestamptz,
  quantity numeric(10,2) check (quantity is null or quantity >= 0),
  quantity_unit text not null default 'kg' check (quantity_unit in ('kg','g','litres','other')),
  method text,
  readiness_checklist jsonb not null default '{}'::jsonb,
  readiness_notes text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id,user_id),
  constraint harvests_hive_owner_fk foreign key (hive_id,user_id) references public.hives(id,user_id) on delete cascade
);
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  apiary_id uuid,
  hive_id uuid,
  title text not null check (length(trim(title)) between 2 and 180),
  description text,
  due_at timestamptz,
  status text not null default 'open' check (status in ('open','completed')),
  priority text not null default 'normal' check (priority in ('low','normal','high')),
  source_inspection_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tasks_apiary_owner_fk foreign key (apiary_id,user_id) references public.apiaries(id,user_id) on delete cascade,
  constraint tasks_hive_owner_fk foreign key (hive_id,user_id) references public.hives(id,user_id) on delete cascade,
  constraint tasks_inspection_owner_fk foreign key (source_inspection_id,user_id) references public.inspections(id,user_id) on delete cascade
);

create index if not exists apiaries_user_active_idx on public.apiaries(user_id,archived_at);
create index if not exists hives_user_apiary_idx on public.hives(user_id,apiary_id,archived_at);
create index if not exists inspections_user_hive_date_idx on public.inspections(user_id,hive_id,inspected_at desc);
create index if not exists harvests_user_hive_date_idx on public.harvests(user_id,hive_id,created_at desc);
create index if not exists tasks_user_status_due_idx on public.tasks(user_id,status,due_at);

create trigger apiaries_updated_at before update on public.apiaries for each row execute function public.set_updated_at();
create trigger hives_updated_at before update on public.hives for each row execute function public.set_updated_at();
create trigger inspections_updated_at before update on public.inspections for each row execute function public.set_updated_at();
create trigger harvests_updated_at before update on public.harvests for each row execute function public.set_updated_at();
create trigger tasks_updated_at before update on public.tasks for each row execute function public.set_updated_at();

alter table public.apiaries enable row level security;
alter table public.hives enable row level security;
alter table public.inspections enable row level security;
alter table public.harvests enable row level security;
alter table public.tasks enable row level security;

create policy "apiaries_select_own" on public.apiaries for select to authenticated using ((select auth.uid()) = user_id);
create policy "apiaries_insert_own" on public.apiaries for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "apiaries_update_own" on public.apiaries for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "apiaries_delete_own" on public.apiaries for delete to authenticated using ((select auth.uid()) = user_id);

create policy "hives_select_own" on public.hives for select to authenticated using ((select auth.uid()) = user_id);
create policy "hives_insert_own" on public.hives for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "hives_update_own" on public.hives for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "hives_delete_own" on public.hives for delete to authenticated using ((select auth.uid()) = user_id);

create policy "inspections_select_own" on public.inspections for select to authenticated using ((select auth.uid()) = user_id);
create policy "inspections_insert_own" on public.inspections for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "inspections_update_own" on public.inspections for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "inspections_delete_own" on public.inspections for delete to authenticated using ((select auth.uid()) = user_id);

create policy "harvests_select_own" on public.harvests for select to authenticated using ((select auth.uid()) = user_id);
create policy "harvests_insert_own" on public.harvests for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "harvests_update_own" on public.harvests for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "harvests_delete_own" on public.harvests for delete to authenticated using ((select auth.uid()) = user_id);

create policy "tasks_select_own" on public.tasks for select to authenticated using ((select auth.uid()) = user_id);
create policy "tasks_insert_own" on public.tasks for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "tasks_update_own" on public.tasks for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "tasks_delete_own" on public.tasks for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.apiaries, public.hives, public.inspections, public.harvests, public.tasks from anon;
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.apiaries, public.hives, public.inspections, public.harvests, public.tasks to authenticated;
