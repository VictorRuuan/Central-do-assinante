import { ContractCard } from "@/components/contratos/contract-card";
import { DemoShell } from "@/components/layout/demo-shell";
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
    <DemoShell>
      <PageHeader
        title="Contratos e termos"
        description="Contratos ativos, termos e documentos pendentes de assinatura."
      />

      {pendingSignatures.length > 0 ? (
        <Card className="mb-6 border-amber-200 bg-amber-50">
          <h2 className="font-semibold text-amber-900">Assinatura pendente</h2>
          <p className="mt-1 text-sm text-amber-800">
            Os contratos de demonstração estão disponíveis para consulta. A assinatura será feita pelo IXC Assina quando houver um link oficial.
          </p>
        </Card>
      ) : null}

      <section className="space-y-3">
        {contracts.map((contract) => (
          <ContractCard contract={contract} key={contract.id} />
        ))}
      </section>
    </DemoShell>
  );
}
