-- Store optional, ordered YouTube/Vimeo video highlights on each programme.
-- Programme rows already restrict public reads to published records via RLS.
alter table public.programmes
  add column if not exists video_highlights jsonb not null default '[]'::jsonb
  check (jsonb_typeof(video_highlights) = 'array');
