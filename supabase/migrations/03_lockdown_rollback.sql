-- 03 · 02 되돌리기. 옛 보드가 다시 동작하는 상태(02 이전 정책)로 복구한다. 여러 번 실행해도 안전.
-- 주의: 옛 보드는 첫 여행(trip_id 'fukuoka-2026-12')만 본다. 새 보드로 만든 다른 여행 데이터는 지워지지 않고 그대로 남는다.

do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies
           where schemaname = 'public' and tablename in ('fk_checks', 'fk_extra', 'fk_prep', 'fk_secret', 'fk_board')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

create policy fk_open_all on public.fk_checks for all to anon, authenticated using (true) with check (true);
create policy fk_open_all on public.fk_extra  for all to anon, authenticated using (true) with check (true);
create policy fk_open_all on public.fk_prep   for all to anon, authenticated using (true) with check (true);

create policy fk_secret_read   on public.fk_secret for select to public using (true);
create policy fk_secret_insert on public.fk_secret for insert to public with check (true);
create policy fk_secret_update on public.fk_secret for update to public using (true) with check (true);

create policy fk_board_read  on public.fk_board for select to anon, authenticated using (true);
create policy fk_board_write on public.fk_board for all to authenticated
  using (exists (select 1 from public.fk_admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))))
  with check (exists (select 1 from public.fk_admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))));

create policy fk_prep_hide_template_legacy on public.fk_prep as restrictive for all to anon
  using (trip_id <> '_template') with check (trip_id <> '_template');

do $$
begin
  create unique index if not exists fk_checks_legacy_key on public.fk_checks (key);
exception when unique_violation then
  raise notice '다른 여행에 같은 key 가 있어 옛 보드용 유일 인덱스를 만들지 못했어요. 옛 보드 체크 저장이 안 될 수 있어요.';
end $$;
