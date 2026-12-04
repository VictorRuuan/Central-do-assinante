import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatDate } from "@/lib/utils";
import type { Contract } from "@/types/ixc";

export function ContractCard({ contract }: { contract: Contract }) {
  return (
    <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <StatusBadge status={contract.status} />
        <h2 className="mt-3 text-lg font-semibold text-slate-950">{contract.title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          Criado em {formatDate(contract.createdAt)}
          {contract.signedAt ? ` · Assinado em ${formatDate(contract.signedAt)}` : ""}
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:min-w-44">
        {contract.viewUrl === "#" ? (
          <details className="rounded-lg border border-brand-100 px-3 py-2 text-sm">
            <summary className="cursor-pointer font-semibold text-brand-700">Visualizar resumo</summary>
            <p className="mt-2">{contract.title}</p>
            <p className="mt-1 text-slate-600">Documento de demonstração.</p>
          </details>
        ) : (
          contract.viewUrl && <a className="font-semibold text-brand-700" href={contract.viewUrl}>Visualizar</a>
        )}
        {contract.signatureUrl && contract.signatureUrl !== "#" && (
          <a className="rounded-lg bg-brand-600 px-4 py-2 text-center text-sm font-semibold text-white" href={contract.signatureUrl}>Assinar</a>
        )}
      </div>
    </Card>
  );
}
