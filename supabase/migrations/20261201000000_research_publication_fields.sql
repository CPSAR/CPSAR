-- Add publication metadata to the existing resource library without changing or deleting records.
alter table public.resources
  add column if not exists body text not null default '',
  add column if not exists authors text not null default '',
  add column if not exists publication_date date,
  add column if not exists journal text not null default '',
  add column if not exists doi text not null default '';
