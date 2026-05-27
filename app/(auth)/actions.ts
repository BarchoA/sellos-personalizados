"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  loginSchema,
  registerSchema,
  recoverSchema,
} from "@/lib/validations/auth";

export type ActionResult = {
  error?: string;
  success?: string;
  redirectTo?: string;
};

export async function loginAction(
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: String(formData.get("password") ?? ""),
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
  if (error.message.toLowerCase().includes("email not confirmed")) {
    return {
      error:
        "Tu correo todavía no fue confirmado. Revisá tu inbox (y carpeta de spam) y hacé click en el enlace de confirmación.",
    };
  }
  if (error.message.toLowerCase().includes("invalid login credentials")) {
    return { error: "Correo o contraseña incorrectos." };
  }
  return { error: `Error de autenticación: ${error.message}` };
}

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  // ↓ en lugar de redirect() devolvemos el destino y el cliente navega
  return {
    redirectTo: profile?.role === "admin" ? "/admin/dashboard" : "/mis-pedidos",
  };
}

export async function registerAction(
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    full_name: String(formData.get("full_name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    phone: String(formData.get("phone") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
    confirm_password: String(formData.get("confirm_password") ?? ""),
  };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: {
        full_name: parsed.data.full_name,
        phone: parsed.data.phone,
      },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback`,
    },
  });

  if (error) {
    if (error.message.includes("already registered")) {
      return { error: "Este correo ya está registrado" };
    }
    return { error: error.message };
  }

  return {
    success:
      "Cuenta creada. Revisá tu correo para confirmar tu cuenta antes de ingresar.",
  };
}

export async function recoverAction(
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
  };

  const parsed = recoverSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(
    parsed.data.email,
    {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback?next=/perfil`,
    }
  );

  if (error) {
    return { error: error.message };
  }

  return {
    success:
      "Si el correo está registrado, te enviamos un enlace para restablecer tu contraseña.",
  };
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}