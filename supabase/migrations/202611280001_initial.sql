begin;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'visitor' check (role in ('visitor', 'editor', 'admin'))
);

create table public.artworks (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 120),
  category text not null check (category in ('nature', 'people', 'still-life', 'street')),
  medium text not null,
  description text not null,
  "imageUrl" text not null default '',
  reference text,
  featured boolean not null default false,
  "sortOrder" integer not null default 0 check ("sortOrder" >= 0),
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text not null,
  "artworkIds" uuid[] not null,
  "sortOrder" integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email) and char_length(email) <= 254),
  consented_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  "artworkId" uuid references public.artworks(id) on delete set null,
  created_at timestamptz not null default now()
);

create index artworks_order_idx on public.artworks ("sortOrder", id);
create index posts_order_idx on public.posts ("sortOrder", id);

-- All application data passes through the backend; no direct browser table access.
-- Only the server's service/secret key can bypass RLS. Role decisions live in shared/.
alter table public.profiles enable row level security;
alter table public.artworks enable row level security;
alter table public.posts enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.enquiries enable row level security;
revoke all on public.profiles, public.artworks, public.posts, public.newsletter_subscribers, public.enquiries from anon, authenticated;
grant all on public.profiles, public.artworks, public.posts, public.newsletter_subscribers, public.enquiries to service_role;

commit;
