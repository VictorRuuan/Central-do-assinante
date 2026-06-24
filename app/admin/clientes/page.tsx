import { Search } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { mockSubscriber } from "@/lib/mock-data";

export default function AdminClientesPage() {
  return (
    <AppShell>
      <PageHeader
        title="Clientes"
        description="Consulta inicial por CPF/CNPJ. A integracao real vira pelo backend."
      />

      <Card>
        <label className="text-sm font-medium text-slate-700" htmlFor="search">
          Buscar cliente
        </label>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3">
          <Search className="size-5 text-slate-400" />
          <input
            className="h-12 flex-1 outline-none"
            id="search"
            placeholder="Digite CPF, CNPJ ou nome"
            type="search"
          />
        </div>
      </Card>

      <Card className="mt-4">
        <p className="text-sm text-slate-500">Cliente demo</p>
        <h2 className="mt-1 text-lg font-semibold text-slate-950">{mockSubscriber.name}</h2>
        <p className="mt-1 text-sm text-slate-500">
          {mockSubscriber.cpfCnpj} · IXC {mockSubscriber.ixcCustomerId}
        </p>
      </Card>
    </AppShell>
  );
}
