import { UploadBox } from "@/components/documentos/upload-box";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { mockDocuments, mockSubscriber } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function DocumentosPage() {
  const documents = mockDocuments.filter((document) => document.userId === mockSubscriber.id);

  return (
    <AppShell>
      <PageHeader
        title="Documentos"
        description="Envie documento de identificacao e selfie. A equipe interna valida antes de qualquer integracao com o IXC."
      />

      <Card>
        <h2 className="text-lg font-semibold text-slate-950">Novo envio</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <UploadBox description="Imagem ou PDF da frente do documento." title="Frente do RG/CNH" />
          <UploadBox description="Imagem ou PDF do verso do documento." title="Verso do RG/CNH" />
          <UploadBox description="Selfie segurando o documento." title="Selfie com documento" />
        </div>
        <div className="mt-5 flex justify-end">
          <Button>Enviar para analise</Button>
        </div>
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
            <Button variant="secondary">Ver detalhes</Button>
          </Card>
        ))}
      </section>
    </AppShell>
  );
}
