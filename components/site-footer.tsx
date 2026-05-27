import Link from "next/link";
import { Stamp } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <Stamp className="h-5 w-5 text-primary" />
              <span className="font-display text-lg font-bold">
                Sellos<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Sellos auto-entintables personalizados, hechos en Ecuador.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Catálogo</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/catalogo/medico" className="hover:text-foreground">Médico</Link></li>
              <li><Link href="/catalogo/legal" className="hover:text-foreground">Legal</Link></li>
              <li><Link href="/catalogo/educacion" className="hover:text-foreground">Educación</Link></li>
              <li><Link href="/catalogo/empresarial" className="hover:text-foreground">Empresarial</Link></li>
              <li><Link href="/catalogo/kawaii" className="hover:text-foreground">Kawaii</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Recursos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/muestras" className="hover:text-foreground">Muestras</Link></li>
              <li><Link href="/configurador" className="hover:text-foreground">Diseñá tu sello</Link></li>
              <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              <li><Link href="/nosotros" className="hover:text-foreground">Nosotros</Link></li>
              <li><Link href="/trabaja-con-nosotros" className="hover:text-foreground">Trabajá con nosotros</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Pedidos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/seguimiento" className="hover:text-foreground">Seguir mi pedido</Link></li>
              <li><Link href="/login" className="hover:text-foreground">Acceso distribuidores</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Sellos Personalizados. Todos los derechos reservados.</p>
          <p>Hecho en Ecuador 🇪🇨</p>
        </div>
      </div>
    </footer>
  );
}