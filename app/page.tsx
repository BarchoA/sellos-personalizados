import Link from "next/link";
import { ArrowRight, Stamp, Sparkles, Truck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden border-b">
          <div className="container py-20 md:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span className="font-medium">
                  Auto-entintables · Únicos en Ecuador
                </span>
              </div>

              <h1 className="text-balance font-display text-4xl font-bold tracking-tight md:text-6xl">
                Tu sello, tu identidad.{" "}
                <span className="text-accent">Hecho a tu medida.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
                Médicos, abogados, docentes, empresas, emprendedores. Diseñá tu
                sello desde la web o conversá con un asesor por WhatsApp. Vos
                elegís.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/configurador">
                    Diseñá tu sello
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/catalogo">Ver catálogo</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFICIOS */}
        <section className="border-b bg-muted/30">
          <div className="container py-16">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardContent className="pt-6">
                  <Stamp className="mb-3 h-8 w-8 text-primary" />
                  <h3 className="mb-2 font-display text-lg font-semibold">
                    Tecnología auto-entintable
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Sellos modernos, limpios y duraderos. Sin tampones sueltos
                    ni manchas.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Sparkles className="mb-3 h-8 w-8 text-accent" />
                  <h3 className="mb-2 font-display text-lg font-semibold">
                    100% personalizable
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Arrastrá texto, iconos y tus propios diseños. Lo armás vos
                    en minutos.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Truck className="mb-3 h-8 w-8 text-primary" />
                  <h3 className="mb-2 font-display text-lg font-semibold">
                    Envío a todo Ecuador
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Producción en 3 a 5 días hábiles. Seguimiento en tiempo
                    real desde tu cuenta.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* PROCESO */}
        <section className="border-b">
          <div className="container py-20">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                ¿Cómo funciona?
              </h2>
              <p className="mt-3 text-muted-foreground">
                Dos caminos, mismo resultado. El que más cómodo te quede.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <Card>
                <CardContent className="pt-6">
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                    Opción 1
                  </div>
                  <h3 className="mb-4 font-display text-xl font-semibold">
                    Diseñalo vos mismo
                  </h3>
                  <ol className="space-y-3 text-sm">
                    <li className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-mono text-primary-foreground">1</span>
                      <span>Elegí modelo del catálogo</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-mono text-primary-foreground">2</span>
                      <span>Personalizá con texto, fuentes e iconos</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-mono text-primary-foreground">3</span>
                      <span>Aboná y subí el comprobante</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-mono text-primary-foreground">4</span>
                      <span>Seguí el pedido desde tu cuenta</span>
                    </li>
                  </ol>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                    Opción 2
                  </div>
                  <h3 className="mb-4 font-display text-xl font-semibold">
                    Con un asesor por WhatsApp
                  </h3>
                  <ol className="space-y-3 text-sm">
                    <li className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-mono text-accent-foreground">1</span>
                      <span>Escribinos lo que necesitás</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-mono text-accent-foreground">2</span>
                      <span>Te enviamos propuestas de diseño</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-mono text-accent-foreground">3</span>
                      <span>Aprobás y abonás</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-mono text-accent-foreground">4</span>
                      <span>Te creamos la cuenta para seguir el pedido</span>
                    </li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="ink-gradient">
          <div className="container py-20 text-center">
            <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-accent" />
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold text-primary-foreground md:text-4xl">
              Calidad garantizada, soporte real.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
              Más de 5 años haciendo sellos en Ecuador. Si algo no salió como
              esperabas, lo resolvemos.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" variant="accent">
                <Link href="/configurador">
                  Empezar mi diseño
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
