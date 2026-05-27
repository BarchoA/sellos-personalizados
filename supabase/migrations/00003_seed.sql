-- =====================================================================
-- SELLOS PERSONALIZADOS — Seed inicial
-- Migration 00003 — datos base + storage buckets
-- =====================================================================

-- Categorías iniciales del catálogo
insert into public.categories (slug, name, description, icon, display_order) values
  ('medico',       'Médico y de salud',          'Sellos para médicos, enfermeros, anestesiólogos y profesionales de salud.', 'stethoscope', 1),
  ('legal',        'Legal y notarial',           'Sellos para abogados, notarios y profesionales del derecho.',                 'scale',       2),
  ('educacion',    'Educación',                  'Sellos para profesores, docentes e instituciones educativas.',                'graduation-cap', 3),
  ('empresarial',  'Empresas y negocios',        'Sellos corporativos, emprendimientos y negocios.',                            'briefcase',   4),
  ('kawaii',       'Kawaii y personalizados',    'Sellos personalizados, kawaii y diseños únicos.',                             'sparkles',    5),
  ('otros',        'Otros',                      'Otros tipos de sellos.',                                                      'stamp',       6)
on conflict (slug) do nothing;

-- Categorías iniciales del blog
insert into public.blog_categories (slug, name, description) values
  ('promociones',  'Promociones',  'Ofertas y descuentos vigentes.'),
  ('novedades',    'Novedades',    'Nuevos modelos y lanzamientos.'),
  ('tutoriales',   'Tutoriales',   'Cómo usar y cuidar tu sello.'),
  ('historias',    'Historias',    'Casos de éxito y testimonios.')
on conflict (slug) do nothing;

-- Site settings por defecto
insert into public.site_settings (key, value, description) values
  ('hero_title',         '"Sellos personalizados, auto-entintables, hechos en Ecuador"'::jsonb, 'Titular del hero de la home'),
  ('hero_subtitle',      '"Médicos, abogados, docentes, empresas, emprendedores. Tu sello, tu identidad."'::jsonb, 'Subtítulo del hero'),
  ('shipping_default',   '3.50'::jsonb,                                                          'Costo de envío por defecto en USD'),
  ('whatsapp_message',   '"Hola, vengo desde la web y quisiera consultar sobre un sello."'::jsonb, 'Mensaje pre-cargado al abrir WhatsApp'),
  ('production_days',    '"3 a 5 días hábiles"'::jsonb,                                          'Tiempo estimado de producción'),
  ('bank_accounts',      '[]'::jsonb,                                                            'Cuentas bancarias para transferencia')
on conflict (key) do nothing;

-- =====================================================================
-- STORAGE BUCKETS
-- =====================================================================
insert into storage.buckets (id, name, public) values
  ('catalog',     'catalog',     true),   -- imágenes de modelos, muestras, blog
  ('designs',     'designs',     false),  -- diseños custom (privados)
  ('orders',      'orders',      false),  -- comprobantes, guías, evidencias
  ('avatars',     'avatars',     true),   -- avatares de usuarios
  ('fonts',       'fonts',       true),   -- archivos de fuentes
  ('icons',       'icons',       true)    -- librería de iconos
on conflict (id) do nothing;

-- Políticas de storage: catalog (público lee, admin escribe)
create policy "catalog_public_read" on storage.objects
  for select using (bucket_id = 'catalog');

create policy "catalog_admin_write" on storage.objects
  for insert with check (bucket_id = 'catalog' and public.is_admin());
create policy "catalog_admin_update" on storage.objects
  for update using (bucket_id = 'catalog' and public.is_admin());
create policy "catalog_admin_delete" on storage.objects
  for delete using (bucket_id = 'catalog' and public.is_admin());

-- Políticas de storage: designs (cada usuario sus diseños)
create policy "designs_owner_all" on storage.objects
  for all using (
    bucket_id = 'designs' and
    (auth.uid()::text = (storage.foldername(name))[1] or public.is_admin())
  );

-- Políticas de storage: orders (cliente puede subir comprobantes a sus órdenes, admin todo)
create policy "orders_read" on storage.objects
  for select using (
    bucket_id = 'orders' and
    (auth.uid()::text = (storage.foldername(name))[1] or public.is_admin())
  );
create policy "orders_client_upload" on storage.objects
  for insert with check (
    bucket_id = 'orders' and
    auth.uid()::text = (storage.foldername(name))[1]
  );
create policy "orders_admin_all" on storage.objects
  for all using (bucket_id = 'orders' and public.is_admin());

-- Políticas de storage: avatars (cada usuario el suyo, lectura pública)
create policy "avatars_public_read" on storage.objects
  for select using (bucket_id = 'avatars');
create policy "avatars_owner_write" on storage.objects
  for insert with check (
    bucket_id = 'avatars' and
    auth.uid()::text = (storage.foldername(name))[1]
  );
create policy "avatars_owner_update" on storage.objects
  for update using (
    bucket_id = 'avatars' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Políticas de storage: fonts e icons (lectura pública, admin escribe)
create policy "fonts_public_read" on storage.objects
  for select using (bucket_id = 'fonts');
create policy "fonts_admin_write" on storage.objects
  for all using (bucket_id = 'fonts' and public.is_admin());

create policy "icons_public_read" on storage.objects
  for select using (bucket_id = 'icons');
create policy "icons_admin_write" on storage.objects
  for all using (bucket_id = 'icons' and public.is_admin());
