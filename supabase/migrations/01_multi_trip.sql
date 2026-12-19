-- 01 · 여러 여행 지원 준비. 지금 운영 중인 옛 보드가 그대로 동작하는 추가 변경만 한다. 여러 번 실행해도 안전.

create table if not exists public.fk_members (
  email text primary key,
  name text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.fk_members enable row level security;

insert into public.fk_members (email, is_admin)
select lower(email), true from public.fk_admins
on conflict (email) do update set is_admin = true;

create or replace function public.fk_is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.fk_members m where m.email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
create or replace function public.fk_is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.fk_members m where m.is_admin and m.email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
grant execute on function public.fk_is_member() to authenticated;
grant execute on function public.fk_is_admin() to authenticated;

create table if not exists public.fk_trips (
  id text primary key,
  title text not null default '',
  start_date date,
  end_date date,
  members jsonb not null default '[]'::jsonb,
  header jsonb not null default '{}'::jsonb,
  schedule jsonb not null default '{}'::jsonb,
  info jsonb not null default '{"html":"","maps":""}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by text
);
alter table public.fk_trips enable row level security;

-- 첫 여행: fk_board 의 header·schedule 을 복사한다. 멤버 이름은 준비물 담당자 값에서 가져온다(정확한 값은 seed-local 로 덮어쓴다).
insert into public.fk_trips (id, title, start_date, end_date, members, header, schedule)
select 'fukuoka-2026-12',
       coalesce(nullif(h.data ->> 'title', ''), '후쿠오카 여행'),
       date '2026-12-15', date '2026-12-18',
       coalesce((select jsonb_agg(o order by o) from (select distinct owner as o from public.fk_prep where owner <> '' order by owner limit 2) q), '[]'::jsonb),
       h.data || jsonb_build_object('city', '후쿠오카'),
       s.data
from public.fk_board h, public.fk_board s
where h.id = 'header' and s.id = 'schedule'
on conflict (id) do nothing;

drop policy if exists fk_members_read on public.fk_members;
create policy fk_members_read on public.fk_members for select to authenticated using (public.fk_is_member());
drop policy if exists fk_members_write on public.fk_members;
create policy fk_members_write on public.fk_members for all to authenticated using (public.fk_is_admin()) with check (public.fk_is_admin());

drop policy if exists fk_trips_read on public.fk_trips;
create policy fk_trips_read on public.fk_trips for select to authenticated using (public.fk_is_member());
drop policy if exists fk_trips_write on public.fk_trips;
create policy fk_trips_write on public.fk_trips for all to authenticated using (public.fk_is_admin()) with check (public.fk_is_admin());

grant select, insert, update, delete on public.fk_members, public.fk_trips to authenticated;

-- 체크·링크·준비물에 여행 번호를 붙인다. 기존 행은 모두 첫 여행 것이다.
alter table public.fk_checks add column if not exists trip_id text not null default 'fukuoka-2026-12';
alter table public.fk_extra  add column if not exists trip_id text not null default 'fukuoka-2026-12';
alter table public.fk_prep   add column if not exists trip_id text not null default 'fukuoka-2026-12';

do $$
declare pk text;
begin
  if not exists (
    select 1 from pg_constraint c join pg_attribute a on a.attrelid = c.conrelid and a.attnum = any (c.conkey)
    where c.conrelid = 'public.fk_checks'::regclass and c.contype = 'p' and a.attname = 'trip_id'
  ) then
    select conname into pk from pg_constraint where conrelid = 'public.fk_checks'::regclass and contype = 'p';
    if pk is not null then execute format('alter table public.fk_checks drop constraint %I', pk); end if;
    alter table public.fk_checks add primary key (trip_id, key);
  end if;
end $$;

-- 옛 보드는 on_conflict=key 로 저장하므로 02(잠금)를 실행할 때까지 key 단독 유일 인덱스를 둔다.
create unique index if not exists fk_checks_legacy_key on public.fk_checks (key);

create index if not exists fk_extra_trip_idx on public.fk_extra (trip_id);
create index if not exists fk_prep_trip_idx on public.fk_prep (trip_id);
alter table public.fk_prep replica identity full;

-- 새 여행에 복사해 줄 준비물 기본 목록.
insert into public.fk_prep (category, title, mode, owner, done_a, done_b, memo, sort_order, trip_id)
select v.category, v.title, v.mode, '', false, false, '', v.ord, '_template'
from (values
  ('출발 전 확인', '여권 확인', 'both', 10),
  ('출발 전 확인', '항공권·예약 내역 확인', 'shared', 20),
  ('출발 전 확인', '현금 준비', 'shared', 30),
  ('출발 전 확인', '접이식 우산 챙기기', 'shared', 40),
  ('출발 전 확인', '출발 전날 밤 현지 날씨 확인', 'shared', 50),
  ('서류·통신', '입국 신청', 'both', 60),
  ('서류·통신', 'eSIM·로밍', 'both', 70),
  ('가방·지갑', '캐리어', 'shared', 80),
  ('가방·지갑', '보조 가방', 'shared', 90),
  ('가방·지갑', '동전지갑', 'shared', 100),
  ('가방·지갑', '지폐지갑', 'shared', 110),
  ('전자기기', '충전기', 'shared', 120),
  ('전자기기', '보조배터리', 'shared', 130),
  ('전자기기', '멀티탭', 'shared', 140),
  ('전자기기', '변환 플러그', 'shared', 150),
  ('세면·위생', '치약', 'shared', 160),
  ('세면·위생', '칫솔', 'both', 170),
  ('세면·위생', '손톱깎이', 'shared', 180),
  ('세면·위생', '폼클렌징', 'shared', 190),
  ('세면·위생', '데오드란트', 'shared', 200),
  ('세면·위생', '면봉', 'shared', 210),
  ('세면·위생', '마스크', 'shared', 220),
  ('약·상비품', '개인 상비약', 'both', 230),
  ('약·상비품', '대일밴드', 'shared', 240),
  ('약·상비품', '진통제', 'shared', 250),
  ('의류·신발·소품', '우양산', 'shared', 260),
  ('의류·신발·소품', '슬리퍼', 'shared', 270),
  ('의류·신발·소품', '안경', 'both', 280),
  ('의류·신발·소품', '선글라스', 'both', 290),
  ('의류·신발·소품', '양말', 'both', 300),
  ('의류·신발·소품', '속옷', 'both', 310),
  ('의류·신발·소품', '잠옷', 'both', 320)
) as v(category, title, mode, ord)
where not exists (select 1 from public.fk_prep where trip_id = '_template');

-- 옛 보드(anon)에는 기본 목록 행이 보이거나 바뀌지 않게 막는다. 02 에서 정책째 사라진다.
drop policy if exists fk_prep_hide_template_legacy on public.fk_prep;
create policy fk_prep_hide_template_legacy on public.fk_prep as restrictive for all to anon
  using (trip_id <> '_template') with check (trip_id <> '_template');

-- 여행별 공유 메모 (옛 암호 메모 fk_secret 을 대신한다). 멤버 누구나 읽고 고친다.
create table if not exists public.fk_memo (
  trip_id text primary key references public.fk_trips(id) on delete cascade,
  body text not null default '',
  updated_by text,
  updated_at timestamptz not null default now()
);
alter table public.fk_memo enable row level security;
drop policy if exists fk_member_all on public.fk_memo;
create policy fk_member_all on public.fk_memo for all to authenticated using (public.fk_is_member()) with check (public.fk_is_member());
grant select, insert, update, delete on public.fk_memo to authenticated;
