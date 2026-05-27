import { Package } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = { title: "Mis pedidos" };

export default function MisPedidosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Mis pedidos</h1>
        <p className="text-muted-foreground">
          Seguí el estado de tus pedidos en tiempo real.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-muted-foreground" />
            Sin pedidos todavía
          </CardTitle>
          <CardDescription>
            Cuando hagas tu primer pedido, lo vas a ver acá con el seguimiento
            completo, descargas y estado.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/configurador">Diseñá tu primer sello</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
