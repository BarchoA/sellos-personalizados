"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export function TrackingForm() {
  const router = useRouter();
  const [orderCode, setOrderCode] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const code = orderCode.trim().toUpperCase();
    const cleanPin = pin.trim();

    if (!/^SP-\d{4}-\d{5}$/.test(code)) {
      setError("El código debe tener el formato SP-2026-00001.");
      setLoading(false);
      return;
    }
    if (!/^\d{4}$/.test(cleanPin)) {
      setError("Los últimos 4 dígitos deben ser exactamente 4 números.");
      setLoading(false);
      return;
    }

    // En Fase 3 esto consulta la base. Por ahora redirige a página placeholder.
    await new Promise((r) => setTimeout(r, 400));
    router.push(`/seguimiento/${encodeURIComponent(code)}?pin=${cleanPin}`);
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="order_code">Código de pedido</Label>
            <Input
              id="order_code"
              type="text"
              placeholder="SP-2026-00001"
              value={orderCode}
              onChange={(e) => setOrderCode(e.target.value)}
              required
              autoComplete="off"
              className="font-mono uppercase"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="pin">Últimos 4 dígitos de tu WhatsApp</Label>
            <Input
              id="pin"
              type="text"
              inputMode="numeric"
              pattern="\d{4}"
              maxLength={4}
              placeholder="1234"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
              required
              autoComplete="off"
              className="font-mono"
            />
          </div>

          {error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Ver mi pedido
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}