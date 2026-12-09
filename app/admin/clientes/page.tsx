import { Search } from "lucide-react";
import { DemoShell } from "@/components/layout/demo-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { mockSubscriber } from "@/lib/mock-data";

export default async function AdminClientesPage({ searchParams }: { searchParams: Promise<{ busca?: string }> }) {
  const { busca } = await searchParams;
  const query = typeof busca === "string" ? busca.trim() : "";
  const digits = query.replace(/\D/g, "");
  const matches = mockSubscriber.name.toLowerCase().includes(query.toLowerCase())
    || (digits.length > 0 && mockSubscriber.cpfCnpj.replace(/\D/g, "").includes(digits));
  return (
    <DemoShell role="admin">
      <PageHeader
        title="Clientes"
        description="Consulta inicial por CPF/CNPJ. A integracao real vira pelo backend."
      />

      <Card>
        <form action="/admin/clientes">
          <label className="text-sm font-medium text-slate-700" htmlFor="search">
            Buscar cliente
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3">
            <Search className="size-5 text-slate-400" />
            <input
              className="h-12 min-w-0 flex-1 outline-none"
              defaultValue={query}
              id="search"
              name="busca"
              placeholder="Digite CPF, CNPJ ou nome"
              type="search"
            />
            <button className="min-h-11 px-2 text-sm font-semibold text-brand-700" type="submit">Buscar</button>
          </div>
        </form>
      </Card>

      {matches ? <Card className="mt-4">
        <p className="text-sm text-slate-500">Cliente demo</p>
        <h2 className="mt-1 text-lg font-semibold text-slate-950">{mockSubscriber.name}</h2>
        <p className="mt-1 text-sm text-slate-500">
          {mockSubscriber.cpfCnpj} · IXC {mockSubscriber.ixcCustomerId}
        </p>
      </Card> : <p className="mt-4 text-sm text-slate-600">Nenhum cliente encontrado.</p>}
    </DemoShell>
  );
}
