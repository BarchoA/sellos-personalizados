// =====================================================================
// Tipos de la base de datos
// Para regenerar desde Supabase (recomendado más adelante):
//   npx supabase gen types typescript --project-id synwgextlafiwboxwxjd > types/database.types.ts
// =====================================================================

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "admin" | "distribuidor";

export type OrderStatus =
  | "pendiente_pago"
  | "validando_pago"
  | "en_diseno"
  | "esperando_aprobacion"
  | "aprobado"
  | "en_produccion"
  | "listo_envio"
  | "en_envio"
  | "entregado"
  | "cancelado"
  | "reclamo";

export type PaymentStatus = "pendiente" | "validado" | "rechazado";

export type AttachmentType =
  | "diseno_propuesta"
  | "diseno_aprobado"
  | "comprobante_pago"
  | "guia_envio"
  | "evidencia_entrega"
  | "evidencia_reclamo"
  | "otro";

export type ClaimStatus = "abierto" | "en_revision" | "resuelto" | "rechazado";

// Helper: tabla "genérica" para las que aún no tipamos en detalle.
// Cuando empecemos a usarlas, las reemplazamos por su forma exacta.
type GenericTable = {
  Row: { [key: string]: Json | undefined };
  Insert: { [key: string]: Json | undefined };
  Update: { [key: string]: Json | undefined };
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string | null;
          role: UserRole;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          phone?: string | null;
          role?: UserRole;
          avatar_url?: string | null;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          phone?: string | null;
          role?: UserRole;
          avatar_url?: string | null;
        };
        Relationships: [];
      };
      addresses: GenericTable;
      categories: GenericTable;
      models: GenericTable;
      model_variants: GenericTable;
      samples: GenericTable;
      fonts_library: GenericTable;
      icons_library: GenericTable;
      custom_designs: GenericTable;
      inventory: GenericTable;
      orders: GenericTable;
      order_items: GenericTable;
      order_status_history: GenericTable;
      order_attachments: GenericTable;
      payments: GenericTable;
      claims: GenericTable;
      blog_categories: GenericTable;
      blog_posts: GenericTable;
      site_settings: GenericTable;
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: {
      user_role: UserRole;
      order_status: OrderStatus;
      payment_status: PaymentStatus;
      attachment_type: AttachmentType;
      claim_status: ClaimStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};