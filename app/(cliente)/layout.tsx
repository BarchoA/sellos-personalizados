import Link from "next/link";
import { redirect } from "next/navigation";
import { Stamp, Package, User, LogOut, MessageCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { whatsappLink } from "@/lib/utils";

export default async function ClienteLayout({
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
    .select("full_name, email, role")
    .eq("id", user.id)
    .single();

  if (profile?.role === "admin") redirect("/admin/dashboard");

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-card">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Stamp className="h-6 w-6 text-primary" />
            <span className="font-display text-xl font-bold tracking-tight">
              Sellos<span className="text-accent">.</span>
            </span>
          </Link>
          <div className="text-sm text-muted-foreground">
            Hola, <span className="font-medium text-foreground">{profile?.full_name}</span>
          </div>
        </div>
      </header>

      <div className="container flex-1 py-8">
        <div className="grid gap-8 md:grid-cols-[220px_1fr]">
          <aside className="space-y-1">
            <Link
              href="/mis-pedidos"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <Package className="h-4 w-4" />
              Mis pedidos
            </Link>
            <Link
              href="/perfil"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <User className="h-4 w-4" />
              Mi perfil
            </Link>
            <a
              href={whatsappLink("Hola, necesito ayuda con un pedido.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <MessageCircle className="h-4 w-4" />
              Hablar con asesor
            </a>
            <form action="/api/auth/logout" method="post">
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted"
              >
                <LogOut className="h-4 w-4" />
                Cerrar sesión
              </button>
            </form>
          </aside>

          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
