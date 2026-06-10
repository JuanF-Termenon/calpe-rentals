-- Calpe Rentals: esquema inicial
-- Ejecutar en Supabase SQL Editor

-- Perfiles de usuario (extiende auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  locale text default 'es',
  created_at timestamptz default now()
);

-- Organizaciones (gestoras / propietarios)
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan text default 'trial' check (plan in ('trial', 'starter', 'pro', 'enterprise')),
  plan_status text default 'active' check (plan_status in ('active', 'past_due', 'canceled')),
  created_at timestamptz default now()
);

create table public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text default 'member' check (role in ('owner', 'admin', 'member', 'cleaner')),
  created_at timestamptz default now(),
  unique (organization_id, user_id)
);

-- Propiedades
create table public.properties (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  address text,
  city text default 'Calpe',
  bedrooms int default 1,
  max_guests int default 2,
  nightly_rate decimal(10,2),
  check_in_time time default '15:00',
  check_out_time time default '11:00',
  wifi_password text,
  access_code text,
  notes text,
  status text default 'active' check (status in ('active', 'inactive', 'maintenance')),
  created_at timestamptz default now()
);

-- Reservas
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  guest_name text not null,
  guest_email text,
  guest_phone text,
  guest_locale text default 'es',
  check_in date not null,
  check_out date not null,
  guests int default 1,
  total_price decimal(10,2),
  source text default 'direct' check (source in ('direct', 'airbnb', 'booking', 'vrbo', 'other')),
  external_id text,
  status text default 'confirmed' check (status in ('pending', 'confirmed', 'checked_in', 'checked_out', 'canceled')),
  notes text,
  created_at timestamptz default now(),
  constraint valid_dates check (check_out > check_in)
);

-- Tareas de limpieza
create table public.cleaning_tasks (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  booking_id uuid references public.bookings(id) on delete set null,
  assigned_to uuid references public.profiles(id) on delete set null,
  scheduled_at timestamptz not null,
  status text default 'pending' check (status in ('pending', 'in_progress', 'completed', 'canceled')),
  notes text,
  created_at timestamptz default now()
);

-- Mensajes WhatsApp / SMS
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  booking_id uuid references public.bookings(id) on delete set null,
  recipient_phone text not null,
  template_key text,
  body text not null,
  channel text default 'whatsapp' check (channel in ('whatsapp', 'sms', 'email')),
  status text default 'pending' check (status in ('pending', 'sent', 'delivered', 'failed')),
  external_id text,
  sent_at timestamptz,
  created_at timestamptz default now()
);

-- Plantillas de mensajes automáticos
create table public.message_templates (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  key text not null,
  name text not null,
  body_es text not null,
  body_en text,
  body_de text,
  active boolean default true,
  unique (organization_id, key)
);

-- Índices
create index idx_properties_org on public.properties(organization_id);
create index idx_bookings_property on public.bookings(property_id);
create index idx_bookings_dates on public.bookings(check_in, check_out);
create index idx_cleaning_scheduled on public.cleaning_tasks(scheduled_at);
create index idx_messages_org on public.messages(organization_id);

-- RLS
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.properties enable row level security;
alter table public.bookings enable row level security;
alter table public.cleaning_tasks enable row level security;
alter table public.messages enable row level security;
alter table public.message_templates enable row level security;

-- Helper: orgs del usuario
create or replace function public.user_organization_ids()
returns setof uuid
language sql
security definer
stable
as $$
  select organization_id from public.organization_members where user_id = auth.uid();
$$;

-- Políticas
create policy "Users manage own profile"
  on public.profiles for all using (auth.uid() = id);

create policy "Members see their organizations"
  on public.organizations for select
  using (id in (select public.user_organization_ids()));

create policy "Owners create organizations"
  on public.organizations for insert with check (true);

create policy "Members see org membership"
  on public.organization_members for select
  using (organization_id in (select public.user_organization_ids()));

create policy "Owners manage members"
  on public.organization_members for all
  using (organization_id in (select public.user_organization_ids()));

create policy "Members manage properties"
  on public.properties for all
  using (organization_id in (select public.user_organization_ids()));

create policy "Members manage bookings"
  on public.bookings for all
  using (property_id in (
    select id from public.properties
    where organization_id in (select public.user_organization_ids())
  ));

create policy "Members manage cleaning"
  on public.cleaning_tasks for all
  using (property_id in (
    select id from public.properties
    where organization_id in (select public.user_organization_ids())
  ));

create policy "Members manage messages"
  on public.messages for all
  using (organization_id in (select public.user_organization_ids()));

create policy "Members manage templates"
  on public.message_templates for all
  using (organization_id in (select public.user_organization_ids()));

-- Trigger: crear perfil al registrarse
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Plantillas por defecto (se insertan al crear org vía app)
