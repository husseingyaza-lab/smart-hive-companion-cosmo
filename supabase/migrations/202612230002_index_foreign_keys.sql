-- Cover composite foreign keys so referential checks remain efficient.
create index if not exists hives_apiary_owner_idx on public.hives(apiary_id,user_id);
create index if not exists inspections_hive_owner_idx on public.inspections(hive_id,user_id);
create index if not exists harvests_hive_owner_idx on public.harvests(hive_id,user_id);
create index if not exists tasks_apiary_owner_idx on public.tasks(apiary_id,user_id);
create index if not exists tasks_hive_owner_idx on public.tasks(hive_id,user_id);
create index if not exists tasks_inspection_owner_idx on public.tasks(source_inspection_id,user_id);
