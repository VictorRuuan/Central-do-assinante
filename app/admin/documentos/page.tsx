import { DemoShell } from "@/components/layout/demo-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getDemoDocuments } from "@/lib/demo-documents";
import { formatDate } from "@/lib/utils";
import { reviewDemoDocument } from "@/app/documentos/actions";

export default async function AdminDocumentosPage() {
  const documents = await getDemoDocuments();
  return (
    <DemoShell role="admin">
      <PageHeader
        title="Analise de documentos"
        description="Fila inicial para aprovacao, reprova ou solicitacao de reenvio."
      />

      <section className="space-y-3">
        {documents.map((document) => (
          <Card className="grid gap-4 lg:grid-cols-[1fr_auto]" key={document.id}>
            <div>
              <StatusBadge status={document.status} />
              <h2 className="mt-3 text-lg font-semibold text-slate-950">{document.customerName}</h2>
              <p className="mt-1 text-sm text-slate-500">
                Enviado em {formatDate(document.createdAt)}
              </p>
              {document.rejectionReason ? (
                <p className="mt-2 text-sm text-red-600">{document.rejectionReason}</p>
              ) : null}
            </div>
            <form action={reviewDemoDocument.bind(null, document.id)} className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <Button name="status" type="submit" value="APROVADO">Aprovar</Button>
              <Button name="status" type="submit" value="REENVIO_SOLICITADO" variant="secondary">Solicitar reenvio</Button>
              <Button name="status" type="submit" value="REPROVADO" variant="ghost">Reprovar</Button>
            </form>
          </Card>
        ))}
      </section>
    </DemoShell>
  );
}
