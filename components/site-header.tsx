import Link from "next/link";
import { Stamp, MessageCircle, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { whatsappLink } from "@/lib/utils";

export async function SiteHeader() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let role: "admin" | "distribuidor" | null = null;
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    role = (profile?.role as "admin" | "distribuidor") ?? "distribuidor";
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Stamp className="h-6 w-6 text-primary" />
          <span className="font-display text-xl font-bold tracking-tight">
            Sellos<span className="text-accent">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/catalogo" className="text-foreground/70 transition-colors hover:text-foreground">
            Catálogo
          </Link>
          <Link href="/muestras" className="text-foreground/70 transition-colors hover:text-foreground">
            Muestras
          </Link>
          <Link href="/configurador" className="text-foreground/70 transition-colors hover:text-foreground">
            Diseñar
          </Link>
          <Link href="/blog" className="text-foreground/70 transition-colors hover:text-foreground">
            Blog
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:flex">
            <Link href="/seguimiento">
              <Package className="h-4 w-4" />
              Seguir mi pedido
            </Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="hidden md:flex">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>

          {user ? (
            <Button asChild size="sm">
              <Link href={role === "admin" ? "/admin/dashboard" : "/mis-pedidos"}>
                {role === "admin" ? "Panel admin" : "Mi cuenta"}
              </Link>
            </Button>
          ) : (
            <Button asChild variant="outline" size="sm">
              <Link href="/login">Distribuidores</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}