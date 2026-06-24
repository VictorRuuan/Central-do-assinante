import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { mockDocuments } from "@/lib/mock-data";

export default function AdminPage() {
  const pendingCount = mockDocuments.filter((document) => document.status === "PENDENTE").length;

  return (
    <AppShell>
      <PageHeader
        title="Painel interno"
        description="Base inicial para atendimento, documentos, clientes e auditoria."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/admin/documentos">
          <Card>
            <p className="text-sm text-slate-500">Documentos pendentes</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{pendingCount}</p>
          </Card>
        </Link>
        <Link href="/admin/clientes">
          <Card>
            <p className="text-sm text-slate-500">Clientes mockados</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">2</p>
          </Card>
        </Link>
        <Card>
          <p className="text-sm text-slate-500">Logs basicos</p>
          <p className="mt-2 text-3xl font-bold text-slate-950">0</p>
        </Card>
      </div>
    </AppShell>
  );
}
