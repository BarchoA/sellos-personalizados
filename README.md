# Sellos Personalizados — Fase 1

Plataforma web para sellos personalizados auto-entintables (Ecuador). Catálogo público, configurador drag-and-drop, área de cliente con tracking en tiempo real, panel admin con kanban de producción y blog.

Stack: **Next.js 14 (App Router)** + **TypeScript** + **Tailwind** + **shadcn/ui** + **Supabase** (PostgreSQL + Auth + Storage + RLS).

---

## Estado actual — Fase 1 ✅

Lo que entra en esta primera fase:

- Proyecto Next.js 14 con TypeScript, Tailwind y shadcn configurados.
- Identidad visual base: paleta **Tinta + Mostaza** (cambiable con 2 variables CSS).
- Tipografías: Inter (UI) + Fraunces (display) + JetBrains Mono.
- Conexión a Supabase con el patrón SSR moderno (`@supabase/ssr`).
- Esquema completo de base de datos (15 tablas, enums, triggers, índices).
- Row Level Security activado en todas las tablas con políticas por rol.
- 6 storage buckets configurados con políticas (catalog, designs, orders, avatars, fonts, icons).
- Autenticación completa: registro, login, recuperar contraseña, logout, callback de email.
- Middleware que refresca sesión y protege rutas `/mis-pedidos`, `/perfil` y `/admin/*`.
- Layouts separados para público, área cliente y panel admin (con guard de rol).
- Landing pública con hero, beneficios, proceso de las dos opciones (auto + asesor) y CTA.
- Páginas placeholder de cliente (mis-pedidos, perfil) y admin (dashboard, pedidos).

Lo que NO entra en Fase 1 (viene en fases siguientes):

- Catálogo público navegable y CRUD admin → Fase 2
- Blog → Fase 3
- Configurador con Fabric.js → Fase 4
- Carrito y checkout con comprobante → Fase 5
- Tracking y kanban → Fase 6
- Notificaciones → Fase 7

---

## Paso a paso para correrlo localmente

### 1. Pre-requisitos

Necesitás tener instalado:

