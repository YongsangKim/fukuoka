-- 로그인 방식으로 바꿀 때 빠진 멤버 권한: 체크와 직접 추가한 항목
-- 행 접근은 02_lockdown.sql 의 fk_member_all 정책이 등록된 멤버로 제한한다
grant select, insert, update, delete on public.fk_checks, public.fk_extra to authenticated;
