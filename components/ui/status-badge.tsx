import { cn } from "@/lib/utils";

const toneByStatus: Record<string, string> = {
  ATIVO: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  ABERTO: "bg-amber-50 text-amber-700 ring-amber-200",
  PAGO: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  VENCIDO: "bg-red-50 text-red-700 ring-red-200",
  PENDENTE: "bg-amber-50 text-amber-700 ring-amber-200",
  APROVADO: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  REPROVADO: "bg-red-50 text-red-700 ring-red-200",
  REENVIO_SOLICITADO: "bg-blue-50 text-blue-700 ring-blue-200",
  PENDENTE_ASSINATURA: "bg-amber-50 text-amber-700 ring-amber-200",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
        toneByStatus[status] ?? "bg-slate-100 text-slate-700 ring-slate-200",
      )}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
