-- Impact figures shown on the home page. Nothing appears until staff publish a figure.
create table if not exists public.impact_stats (
  id uuid primary key default gen_random_uuid(),
  value text not null check (char_length(value) between 1 and 20),
  label text not null check (char_length(label) between 1 and 80),
  note text not null default '' check (char_length(note) <= 160),
  display_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.impact_stats enable row level security;
revoke all on public.impact_stats from anon, authenticated;
grant select on public.impact_stats to anon, authenticated;
grant insert, update, delete on public.impact_stats to authenticated;
drop policy if exists "Public can read published impact_stats" on public.impact_stats;
create policy "Public can read published impact_stats"
  on public.impact_stats for select to anon, authenticated using (published = true);
drop policy if exists "Site admins manage impact_stats" on public.impact_stats;
create policy "Site admins manage impact_stats"
  on public.impact_stats for all to authenticated
  using ((select public.is_site_admin())) with check ((select public.is_site_admin()));
drop trigger if exists set_updated_at on public.impact_stats;
create trigger set_updated_at before update on public.impact_stats
  for each row execute function public.set_updated_at();

-- One complete sentence for the home page, so programme text is never cut off.
alter table public.programmes add column if not exists short_summary text not null default ''
  check (char_length(short_summary) <= 160);
update public.programmes p set short_summary = v.line
from (values
  ('workshops', 'Hands-on sessions where students and professionals build practical clinical skills.'),
  ('campaigns-and-outreaches', 'Campaigns in communities and schools that challenge stigma and share mental health information.'),
  ('peer-support-gathering', 'A safe, welcoming space to share experiences and encourage one another.'),
  ('conferences-and-seminars', 'Researchers, professionals and students share findings and new ideas.')
) as v(slug, line)
where p.slug = v.slug and p.short_summary = '';
