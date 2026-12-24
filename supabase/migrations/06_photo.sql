-- 06 · 여행 사진. 사진 파일은 관리자의 구글 드라이브에 있고 여기에는 목록만 둔다. 여러 번 실행해도 안전.
create table if not exists public.fk_photo (
  id text primary key,
  trip_id text not null references public.fk_trips(id) on delete cascade,
  file_id text not null,
  name text not null default '',
  mime text not null default '',
  day date,
  taken text not null default '',
  by_name text not null default '',
  uid uuid not null,
  created_at timestamptz not null default now()
);
create index if not exists fk_photo_trip_idx on public.fk_photo (trip_id);

-- 구글 연결 열쇠와 여행별 폴더. 서버 함수만 읽는다(멤버·관리자 화면에서도 못 읽음).
create table if not exists public.fk_drive (
  id int primary key default 1 check (id = 1),
  refresh_token text not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.fk_drive_folder (
  trip_id text primary key references public.fk_trips(id) on delete cascade,
  folder_id text not null
);

alter table public.fk_photo enable row level security;
alter table public.fk_drive enable row level security;
alter table public.fk_drive_folder enable row level security;
revoke all on public.fk_photo, public.fk_drive, public.fk_drive_folder from anon, authenticated;
grant select on public.fk_photo to authenticated;
grant all on public.fk_photo, public.fk_drive, public.fk_drive_folder to service_role;
-- 서버 함수가 폴더 이름으로 쓸 여행 제목을 읽는다
grant select on public.fk_trips to service_role;
drop policy if exists fk_member_read on public.fk_photo;
create policy fk_member_read on public.fk_photo for select to authenticated using (public.fk_is_member());

create or replace function public.fk_drive_ready() returns boolean
language sql stable security definer set search_path = ''
as $$ select public.fk_is_member() and exists (select 1 from public.fk_drive) $$;
revoke all on function public.fk_drive_ready() from public, anon;
grant execute on function public.fk_drive_ready() to authenticated;
