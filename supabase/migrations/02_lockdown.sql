-- 02 · 잠금. 새 보드(index.html·admin.html)를 main 에 합치는 순간에 실행한다. 여러 번 실행해도 안전.
-- 이 뒤로 데이터는 fk_members 에 있는 로그인 사용자만 읽고 쓴다. 옛 보드는 동작하지 않는다.

-- 01 실행 뒤 옛 admin 으로 일정을 고쳤다면, 새 admin 으로 고친 적이 없는 첫 여행에 한해 그 내용을 따라잡는다.
update public.fk_trips t
set header = t.header || h.data, schedule = s.data, updated_at = now()
from public.fk_board h, public.fk_board s
where t.id = 'fukuoka-2026-12' and t.updated_by is null
  and h.id = 'header' and s.id = 'schedule'
  and greatest(h.updated_at, s.updated_at) > t.updated_at;

do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies
           where schemaname = 'public' and tablename in ('fk_checks', 'fk_extra', 'fk_prep', 'fk_secret', 'fk_board')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

drop index if exists public.fk_checks_legacy_key;

create policy fk_member_all on public.fk_checks for all to authenticated using (public.fk_is_member()) with check (public.fk_is_member());
create policy fk_member_all on public.fk_extra  for all to authenticated using (public.fk_is_member()) with check (public.fk_is_member());
create policy fk_member_all on public.fk_prep   for all to authenticated using (public.fk_is_member()) with check (public.fk_is_member());
create policy fk_member_all on public.fk_secret for all to authenticated using (public.fk_is_member()) with check (public.fk_is_member());

create policy fk_board_read  on public.fk_board for select to authenticated using (public.fk_is_member());
create policy fk_board_write on public.fk_board for all to authenticated using (public.fk_is_admin()) with check (public.fk_is_admin());
