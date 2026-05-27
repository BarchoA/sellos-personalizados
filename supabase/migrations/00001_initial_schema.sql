-- =====================================================================
-- SELLOS PERSONALIZADOS — Schema inicial
-- Migration 00001 — estructura de tablas
-- =====================================================================

-- Extensiones útiles
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- =====================================================================
-- ENUMS
-- =====================================================================

create type user_role as enum ('cliente', 'admin');

create type order_status as enum (
  'pendiente_pago',      -- creado, esperando comprobante
  'validando_pago',      -- comprobante subido, admin debe validar
  'en_diseno',           -- pago validado, diseñando
  'esperando_aprobacion',-- propuesta enviada, esperando OK del cliente
  'aprobado',            -- cliente aprobó diseño
  'en_produccion',       -- haciendo el sello
  'listo_envio',         -- listo para despachar
  'en_envio',            -- ya tiene guía
  'entregado',           -- llegó al cliente
  'cancelado',
  'reclamo'
);

create type payment_status as enum ('pendiente', 'validado', 'rechazado');

create type attachment_type as enum (
  'diseno_propuesta',
  'diseno_aprobado',
  'comprobante_pago',
  'guia_envio',
  'evidencia_entrega',
  'evidencia_reclamo',
  'otro'
);

create type claim_status as enum ('abierto', 'en_revision', 'resuelto', 'rechazado');

-- =====================================================================
-- PROFILES — extiende auth.users
-- =====================================================================

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  phone text,
  role user_role not null default 'cliente',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_profiles_role on public.profiles(role);

-- Trigger: cuando un usuario se registra en auth.users, crear profile
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'Sin nombre'),
    new.email,
    new.raw_user_meta_data->>'phone'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =====================================================================
-- DIRECCIONES DE ENVÍO
-- =====================================================================

create table public.addresses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text,                       -- "Casa", "Oficina"
  recipient_name text not null,
  recipient_phone text not null,
  province text not null,
  city text not null,
  address_line text not null,
  reference text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_addresses_user on public.addresses(user_id);

-- =====================================================================
-- CATÁLOGO
-- =====================================================================

