-- Keep video records in a dedicated library linked to programmes.
create table if not exists public.programme_video_highlights (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid not null references public.programmes(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  video_url text not null check (char_length(video_url) between 1 and 2048),
  display_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  constraint programme_video_highlights_programme_url_key unique (programme_id, video_url)
);

create index if not exists programme_video_highlights_order_idx
  on public.programme_video_highlights (programme_id, display_order, created_at);

alter table public.programme_video_highlights enable row level security;
grant select on public.programme_video_highlights to anon, authenticated;
grant insert, update, delete on public.programme_video_highlights to authenticated;

drop policy if exists "Published programme video highlights are public" on public.programme_video_highlights;
create policy "Published programme video highlights are public"
  on public.programme_video_highlights for select to anon, authenticated
  using (
    published = true
    and exists (
      select 1 from public.programmes p
      where p.id = programme_video_highlights.programme_id and p.published = true
    )
  );

drop policy if exists "Site admins manage programme video highlights" on public.programme_video_highlights;
create policy "Site admins manage programme video highlights"
  on public.programme_video_highlights for all to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

-- Preserve any highlights entered through the earlier programme editor.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'programmes' and column_name = 'video_highlights'
  ) then
    execute $migration$
      insert into public.programme_video_highlights (programme_id, title, video_url, display_order, published)
      select p.id,
             btrim(entry.item ->> 'title'),
             btrim(entry.item ->> 'url'),
             (entry.ordinality - 1)::integer,
             p.published
      from public.programmes p
      cross join lateral jsonb_array_elements(
        case when jsonb_typeof(p.video_highlights) = 'array' then p.video_highlights else '[]'::jsonb end
      ) with ordinality as entry(item, ordinality)
      where jsonb_typeof(entry.item) = 'object'
        and char_length(btrim(coalesce(entry.item ->> 'title', ''))) between 1 and 120
        and char_length(btrim(coalesce(entry.item ->> 'url', ''))) between 1 and 2048
      on conflict (programme_id, video_url) do nothing
    $migration$;
    alter table public.programmes drop column video_highlights;
  end if;
end;
$$;
