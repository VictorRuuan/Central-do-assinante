import { CreditCard, FileCheck2, FileText, Headphones, Wifi } from "lucide-react";
import { DemoShell } from "@/components/layout/demo-shell";
import { PageHeader } from "@/components/layout/page-header";
import { QuickAction } from "@/components/dashboard/quick-action";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { ixc } from "@/lib/ixc";
import { formatCurrency, formatDate } from "@/lib/utils";
import { mockSubscriber } from "@/lib/mock-data";

export default async function DashboardPage() {
  const [plan, invoices] = await Promise.all([
    ixc.getCustomerPlan(mockSubscriber.ixcCustomerId),
    ixc.getCustomerInvoices(mockSubscriber.ixcCustomerId),
  ]);
  const openInvoice = invoices.find((invoice) => invoice.status === "ABERTO");

  return (
    <DemoShell>
      <PageHeader
        title={`Ola, ${mockSubscriber.name.split(" ")[0]}`}
        description="Resumo da sua assinatura, faturas e documentos."
      />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <Card className="bg-gradient-to-br from-brand-600 to-brand-950 text-white">
          <p className="text-sm text-brand-100">Plano atual</p>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold">{plan.name}</h2>
              <p className="mt-2 text-brand-100">
                {plan.downloadSpeed} mega download / {plan.uploadSpeed} mega upload
              </p>
            </div>
            <StatusBadge status={plan.contractStatus} />
          </div>
        </Card>

        <Card>
          <p className="text-sm text-slate-500">Proximo vencimento</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">
            {openInvoice ? formatDate(openInvoice.dueDate) : "Sem faturas"}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Fatura em aberto: {openInvoice ? formatCurrency(openInvoice.amount) : "R$ 0,00"}
          </p>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">CPF/CNPJ</p>
          <p className="mt-2 font-semibold text-slate-950">{mockSubscriber.cpfCnpj}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Endereco de instalacao</p>
          <p className="mt-2 font-semibold text-slate-950">{plan.installationAddress}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Login PPPoE</p>
          <p className="mt-2 font-semibold text-slate-950">{plan.pppoeLogin ?? "Nao informado"}</p>
        </Card>
      </div>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-semibold text-slate-950">Acoes rapidas</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <QuickAction
            description="Veja faturas abertas, pagas, PIX e codigo de barras."
            href="/boletos"
            icon={CreditCard}
            label="Boletos"
          />
          <QuickAction
            description="Envie RG/CNH e selfie para validacao interna."
            href="/documentos"
            icon={FileCheck2}
            label="Documentos"
          />
          <QuickAction
            description="Acompanhe contratos, termos e assinaturas pendentes."
            href="/contratos"
            icon={FileText}
            label="Contratos"
          />
          <QuickAction
            description="Consulte dados do seu plano e suporte."
            href="/perfil"
            icon={Headphones}
            label="Suporte"
          />
        </div>
      </section>

      <Card className="mt-6">
        <div className="flex items-start gap-3">
          <Wifi className="mt-1 size-6 text-brand-600" />
          <div>
            <h2 className="font-semibold text-slate-950">Central em modo MVP</h2>
            <p className="mt-1 text-sm text-slate-500">
              Os dados desta tela sao mockados. O frontend ja consome a camada
              `lib/ixc.ts`, preparada para trocar por chamadas reais ao backend/IXC.
            </p>
          </div>
        </div>
      </Card>
    </DemoShell>
  );
}
