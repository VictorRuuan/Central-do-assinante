import { UploadBox } from "@/components/documentos/upload-box";
import { DemoShell } from "@/components/layout/demo-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getDemoDocuments } from "@/lib/demo-documents";
import { mockSubscriber } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { submitDemoDocuments } from "./actions";

export default async function DocumentosPage({ searchParams }: { searchParams: Promise<{ envio?: string }> }) {
  const [{ envio }, allDocuments] = await Promise.all([searchParams, getDemoDocuments()]);
  const documents = allDocuments.filter((document) => document.userId === mockSubscriber.id);

  return (
    <DemoShell>
      <PageHeader
        title="Documentos"
        description="Simule o envio de documentos usando arquivos de exemplo. O histórico fica neste navegador."
      />

      <Card>
        <h2 className="text-lg font-semibold text-slate-950">Novo envio</h2>
        {envio === "registrado" && (
          <p className="mt-2 text-sm text-brand-700" role="status">Envio de demonstração registrado.</p>
        )}
        <form action={submitDemoDocuments}>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <UploadBox description="Imagem ou PDF da frente do documento." title="Frente do RG/CNH" />
            <UploadBox description="Imagem ou PDF do verso do documento." title="Verso do RG/CNH" />
            <UploadBox description="Selfie segurando o documento." title="Selfie com documento" />
          </div>
          <div className="mt-5 flex justify-end">
            <Button type="submit">Enviar para análise</Button>
          </div>
        </form>
      </Card>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold text-slate-950">Historico</h2>
        {documents.map((document) => (
          <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" key={document.id}>
            <div>
              <StatusBadge status={document.status} />
              <p className="mt-2 font-semibold text-slate-950">
                Enviado em {formatDate(document.createdAt)}
              </p>
              {document.rejectionReason ? (
                <p className="mt-1 text-sm text-red-600">{document.rejectionReason}</p>
              ) : null}
            </div>
            <details className="rounded-lg border border-brand-100 px-3 py-2 text-sm">
              <summary className="cursor-pointer font-semibold text-brand-700">Ver detalhes</summary>
              <p className="mt-2">Envio de demonstração de {document.customerName}.</p>
            </details>
          </Card>
        ))}
      </section>
    </DemoShell>
  );
}
