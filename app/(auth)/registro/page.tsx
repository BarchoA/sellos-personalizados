import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { RegisterForm } from "../register-form";

export const metadata: Metadata = {
  title: "Registro de distribuidor",
};

export default function RegistroPage({
  searchParams,
}: {
  searchParams: { invite?: string };
}) {
  // El registro es solo por invitación del admin.
  // Sin token de invitación, redirige al login.
  // En Fase 2A vamos a validar el token contra una tabla de invitaciones.
  if (!searchParams.invite) {
    redirect("/login");
  }
  return <RegisterForm />;
}