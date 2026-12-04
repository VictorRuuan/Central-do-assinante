import Link from "next/link";
import { DemoShell } from "@/components/layout/demo-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { getDemoDocuments } from "@/lib/demo-documents";

export default async function AdminPage() {
  const documents = await getDemoDocuments();
  const pendingCount = documents.filter((document) => document.status === "PENDENTE").length;

  return (
    <DemoShell role="admin">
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
            <p className="mt-2 text-3xl font-bold text-slate-950">1</p>
          </Card>
        </Link>
      </div>
    </DemoShell>
  );
}
