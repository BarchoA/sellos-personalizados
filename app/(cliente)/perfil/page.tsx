import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Mi perfil" };

export default async function PerfilPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Mi perfil</h1>
        <p className="text-muted-foreground">
          Tus datos de contacto y dirección de envío.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Datos personales</CardTitle>
          <CardDescription>
            La edición vendrá en la próxima fase.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div>
            <span className="text-muted-foreground">Nombre: </span>
            <span className="font-medium">{profile?.full_name}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Correo: </span>
            <span className="font-medium">{profile?.email}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Teléfono: </span>
            <span className="font-medium">{profile?.phone ?? "—"}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
