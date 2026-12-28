-- OPTIONAL DEMO SEED. Run only after creating a test account.
-- Replace the UUID below with the id of that test account from Authentication > Users.
-- These are fictional sample records, not field evidence or real beekeeper data.
do $$
declare demo_user uuid := 'REPLACE_WITH_TEST_AUTH_USER_UUID'::uuid;
       demo_apiary uuid := gen_random_uuid();
       hive_a uuid := gen_random_uuid();
       hive_b uuid := gen_random_uuid();
begin
  insert into public.apiaries(id,user_id,name,district,subcounty,notes)
  values (demo_apiary,demo_user,'Sample Namataba Apiary','Buikwe','Namataba','Fictional demonstration records only.');
  insert into public.hives(id,user_id,apiary_id,label,hive_type,installed_on,notes) values
    (hive_a,demo_user,demo_apiary,'H-001','Langstroth','2025-06-12','Sample colony record.'),
    (hive_b,demo_user,demo_apiary,'H-002','Kenyan Top Bar','2025-08-03','Sample colony record.');
  insert into public.inspections(user_id,hive_id,inspected_at,activity_status,brood_observations,stores_status,concern_flags,notes,action_required,follow_up_due_at)
  values (demo_user,hive_a,now()-interval '3 days','normal','observed','adequate','{}','Fictional sample: routine inspection.',false,null),
         (demo_user,hive_b,now()-interval '2 days','lower than expected','not assessed','low',array['stores concern'],'Fictional sample: recheck stores after forage period.',true,now()+interval '5 days');
  insert into public.tasks(user_id,apiary_id,hive_id,title,description,due_at,priority)
  values (demo_user,demo_apiary,hive_b,'Recheck stores in H-002','Fictional sample follow-up. Confirm observations during a real inspection.',now()+interval '5 days','normal');
  insert into public.harvests(user_id,hive_id,status,harvested_at,quantity,quantity_unit,method,readiness_checklist,readiness_notes)
  values (demo_user,hive_a,'planned',now()+interval '21 days',null,'kg','Not selected','{"0":false,"1":false,"2":false,"3":false,"4":false}'::jsonb,'Sample only. The beekeeper must make the actual readiness decision.');
end $$;
