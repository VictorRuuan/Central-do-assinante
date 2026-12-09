"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Invoice } from "@/types/invoice";

export function InvoiceCard({ invoice }: { invoice: Invoice }) {
  const { barcode, pixCode, pdfUrl } = invoice;
  const [message, setMessage] = useState("");
  const [manualCode, setManualCode] = useState("");

  async function copyCode(code: string, label: string) {
    try {
      await navigator.clipboard.writeText(code);
      setManualCode("");
      setMessage(`${label} copiado.`);
    } catch {
      setManualCode(code);
      setMessage("Selecione e copie o código abaixo.");
    }
  }

  return (
    <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <StatusBadge status={invoice.status} />
          <span className="text-sm text-slate-500">Vencimento {formatDate(invoice.dueDate)}</span>
        </div>
        <p className="text-2xl font-bold text-slate-950">{formatCurrency(invoice.amount)}</p>
        {invoice.paidAt ? (
          <p className="mt-1 text-sm text-slate-500">Pago em {formatDate(invoice.paidAt)}</p>
        ) : null}
      </div>

      <div className="grid gap-2 sm:min-w-48">
        {barcode && <Button onClick={() => copyCode(barcode, "Código de barras")} variant="secondary">Copiar código de barras</Button>}
        {pixCode && (
          <Button onClick={() => copyCode(pixCode, "PIX")} variant="secondary">Copiar PIX</Button>
        )}
        {pdfUrl === "#" && (
          <details className="rounded-lg border border-brand-100 px-3 py-2 text-sm">
            <summary className="cursor-pointer font-semibold text-brand-700">Ver boleto de demonstração</summary>
            <p className="mt-2 break-all">{invoice.barcode}</p>
            <p className="mt-1 text-slate-600">Boleto fictício, sem validade para pagamento.</p>
          </details>
        )}
        {pdfUrl && pdfUrl !== "#" && (
          <a className="rounded-lg bg-brand-600 px-4 py-2 text-center text-sm font-semibold text-white" href={pdfUrl}>Abrir boleto</a>
        )}
        <p aria-live="polite" className="text-sm text-brand-700">{message}</p>
        {manualCode && <input aria-label="Código para copiar" className="w-full rounded border border-brand-100 p-2 text-sm" onFocus={(event) => event.target.select()} readOnly value={manualCode} />}
      </div>
    </Card>
  );
}
