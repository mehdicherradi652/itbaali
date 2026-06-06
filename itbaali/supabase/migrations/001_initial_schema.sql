-- ITBAALI initial schema
create extension if not exists "uuid-ossp";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company_name text,
  phone text,
  city text,
  role text default 'customer' check (role in ('customer', 'admin', 'staff')),
  locale text default 'fr' check (locale in ('ar', 'fr', 'en')),
  created_at timestamptz default now()
);

create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.category_translations (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references categories(id) on delete cascade,
  locale text not null check (locale in ('ar', 'fr', 'en')),
  name text not null,
  description text,
  unique(category_id, locale)
);

create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  category_id uuid references categories(id),
  base_price numeric(10,2),
  min_quantity int default 1,
  turnaround_days int default 5,
  is_customizable boolean default true,
  is_active boolean default true,
  image_url text,
  created_at timestamptz default now()
);

create table if not exists public.product_translations (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade,
  locale text not null check (locale in ('ar', 'fr', 'en')),
  name text not null,
  description text,
  specs jsonb default '{}',
  unique(product_id, locale)
);

create table if not exists public.quote_requests (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id),
  reference_code text unique not null,
  status text default 'pending' check (status in (
    'pending', 'reviewing', 'quoted', 'accepted', 'rejected', 'expired'
  )),
  contact_name text not null,
  contact_email text not null,
  contact_phone text not null,
  company_name text,
  city text,
  notes text,
  total_estimate numeric(10,2),
  valid_until date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.quote_items (
  id uuid primary key default uuid_generate_v4(),
  quote_id uuid references quote_requests(id) on delete cascade,
  product_id uuid references products(id),
  quantity int not null,
  options jsonb default '{}',
  unit_price numeric(10,2),
  file_url text,
  notes text
);

-- RLS
alter table public.profiles enable row level security;
alter table public.quote_requests enable row level security;

create policy "Public read active products" on public.products
  for select using (is_active = true);

create policy "Anyone can create quotes" on public.quote_requests
  for insert with check (true);

create policy "Users read own quotes" on public.quote_requests
  for select using (auth.uid() = user_id or user_id is null);

-- Seed data
insert into categories (slug) values ('business-cards') on conflict do nothing;

insert into category_translations (category_id, locale, name)
select id, 'fr', 'Cartes de visite' from categories where slug = 'business-cards'
on conflict do nothing;

insert into category_translations (category_id, locale, name)
select id, 'en', 'Business cards' from categories where slug = 'business-cards'
on conflict do nothing;

insert into category_translations (category_id, locale, name)
select id, 'ar', 'بطاقات أعمال' from categories where slug = 'business-cards'
on conflict do nothing;

insert into products (slug, category_id, base_price, turnaround_days, image_url, is_active)
select 'cartes-visite-premium', id, 299.00, 3, 'https://placehold.co/800x600/115e59/ffffff?text=Cartes', true
from categories where slug = 'business-cards'
on conflict do nothing;

insert into product_translations (product_id, locale, name, description)
select id, 'fr', 'Cartes de visite premium', 'Cartes 350g, finition au choix, impression haute définition.'
from products where slug = 'cartes-visite-premium'
on conflict do nothing;

insert into product_translations (product_id, locale, name, description)
select id, 'en', 'Premium business cards', '350g cards, choice of finish, high-definition printing.'
from products where slug = 'cartes-visite-premium'
on conflict do nothing;

insert into product_translations (product_id, locale, name, description)
select id, 'ar', 'بطاقات أعمال فاخرة', 'بطاقات 350غ، تشطيب حسب الاختيار، طباعة عالية الدقة.'
from products where slug = 'cartes-visite-premium'
on conflict do nothing;
