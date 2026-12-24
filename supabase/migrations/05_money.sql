-- 05 · 예약(fk_book), 지출(fk_spend), 예산·환율·정산 묶음(fk_money). 여러 번 실행해도 안전.
-- id 는 화면에서 만들어 보낸다. 같은 저장이 다시 와도 한 건만 남는다. payer·share·grp 는 멤버 순서 번호.
create table if not exists public.fk_book (
  id text primary key,
  trip_id text not null references public.fk_trips(id) on delete cascade,
  kind text not null default '기타',
  title text not null,
  day date,
  at text not null default '',
  code text not null default '',
  link text not null default '',
  memo text not null default '',
  updated_by text not null default '',
  updated_at timestamptz not null default now()
);
create table if not exists public.fk_spend (
  id text primary key,
  trip_id text not null references public.fk_trips(id) on delete cascade,
  day date,
  title text not null default '',
  cat text not null default '기타',
  amount numeric(14,2) not null check (amount > 0),
  cur text not null default 'KRW' check (cur ~ '^[A-Z]{3}$'),
  payer int not null default 0 check (payer >= 0),
  share jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_by text not null default '',
  updated_at timestamptz not null default now()
);
create table if not exists public.fk_money (
  trip_id text primary key references public.fk_trips(id) on delete cascade,
  budget numeric(14,2) not null default 0,
  rate numeric(14,4) not null default 0,
  grp jsonb not null default '[]'::jsonb,
  updated_by text not null default '',
  updated_at timestamptz not null default now()
);
create index if not exists fk_book_trip_idx on public.fk_book (trip_id);
create index if not exists fk_spend_trip_idx on public.fk_spend (trip_id);

do $$
declare t text;
begin
  foreach t in array array['fk_book', 'fk_spend', 'fk_money'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('drop policy if exists fk_member_all on public.%I', t);
    execute format('create policy fk_member_all on public.%I for all to authenticated using (public.fk_is_member()) with check (public.fk_is_member())', t);
  end loop;
end $$;
