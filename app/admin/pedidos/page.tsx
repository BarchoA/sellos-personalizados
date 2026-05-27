import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = { title: "Pedidos" };

export default function PedidosAdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Pedidos</h1>
        <p className="text-muted-foreground">
          Gestión y kanban de producción (próxima fase).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Esta vista se completa en la Fase 6</CardTitle>
          <CardDescription>
            Va a tener kanban arrastrable entre estados, subida de
            comprobantes/guías/evidencias, validación de pagos y notificación
            automática al cliente.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Por ahora, una vez confirmes que la Fase 1 corre bien, pasamos a la
            Fase 2 (catálogo público) y avanzamos en orden.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
