import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Invoice } from "@/types/invoice";

export function InvoiceCard({ invoice }: { invoice: Invoice }) {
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
        <Button variant="secondary">Copiar codigo de barras</Button>
        {invoice.pixCode ? <Button variant="secondary">Copiar PIX</Button> : null}
        <Button>Abrir boleto</Button>
      </div>
    </Card>
  );
}
