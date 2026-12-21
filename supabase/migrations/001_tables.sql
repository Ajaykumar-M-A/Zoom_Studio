create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  sort_order integer not null default 0
);
create table public.photos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null default '',
  alt_text text not null,
  category_id uuid references public.categories on delete set null,
  tags text[] not null default '{}',
  master_path text,
  public_path text unique not null,
  width integer not null check(width between 1 and 2000),
  height integer not null check(height between 1 and 2000),
  blur_data_url text not null,
  sort_order integer not null default 0,
  featured boolean not null default false,
  is_hero boolean not null default false,
  published boolean not null default false,
  watermark_enabled boolean not null default true,
  created_at timestamptz not null default now()
);
create index gallery_order on public.photos(featured desc,sort_order,id) where published;
create index photo_categories on public.photos(category_id);
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  shoot_date date,
  shoot_type text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.settings (
  id integer primary key default 1 check(id=1),
  hero jsonb not null,
  about jsonb not null,
  services jsonb not null,
  testimonials jsonb not null,
  social jsonb not null,
  contact jsonb not null,
  watermark jsonb not null
);
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique check(email=lower(email))
);
