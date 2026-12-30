create table if not exists public.portfolios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  data jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.portfolios enable row level security;

create policy "Users can view their own portfolios"
  on public.portfolios for select using (auth.uid() = user_id);

create policy "Anyone can view published portfolios"
  on public.portfolios for select using (is_published = true);

create policy "Users can create their own portfolios"
  on public.portfolios for insert with check (auth.uid() = user_id);

create policy "Users can update their own portfolios"
  on public.portfolios for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can delete their own portfolios"
  on public.portfolios for delete using (auth.uid() = user_id);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger portfolios_updated_at
before update on public.portfolios
for each row execute procedure public.set_updated_at();

create index if not exists portfolios_published_slug_idx
  on public.portfolios (slug) where is_published = true;
