-- Haven customer accounts, saved properties, viewing requests and RLS.
-- This migration uses only the authenticated user's JWT. No service-role key
-- is required by the application.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  phone text check (phone is null or char_length(phone) <= 40),
  search_preference text
    check (
      search_preference is null
      or char_length(search_preference) <= 160
    ),
  property_alerts boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.saved_properties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  property_id text not null
    check (
      char_length(property_id) between 1 and 80
      and property_id ~ '^[a-z0-9-]+$'
    ),
  created_at timestamptz not null default now(),
  constraint saved_properties_user_property_key unique (user_id, property_id)
);

create table public.viewing_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  property_id text not null
    check (
      char_length(property_id) between 1 and 80
      and property_id ~ '^[a-z0-9-]+$'
    ),
  preferred_date date not null,
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) between 7 and 40),
  message text check (message is null or char_length(message) <= 500),
  status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index saved_properties_user_created_idx
  on public.saved_properties (user_id, created_at desc);
create index saved_properties_property_idx
  on public.saved_properties (property_id);
create index viewing_requests_user_date_idx
  on public.viewing_requests (user_id, preferred_date desc);
create index viewing_requests_property_idx
  on public.viewing_requests (property_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute procedure public.set_updated_at();

create trigger viewing_requests_set_updated_at
before update on public.viewing_requests
for each row execute procedure public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

insert into public.profiles (id, full_name)
select
  id,
  coalesce(raw_user_meta_data ->> 'full_name', '')
from auth.users
on conflict (id) do nothing;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.saved_properties enable row level security;
alter table public.viewing_requests enable row level security;

revoke all on table public.profiles from anon;
revoke all on table public.saved_properties from anon;
revoke all on table public.viewing_requests from anon;

grant select, insert, update on table public.profiles to authenticated;
grant select, insert, delete on table public.saved_properties to authenticated;
grant select, insert, update, delete
  on table public.viewing_requests to authenticated;

create policy "Users can read their own profile"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);

create policy "Users can create their own profile"
on public.profiles
for insert
to authenticated
with check ((select auth.uid()) = id);

create policy "Users can update their own profile"
on public.profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "Users can read their saved properties"
on public.saved_properties
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can save properties"
on public.saved_properties
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can remove their saved properties"
on public.saved_properties
for delete
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can read their viewing requests"
on public.viewing_requests
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create viewing requests"
on public.viewing_requests
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their viewing requests"
on public.viewing_requests
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their viewing requests"
on public.viewing_requests
for delete
to authenticated
using ((select auth.uid()) = user_id);
