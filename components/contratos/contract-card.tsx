import { Button } from "@/components/ui/button";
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
        <Button variant="secondary">Visualizar</Button>
        {contract.signatureUrl ? <Button>Assinar</Button> : null}
      </div>
    </Card>
  );
}
