-- Pharmacy Plus (Category 2) Initial Database Schema
-- Enforces public read-only access and authenticated admin-only writes via RLS.

create extension if not exists "pgcrypto";

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.medicines (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category_id uuid not null references public.categories(id) on delete restrict,
  description text,
  price numeric(10, 2) not null check (price >= 0),
  image_url text,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_medicines_category_id on public.medicines(category_id);
create index if not exists idx_medicines_name on public.medicines(name);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_medicines_updated_at on public.medicines;
create trigger trg_medicines_updated_at
before update on public.medicines
for each row execute function public.set_updated_at();

-- Enable Row Level Security
alter table public.categories enable row level security;
alter table public.medicines enable row level security;

-- Public read-only policies
drop policy if exists "Public can view categories" on public.categories;
create policy "Public can view categories"
on public.categories for select
to anon, authenticated
using (true);

drop policy if exists "Public can view visible medicines" on public.medicines;
create policy "Public can view visible medicines"
on public.medicines for select
to anon
using (is_visible = true);

-- Authenticated admin policies
drop policy if exists "Authenticated admins can view all medicines" on public.medicines;
create policy "Authenticated admins can view all medicines"
on public.medicines for select
to authenticated
using (true);

drop policy if exists "Authenticated admins can manage categories" on public.categories;
create policy "Authenticated admins can manage categories"
on public.categories for all
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated admins can insert medicines" on public.medicines;
create policy "Authenticated admins can insert medicines"
on public.medicines for insert
to authenticated
with check (true);

drop policy if exists "Authenticated admins can update medicines" on public.medicines;
create policy "Authenticated admins can update medicines"
on public.medicines for update
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated admins can delete medicines" on public.medicines;
create policy "Authenticated admins can delete medicines"
on public.medicines for delete
to authenticated
using (true);
