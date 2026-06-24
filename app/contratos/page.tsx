import { ContractCard } from "@/components/contratos/contract-card";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { ixc } from "@/lib/ixc";
import { mockSubscriber } from "@/lib/mock-data";

export default async function ContratosPage() {
  const [contracts, pendingSignatures] = await Promise.all([
    ixc.getCustomerContracts(mockSubscriber.ixcCustomerId),
    ixc.getSignaturePendingDocuments(mockSubscriber.ixcCustomerId),
  ]);

  return (
    <AppShell>
      <PageHeader
        title="Contratos e termos"
        description="Contratos ativos, termos e documentos pendentes de assinatura."
      />

      {pendingSignatures.length > 0 ? (
        <Card className="mb-6 border-amber-200 bg-amber-50">
          <h2 className="font-semibold text-amber-900">Assinatura pendente</h2>
          <p className="mt-1 text-sm text-amber-800">
            Existem documentos aguardando assinatura. Nesta fase, o botao deve redirecionar
            para o fluxo oficial do IXC Assina quando o link real estiver disponivel.
          </p>
        </Card>
      ) : null}

      <section className="space-y-3">
        {contracts.map((contract) => (
          <ContractCard contract={contract} key={contract.id} />
        ))}
      </section>
    </AppShell>
  );
}
