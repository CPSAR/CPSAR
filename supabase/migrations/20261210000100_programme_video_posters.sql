-- Store a representative frame from each uploaded programme video in the same
-- private bucket, then expose it only when its video and programme are public.
alter table public.programme_video_highlights
  add column if not exists poster_path text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'programme_video_highlights_poster_path_check'
      and conrelid = 'public.programme_video_highlights'::regclass
  ) then
    alter table public.programme_video_highlights
      add constraint programme_video_highlights_poster_path_check
      check (
        poster_path is null
        or poster_path ~ '^programme-video-posters/[a-fA-F0-9-]{36}[.]webp$'
      );
  end if;
end;
$$;

update storage.buckets
set allowed_mime_types = array['video/mp4', 'video/webm', 'video/quicktime', 'image/webp']
where id = 'cpsar-programme-videos';

drop policy if exists "Published programme video files are readable" on storage.objects;
create policy "Published programme video files are readable"
  on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'cpsar-programme-videos'
    and exists (
      select 1
      from public.programme_video_highlights v
      join public.programmes p on p.id = v.programme_id
      where (
          v.storage_path = storage.objects.name
          or v.poster_path = storage.objects.name
        )
        and v.published = true
        and p.published = true
    )
  );
