create extension if not exists "pgcrypto";

create table if not exists public.demo_candidates (
  candidate_id text primary key,
  name text not null,
  target_role text not null,
  headline text not null,
  bio text not null,
  top_skills text[] not null default '{}',
  bonus_signals text[] not null default '{}',
  gaps text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.demo_projects (
  project_id text primary key,
  title text not null,
  summary text not null,
  stack text[] not null default '{}',
  evidence jsonb not null default '{}'::jsonb,
  preview_mode text not null,
  deployment_status text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.demo_candidate_projects (
  candidate_id text not null references public.demo_candidates(candidate_id) on delete cascade,
  project_id text not null references public.demo_projects(project_id) on delete cascade,
  primary key (candidate_id, project_id)
);

create table if not exists public.demo_scout_runs (
  run_id uuid primary key default gen_random_uuid(),
  recruiter_label text not null default 'Recruiter Demo',
  jd_text text not null,
  extracted_criteria jsonb not null,
  ranked_results jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.demo_shortlists (
  shortlist_id uuid primary key default gen_random_uuid(),
  recruiter_label text not null default 'Recruiter Demo',
  candidate_id text not null references public.demo_candidates(candidate_id) on delete cascade,
  saved_at timestamptz not null default now()
);

create index if not exists demo_candidates_target_role_idx on public.demo_candidates(target_role);
create index if not exists demo_projects_evidence_gin_idx on public.demo_projects using gin (evidence);
create index if not exists demo_shortlists_recruiter_idx on public.demo_shortlists(recruiter_label);

alter table public.demo_candidates enable row level security;
alter table public.demo_projects enable row level security;
alter table public.demo_candidate_projects enable row level security;
alter table public.demo_scout_runs enable row level security;
alter table public.demo_shortlists enable row level security;

create policy demo_candidates_read on public.demo_candidates for select using (true);
create policy demo_projects_read on public.demo_projects for select using (true);
create policy demo_candidate_projects_read on public.demo_candidate_projects for select using (true);
create policy demo_scout_runs_demo_all on public.demo_scout_runs for all using (true) with check (true);
create policy demo_shortlists_demo_all on public.demo_shortlists for all using (true) with check (true);
