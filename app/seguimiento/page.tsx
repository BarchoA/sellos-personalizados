import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TrackingForm } from "./tracking-form";

export const metadata: Metadata = {
  title: "Seguir mi pedido",
  description: "Consultá el estado de tu pedido con tu código y los últimos 4 dígitos de tu WhatsApp.",
};

export default function SeguimientoPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-muted/30">
        <div className="container py-16 md:py-24">
          <div className="mx-auto max-w-md">
            <div className="mb-8 text-center">
              <h1 className="font-display text-3xl font-bold md:text-4xl">
                Seguí tu pedido
              </h1>
              <p className="mt-3 text-muted-foreground">
                Ingresá el código de tu pedido y los últimos 4 dígitos del WhatsApp con el que coordinaste.
              </p>
            </div>
            <TrackingForm />
            <p className="mt-6 text-center text-xs text-muted-foreground">
              ¿No tenés tu código? Hablá con un asesor por WhatsApp.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}