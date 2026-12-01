
create table if not exists public.analyses (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title_en text not null,
  title_pt text not null,
  period text,
  location text,
  summary_en text not null,
  summary_pt text not null,
  question_en text,
  question_pt text,
  methods_en text not null,
  methods_pt text not null,
  results_en text not null,
  results_pt text not null,
  source_name text not null,
  source_url text not null check (source_url ~ '^https://'),
  status text not null default 'draft' check (status in ('draft', 'published')),
  assets jsonb not null default '[]'::jsonb check (jsonb_typeof(assets) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.analyses enable row level security;

drop policy if exists "Public can read published analyses" on public.analyses;
create policy "Public can read published analyses"
  on public.analyses for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Owners can read their analyses" on public.analyses;
create policy "Owners can read their analyses"
  on public.analyses for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "Owners can insert their analyses" on public.analyses;
create policy "Owners can insert their analyses"
  on public.analyses for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "Owners can update their analyses" on public.analyses;
create policy "Owners can update their analyses"
  on public.analyses for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "Owners can delete their analyses" on public.analyses;
create policy "Owners can delete their analyses"
  on public.analyses for delete
  to authenticated
  using (user_id = auth.uid());

grant select on public.analyses to anon, authenticated;
grant insert, update, delete on public.analyses to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'analysis-assets',
  'analysis-assets',
  true,
  52428800,
  array[
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/tiff',
    'application/pdf',
    'text/csv',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/x-netcdf'
  ]
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read analysis assets" on storage.objects;
create policy "Public can read analysis assets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'analysis-assets');

drop policy if exists "Owners can upload analysis assets" on storage.objects;
create policy "Owners can upload analysis assets"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'analysis-assets'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Owners can update analysis assets" on storage.objects;
create policy "Owners can update analysis assets"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'analysis-assets'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'analysis-assets'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Owners can delete analysis assets" on storage.objects;
create policy "Owners can delete analysis assets"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'analysis-assets'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