- **Node.js 18.17+** (recomendado 20 LTS). Verificá con `node -v`.
- **Git**.
- Una cuenta gratuita en [Supabase](https://supabase.com).

### 2. Crear el proyecto en Supabase

1. Entrá a https://supabase.com y creá una cuenta (gratis).
2. Click en **New project**.
3. Datos:
   - **Name**: `sellos-personalizados` (o lo que prefieras).
   - **Database password**: generá una fuerte y guardala (la vas a usar después).
   - **Region**: elegí la más cercana a Ecuador (por ejemplo `South America (São Paulo)`).
   - **Pricing plan**: Free.
4. Esperá ~2 minutos a que termine de provisionar.

### 3. Correr las migraciones SQL

Una vez creado el proyecto, en el menú izquierdo de Supabase entrá a **SQL Editor**.

Corré los 3 archivos en este **orden exacto** (uno por uno, copy-paste en el editor y "Run"):

1. `supabase/migrations/00001_initial_schema.sql` — crea tablas, enums, triggers.
2. `supabase/migrations/00002_rls_policies.sql` — activa RLS y crea políticas.
3. `supabase/migrations/00003_seed.sql` — categorías base, settings y storage buckets.

Si alguno tira error de "ya existe", reseteá la base desde Supabase (Settings → Database → Reset) y volvé a correrlos en orden.

### 4. Obtener las API keys de Supabase

En tu proyecto Supabase, andá a **Project Settings → API**. Vas a necesitar tres valores:

- **Project URL** → la copiamos a `NEXT_PUBLIC_SUPABASE_URL`.
- **anon / public** key → a `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **service_role** key (debajo, "Reveal" para ver) → a `SUPABASE_SERVICE_ROLE_KEY`.

⚠️ La `service_role` key **nunca** debe exponerse al cliente ni subirse a Git. El `.gitignore` ya excluye `.env.local`.

### 5. Configurar variables de entorno

En la raíz del proyecto:

```bash
cp .env.local.example .env.local
```

Editá `.env.local` y llená con los valores que acabás de copiar:

```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghij.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=593XXXXXXXXX   # tu número sin + ni espacios
```

### 6. Instalar dependencias y arrancar

```bash
npm install
npm run dev
```

Abrí http://localhost:3000 — deberías ver la landing con paleta Tinta + Mostaza.

### 7. Crear tu cuenta admin

Esto es **manual y a propósito** (por seguridad — nadie puede auto-promoverse a admin).

1. En la web, andá a `/registro` y creá una cuenta normal con tu correo.
2. Revisá tu correo y hacé click en el link de confirmación.
3. Volvé a Supabase → **SQL Editor** y corré:

```sql
update public.profiles
   set role = 'admin'
 where email = 'tu-correo@ejemplo.com';
```

4. Cerrá sesión y volvé a entrar. Ahora el botón te lleva a `/admin/dashboard`.

### 8. Verificar que todo funciona

- ✅ Home `/` carga con paleta correcta.
- ✅ `/registro` crea cuenta y envía correo de confirmación.
- ✅ `/login` ingresa y redirige según rol.
- ✅ `/mis-pedidos` redirige a `/login` si no estás autenticado.
- ✅ `/admin/dashboard` redirige a `/mis-pedidos` si no sos admin.
- ✅ Logout funciona y vuelve a la home.

---

## Estructura del proyecto

```
sellos-personalizados/
├── app/
│   ├── (auth)/              ← login, registro, recuperar
│   │   ├── actions.ts       ← server actions de auth
│   │   ├── login-form.tsx
│   │   ├── register-form.tsx
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   ├── registro/page.tsx
│   │   └── recuperar/page.tsx
│   ├── (cliente)/           ← área protegida del cliente
│   │   ├── layout.tsx       ← guard: requiere auth, no admin
│   │   ├── mis-pedidos/page.tsx
│   │   └── perfil/page.tsx
│   ├── admin/               ← panel admin (URLs /admin/*)
│   │   ├── layout.tsx       ← guard: requiere rol admin
│   │   ├── dashboard/page.tsx
│   │   └── pedidos/page.tsx
│   ├── api/auth/
│   │   ├── callback/route.ts ← confirmación de email
│   │   └── logout/route.ts
│   ├── globals.css          ← CSS vars de la paleta
│   ├── layout.tsx           ← root, carga fuentes
│   └── page.tsx             ← home pública
├── components/
│   ├── ui/                  ← shadcn (button, input, label, card)
│   ├── site-header.tsx
│   └── site-footer.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts        ← cliente para Client Components
│   │   ├── server.ts        ← cliente para Server Components
│   │   └── middleware.ts    ← refresh + protección de rutas
│   ├── validations/auth.ts  ← schemas Zod
│   └── utils.ts             ← cn(), formatCurrency, etc.
├── supabase/
│   └── migrations/
│       ├── 00001_initial_schema.sql
│       ├── 00002_rls_policies.sql
│       └── 00003_seed.sql
├── types/database.types.ts
├── middleware.ts            ← entrypoint del middleware
├── tailwind.config.ts
└── package.json
```

---

## Cambiar la identidad visual

Toda la paleta vive en `app/globals.css` como variables HSL. Para cambiar a la Dirección A (Indigo + Coral) o C (Violet + Lime) que te propuse:

```css
/* Dirección A — Indigo + Coral */
--primary: 244 56% 51%;
--accent: 4 90% 70%;

/* Dirección C — Violet + Lime */
--primary: 263 74% 55%;
--accent: 82 78% 44%;
```

Los componentes se actualizan automáticamente.

---

## Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "Fase 1: foundation"
gh repo create sellos-personalizados --private --source=. --push
```

(Necesitás `gh` CLI instalado y logueado, o creás el repo desde la web de GitHub y seguís las instrucciones de "push existing repository").

---

## Comandos útiles

```bash
npm run dev        # arrancar en desarrollo
npm run build      # build de producción
npm start          # correr build de producción
npm run lint       # linter
npm run typecheck  # validar tipos TS
```

---

## ¿Qué sigue?

Cuando tengas la Fase 1 corriendo en `localhost:3000` y hayas creado tu cuenta admin, avisame y pasamos a la **Fase 2 (Catálogo público + CRUD admin de modelos, variantes, categorías y muestras)**. Si encontrás algún error o algo no funciona, mandame el mensaje exacto y lo resolvemos.
