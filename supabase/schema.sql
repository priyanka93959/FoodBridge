-- FoodBridge Supabase schema and row-level security policies

create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text,
  address text,
  city text,
  state text,
  country text,
  verified boolean default false,
  logo_url text,
  created_at timestamptz default now()
);

create table profiles (
  id uuid primary key default auth.uid(),
  email text unique not null,
  full_name text not null,
  phone text,
  role text not null check (role in ('donor', 'ngo', 'volunteer', 'admin')),
  organization_id uuid references organizations(id),
  avatar_url text,
  created_at timestamptz default now()
);

create table donations (
  id uuid primary key default gen_random_uuid(),
  donor_id uuid references profiles(id),
  organization_id uuid references organizations(id),
  title text not null,
  description text,
  food_type text,
  quantity text,
  pickup_address text,
  pickup_time text,
  expiry_time timestamptz,
  status text not null default 'published',
  images text[],
  items jsonb,
  notes text,
  created_at timestamptz default now()
);

create table claims (
  id uuid primary key default gen_random_uuid(),
  donation_id uuid references donations(id) not null,
  ngo_id uuid references profiles(id) not null,
  status text not null default 'claimed',
  claimed_at timestamptz default now(),
  pickup_time text,
  completed_at timestamptz
);

create table pickups (
  id uuid primary key default gen_random_uuid(),
  claim_id uuid references claims(id),
  volunteer_id uuid references profiles(id),
  pickup_status text not null default 'assigned',
  pickup_photo text,
  delivery_photo text,
  completed_at timestamptz
);

alter table profiles enable row level security;
alter table donations enable row level security;
alter table claims enable row level security;
alter table pickups enable row level security;

create policy "profiles_self" on profiles
  for select using (auth.uid() = id);

create policy "profiles_insert_self" on profiles
  for insert with check (auth.uid() = id);

create policy "profiles_update_self" on profiles
  for update using (auth.uid() = id);

create policy "donations_owner" on donations
  for select using (donor_id = auth.uid());

create policy "donations_published" on donations
  for select using (status = 'published');

create policy "donations_insert" on donations
  for insert with check (donor_id = auth.uid());

create policy "donations_update_owner" on donations
  for update using (donor_id = auth.uid());

create policy "claims_owner" on claims
  for select using (ngo_id = auth.uid());

create policy "claims_insert" on claims
  for insert with check (ngo_id = auth.uid());

create policy "pickups_volunteer" on pickups
  for select using (volunteer_id = auth.uid());