create table public.categories (
  id uuid primary key default uuid_generate_v4(),
  slug text not null unique,
  name text not null,
  description text,
  icon text,                        -- nombre de icono lucide
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.models (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.categories(id) on delete set null,
  slug text not null unique,
  name text not null,
  short_description text,
  description text,
  is_self_inking boolean not null default false,
  is_customizable boolean not null default true,
  base_price numeric(10,2) not null check (base_price >= 0),
  cover_image_url text,
  gallery_urls text[] default '{}',
  tags text[] default '{}',
  display_order int not null default 0,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_models_category on public.models(category_id);
create index idx_models_active on public.models(is_active) where is_active = true;
create index idx_models_featured on public.models(is_featured) where is_featured = true;

create table public.model_variants (
  id uuid primary key default uuid_generate_v4(),
  model_id uuid not null references public.models(id) on delete cascade,
  name text not null,               -- "20mm redondo", "38mm rectangular"
  size text,                        -- "20mm", "38x14mm"
  shape text,                       -- "redondo", "rectangular", "ovalado"
  ink_color text,                   -- "negro", "azul", "rojo"
  price numeric(10,2) not null check (price >= 0),
  sku text unique,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index idx_variants_model on public.model_variants(model_id);

create table public.samples (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  image_url text not null,
  category_id uuid references public.categories(id) on delete set null,
  tags text[] default '{}',
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- LIBRERÍAS PARA EL CONFIGURADOR (fonts, iconos)
-- =====================================================================

create table public.fonts_library (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  family text not null,             -- font-family CSS
  file_url text,                    -- url del .woff2 / .ttf en storage
  category text,                    -- "serif", "sans", "script", "display"
  preview_text text default 'Aa',
  is_active boolean not null default true,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.icons_library (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  svg_url text not null,            -- url del SVG en storage
  category text,                    -- "medico", "legal", "kawaii", etc
  tags text[] default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index idx_icons_category on public.icons_library(category);

-- =====================================================================
-- DISEÑOS CUSTOM (lo que arma el cliente en el configurador)
-- =====================================================================

create table public.custom_designs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete set null,
  model_variant_id uuid references public.model_variants(id) on delete set null,
  name text,
  canvas_json jsonb not null,       -- estado serializado de Fabric.js
  preview_url text,                 -- PNG del preview
  is_template boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_custom_designs_user on public.custom_designs(user_id);

-- =====================================================================
-- INVENTARIO
-- =====================================================================

create table public.inventory (
  id uuid primary key default uuid_generate_v4(),
  model_variant_id uuid not null references public.model_variants(id) on delete cascade,
  stock int not null default 0 check (stock >= 0),
  low_stock_alert int not null default 5,
  last_updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now(),
  unique (model_variant_id)
);

-- =====================================================================
-- PEDIDOS
-- =====================================================================

create table public.orders (
  id uuid primary key default uuid_generate_v4(),
  order_number text not null unique,      -- ej: SP-2026-00001 (lo generamos en código)
  user_id uuid references public.profiles(id) on delete set null,
  status order_status not null default 'pendiente_pago',
  subtotal numeric(10,2) not null check (subtotal >= 0),
  shipping_cost numeric(10,2) not null default 0 check (shipping_cost >= 0),
  total numeric(10,2) not null check (total >= 0),
  notes text,
  shipping_address jsonb,                 -- snapshot al momento de la orden
  estimated_delivery_date date,
  delivered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_orders_user on public.orders(user_id);
create index idx_orders_status on public.orders(status);
create index idx_orders_created on public.orders(created_at desc);

create table public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  model_variant_id uuid references public.model_variants(id) on delete set null,
  custom_design_id uuid references public.custom_designs(id) on delete set null,
  quantity int not null default 1 check (quantity > 0),
  unit_price numeric(10,2) not null check (unit_price >= 0),
  line_total numeric(10,2) not null check (line_total >= 0),
  -- snapshot por si el modelo se borra/cambia
  model_name_snapshot text,
  variant_name_snapshot text,
  created_at timestamptz not null default now()
);

create index idx_order_items_order on public.order_items(order_id);

create table public.order_status_history (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status order_status not null,
  note text,
  changed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index idx_status_history_order on public.order_status_history(order_id, created_at desc);

create table public.order_attachments (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  type attachment_type not null,
  file_url text not null,
  file_name text,
  file_size int,
  uploaded_by uuid references public.profiles(id) on delete set null,
  is_visible_to_client boolean not null default true,
  created_at timestamptz not null default now()
);

create index idx_attachments_order on public.order_attachments(order_id);

create table public.payments (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  amount numeric(10,2) not null check (amount > 0),
  method text,                          -- "transferencia", "deposito", etc
  reference_number text,                -- número de transferencia
  proof_url text,                       -- comprobante en storage
  status payment_status not null default 'pendiente',
  validated_by uuid references public.profiles(id) on delete set null,
  validated_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);

create index idx_payments_order on public.payments(order_id);
create index idx_payments_status on public.payments(status);

create table public.claims (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  subject text not null,
  description text not null,
  status claim_status not null default 'abierto',
  admin_response text,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_claims_order on public.claims(order_id);
create index idx_claims_status on public.claims(status);

-- =====================================================================
-- BLOG
-- =====================================================================

create table public.blog_categories (
  id uuid primary key default uuid_generate_v4(),
  slug text not null unique,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table public.blog_posts (
  id uuid primary key default uuid_generate_v4(),
  slug text not null unique,
  title text not null,
  excerpt text,
  content text not null,                -- markdown o HTML
  cover_image_url text,
  category_id uuid references public.blog_categories(id) on delete set null,
  author_id uuid references public.profiles(id) on delete set null,
  tags text[] default '{}',
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_blog_published on public.blog_posts(is_published, published_at desc);
create index idx_blog_category on public.blog_posts(category_id);

-- =====================================================================
-- CONFIGURACIÓN GLOBAL DEL SITIO (editable desde admin)
-- =====================================================================

create table public.site_settings (
  key text primary key,
  value jsonb not null,
  description text,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null
);

-- =====================================================================
-- FUNCIONES UTILITARIAS
-- =====================================================================

-- Auto-actualizar updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger trg_models_updated before update on public.models
  for each row execute function public.set_updated_at();
create trigger trg_orders_updated before update on public.orders
  for each row execute function public.set_updated_at();
create trigger trg_custom_designs_updated before update on public.custom_designs
  for each row execute function public.set_updated_at();
create trigger trg_blog_posts_updated before update on public.blog_posts
  for each row execute function public.set_updated_at();

-- Generar order_number tipo SP-2026-00001
create sequence if not exists order_number_seq start 1;

create or replace function public.generate_order_number()
returns trigger language plpgsql as $$
begin
  if new.order_number is null or new.order_number = '' then
    new.order_number := 'SP-' || to_char(now(), 'YYYY') || '-' ||
                        lpad(nextval('order_number_seq')::text, 5, '0');
  end if;
  return new;
end;
$$;

create trigger trg_orders_number before insert on public.orders
  for each row execute function public.generate_order_number();

-- Registrar cambio de estado automáticamente
create or replace function public.log_order_status_change()
returns trigger language plpgsql as $$
begin
  if (tg_op = 'INSERT') or (old.status is distinct from new.status) then
    insert into public.order_status_history (order_id, status, changed_by)
    values (new.id, new.status, auth.uid());
  end if;
  return new;
end;
$$;

create trigger trg_orders_status_log
  after insert or update of status on public.orders
  for each row execute function public.log_order_status_change();
