import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { whatsappLink } from "@/lib/utils";

export default function OrderDetailPage({
  params,
}: {
  params: { orderCode: string };
}) {
  return (
    <>
      <SiteHeader />
      <main className="bg-muted/30">
        <div className="container py-16">
          <div className="mx-auto max-w-2xl">
            <Button asChild variant="ghost" size="sm" className="mb-4">
              <Link href="/seguimiento">
                <ArrowLeft className="h-4 w-4" />
                Volver
              </Link>
            </Button>

            <Card>
              <CardContent className="pt-6 text-center">
                <h1 className="font-display text-2xl font-bold">
                  Pedido no encontrado
                </h1>
                <p className="mt-3 text-muted-foreground">
                  No encontramos un pedido con el código{" "}
                  <span className="font-mono font-semibold">
                    {decodeURIComponent(params.orderCode)}
                  </span>
                  . Revisá que esté escrito correctamente o consultá con un asesor.
                </p>
                <div className="mt-6">
                  <Button asChild>
                    
                      href={whatsappLink("Hola, necesito ayuda con mi pedido.")}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Hablar con asesor
                    </a>
                  </Button>
                </div>
                <p className="mt-6 text-xs text-muted-foreground">
                  Esta página mostrará los detalles reales del pedido cuando los datos coincidan (se activa en Fase 3).
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}