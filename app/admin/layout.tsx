import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Stamp,
  LayoutDashboard,
  Package,
  Boxes,
  ImageIcon,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") redirect("/mis-pedidos");

  return (
    <div className="flex min-h-screen">
      <aside className="w-60 border-r bg-card">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <Stamp className="h-5 w-5 text-primary" />
            <span className="font-display text-lg font-bold tracking-tight">
              Sellos<span className="text-accent">.</span>
            </span>
            <span className="ml-2 rounded bg-primary px-1.5 py-0.5 text-xs font-medium text-primary-foreground">
              admin
            </span>
          </Link>
        </div>

        <nav className="space-y-1 p-3 text-sm">
          <NavLink href="/admin/dashboard" icon={<LayoutDashboard className="h-4 w-4" />}>
            Dashboard
          </NavLink>
          <NavLink href="/admin/pedidos" icon={<Package className="h-4 w-4" />}>
            Pedidos
          </NavLink>
          <NavLink href="/admin/catalogo" icon={<Boxes className="h-4 w-4" />}>
            Catálogo
          </NavLink>
          <NavLink href="/admin/muestras" icon={<ImageIcon className="h-4 w-4" />}>
            Muestras
          </NavLink>
          <NavLink href="/admin/blog" icon={<FileText className="h-4 w-4" />}>
            Blog
          </NavLink>
          <NavLink href="/admin/ajustes" icon={<Settings className="h-4 w-4" />}>
            Ajustes
          </NavLink>
        </nav>

        <div className="absolute bottom-0 w-60 border-t p-3">
          <div className="mb-2 px-3 text-xs text-muted-foreground">
            {profile?.full_name}
          </div>
          <form action="/api/auth/logout" method="post">
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      <main className="flex-1 bg-muted/30 p-8">{children}</main>
    </div>
  );
}

function NavLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-md px-3 py-2 font-medium text-foreground/80 hover:bg-muted hover:text-foreground"
    >
      {icon}
      {children}
    </Link>
  );
}
