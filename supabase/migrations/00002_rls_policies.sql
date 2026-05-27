-- =====================================================================
-- SELLOS PERSONALIZADOS — Row Level Security
-- Migration 00002 — políticas de acceso
-- =====================================================================

-- Helper: ¿el usuario actual es admin?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Activar RLS en todas las tablas
alter table public.profiles            enable row level security;
alter table public.addresses           enable row level security;
alter table public.categories          enable row level security;
alter table public.models              enable row level security;
alter table public.model_variants      enable row level security;
alter table public.samples             enable row level security;
alter table public.fonts_library       enable row level security;
alter table public.icons_library       enable row level security;
alter table public.custom_designs      enable row level security;
alter table public.inventory           enable row level security;
alter table public.orders              enable row level security;
alter table public.order_items         enable row level security;
alter table public.order_status_history enable row level security;
alter table public.order_attachments   enable row level security;
alter table public.payments            enable row level security;
alter table public.claims              enable row level security;
alter table public.blog_categories     enable row level security;
alter table public.blog_posts          enable row level security;
alter table public.site_settings       enable row level security;

-- =====================================================================
-- PROFILES
-- =====================================================================
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));
  -- ↑ impide que un cliente se auto-promueva a admin

create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- =====================================================================
-- ADDRESSES
-- =====================================================================
create policy "addresses_owner_all" on public.addresses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "addresses_admin_read" on public.addresses
  for select using (public.is_admin());

-- =====================================================================
-- CATÁLOGO (lectura pública, escritura admin)
-- =====================================================================
create policy "categories_public_read" on public.categories
  for select using (is_active = true or public.is_admin());
create policy "categories_admin_write" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "models_public_read" on public.models
  for select using (is_active = true or public.is_admin());
create policy "models_admin_write" on public.models
  for all using (public.is_admin()) with check (public.is_admin());

create policy "variants_public_read" on public.model_variants
  for select using (is_active = true or public.is_admin());
create policy "variants_admin_write" on public.model_variants
  for all using (public.is_admin()) with check (public.is_admin());

create policy "samples_public_read" on public.samples
  for select using (is_active = true or public.is_admin());
create policy "samples_admin_write" on public.samples
  for all using (public.is_admin()) with check (public.is_admin());

-- =====================================================================
-- LIBRERÍAS CONFIGURADOR (lectura pública, escritura admin)
-- =====================================================================
create policy "fonts_public_read" on public.fonts_library
  for select using (is_active = true or public.is_admin());
create policy "fonts_admin_write" on public.fonts_library
  for all using (public.is_admin()) with check (public.is_admin());

create policy "icons_public_read" on public.icons_library
  for select using (is_active = true or public.is_admin());
create policy "icons_admin_write" on public.icons_library
  for all using (public.is_admin()) with check (public.is_admin());

-- =====================================================================
-- CUSTOM DESIGNS (cliente ve los suyos, admin ve todos)
-- =====================================================================
create policy "designs_owner_all" on public.custom_designs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "designs_admin_all" on public.custom_designs
  for all using (public.is_admin()) with check (public.is_admin());

create policy "designs_templates_public" on public.custom_designs
  for select using (is_template = true);

-- =====================================================================
-- INVENTORY (solo admin)
-- =====================================================================
create policy "inventory_admin_all" on public.inventory
  for all using (public.is_admin()) with check (public.is_admin());

-- =====================================================================
-- ORDERS (cliente ve los suyos, admin ve todos)
-- =====================================================================
create policy "orders_owner_read" on public.orders
  for select using (auth.uid() = user_id);

create policy "orders_owner_insert" on public.orders
  for insert with check (auth.uid() = user_id);

create policy "orders_admin_all" on public.orders
  for all using (public.is_admin()) with check (public.is_admin());

create policy "order_items_owner_read" on public.order_items
  for select using (
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
  );
create policy "order_items_owner_insert" on public.order_items
  for insert with check (
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
  );
create policy "order_items_admin_all" on public.order_items
  for all using (public.is_admin()) with check (public.is_admin());

create policy "status_history_owner_read" on public.order_status_history
  for select using (
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
  );
create policy "status_history_admin_all" on public.order_status_history
  for all using (public.is_admin()) with check (public.is_admin());

create policy "attachments_owner_read" on public.order_attachments
  for select using (
    is_visible_to_client = true and
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
  );
create policy "attachments_admin_all" on public.order_attachments
  for all using (public.is_admin()) with check (public.is_admin());

create policy "payments_owner_read" on public.payments
  for select using (
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
  );
create policy "payments_owner_insert" on public.payments
  for insert with check (
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
  );
create policy "payments_admin_all" on public.payments
  for all using (public.is_admin()) with check (public.is_admin());

create policy "claims_owner_all" on public.claims
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "claims_admin_all" on public.claims
  for all using (public.is_admin()) with check (public.is_admin());

-- =====================================================================
-- BLOG (publicados son públicos, drafts solo admin)
-- =====================================================================
create policy "blog_categories_public_read" on public.blog_categories
  for select using (true);
create policy "blog_categories_admin_write" on public.blog_categories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "blog_posts_public_read" on public.blog_posts
  for select using (is_published = true or public.is_admin());
create policy "blog_posts_admin_write" on public.blog_posts
  for all using (public.is_admin()) with check (public.is_admin());

-- =====================================================================
-- SITE SETTINGS (lectura pública, escritura admin)
-- =====================================================================
create policy "site_settings_public_read" on public.site_settings
  for select using (true);
create policy "site_settings_admin_write" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());
