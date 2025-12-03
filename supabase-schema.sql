-- Supabase에서 실행할 SQL 스키마
-- Supabase Dashboard > SQL Editor에서 이 내용을 복사해서 실행하세요

-- problems 테이블 생성
create table if not exists problems (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  url text not null,
  platform text not null check (platform in ('programmers', 'baekjoon')),
  category text not null,
  solved_at timestamp with time zone not null default now(),
  memo text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- 인덱스 생성 (검색 성능 향상)
create index if not exists idx_problems_category on problems(category);
create index if not exists idx_problems_platform on problems(platform);
create index if not exists idx_problems_solved_at on problems(solved_at desc);

-- RLS (Row Level Security) 비활성화 (개인 프로젝트이므로)
alter table problems disable row level security;

-- updated_at 자동 업데이트 트리거
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_problems_updated_at
  before update on problems
  for each row
  execute function update_updated_at_column();
