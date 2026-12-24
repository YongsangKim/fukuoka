-- 04 · 관리자가 아닌 멤버도 보드에서 일정을 고칠 수 있게 한다. 여러 번 실행해도 안전.
-- 일정(schedule)만 바꿀 수 있고 날짜·멤버·여행 정보는 그대로 관리자만 고친다.
-- p_expected 가 지금 저장된 시각과 다르면(그사이 누가 고쳤으면) 아무것도 바꾸지 않고 빈 결과를 준다.
create or replace function public.fk_save_schedule(p_trip text, p_schedule jsonb, p_expected timestamptz)
returns table (id text, schedule jsonb, updated_at timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not public.fk_is_member() then
    raise exception 'not a member' using errcode = '42501';
  end if;
  return query
    update public.fk_trips t
    set schedule = p_schedule, updated_at = now(), updated_by = lower(coalesce(auth.jwt() ->> 'email', ''))
    where t.id = p_trip and t.updated_at = p_expected
    returning t.id, t.schedule, t.updated_at;
end $$;
revoke all on function public.fk_save_schedule(text, jsonb, timestamptz) from public, anon;
grant execute on function public.fk_save_schedule(text, jsonb, timestamptz) to authenticated;
