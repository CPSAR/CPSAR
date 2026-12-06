-- Store uploaded programme video files in Supabase Storage and their object paths in Postgres.
alter table public.programme_video_highlights
  add column if not exists storage_path text;

alter table public.programme_video_highlights
  alter column video_url drop not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'programme_video_highlights_source_check'
      and conrelid = 'public.programme_video_highlights'::regclass
  ) then
    alter table public.programme_video_highlights
      add constraint programme_video_highlights_source_check
      check (video_url is not null or storage_path is not null);
  end if;
end;
$$;

create unique index if not exists programme_video_highlights_storage_path_key
  on public.programme_video_highlights (storage_path)
  where storage_path is not null;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'cpsar-programme-videos',
  'cpsar-programme-videos',
  false,
  104857600,
  array['video/mp4', 'video/webm', 'video/quicktime']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Site admins upload CPSAR programme videos" on storage.objects;
create policy "Site admins upload CPSAR programme videos"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'cpsar-programme-videos' and (select public.is_site_admin()));

drop policy if exists "Site admins delete CPSAR programme videos" on storage.objects;
create policy "Site admins delete CPSAR programme videos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'cpsar-programme-videos' and (select public.is_site_admin()));

drop policy if exists "Published programme video files are readable" on storage.objects;
create policy "Published programme video files are readable"
  on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'cpsar-programme-videos'
    and exists (
      select 1
      from public.programme_video_highlights v
      join public.programmes p on p.id = v.programme_id
      where v.storage_path = storage.objects.name
        and v.published = true
        and p.published = true
    )
  );

-- Keep earlier YouTube/Vimeo records readable while new admin entries use uploaded files.
