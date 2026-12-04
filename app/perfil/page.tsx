import { DemoShell } from "@/components/layout/demo-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { mockSubscriber } from "@/lib/mock-data";
import { ixc } from "@/lib/ixc";

export default async function PerfilPage() {
  const plan = await ixc.getCustomerPlan(mockSubscriber.ixcCustomerId);

  return (
    <DemoShell>
      <PageHeader
        title="Perfil e plano"
        description="Dados cadastrais e informacoes tecnicas principais do assinante."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-slate-950">Dados cadastrais</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-slate-500">Nome</dt>
              <dd className="font-medium text-slate-950">{mockSubscriber.name}</dd>
            </div>
            <div>
              <dt className="text-slate-500">CPF/CNPJ</dt>
              <dd className="font-medium text-slate-950">{mockSubscriber.cpfCnpj}</dd>
            </div>
            <div>
              <dt className="text-slate-500">E-mail</dt>
              <dd className="font-medium text-slate-950">{mockSubscriber.email}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Telefone</dt>
              <dd className="font-medium text-slate-950">{mockSubscriber.phone}</dd>
            </div>
          </dl>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-slate-950">Plano contratado</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-slate-500">Plano</dt>
              <dd className="font-medium text-slate-950">{plan.name}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Download</dt>
              <dd className="font-medium text-slate-950">{plan.downloadSpeed} mega</dd>
            </div>
            <div>
              <dt className="text-slate-500">Upload</dt>
              <dd className="font-medium text-slate-950">{plan.uploadSpeed} mega</dd>
            </div>
            <div>
              <dt className="text-slate-500">Instalacao</dt>
              <dd className="font-medium text-slate-950">{plan.installationAddress}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </DemoShell>
  );
}
