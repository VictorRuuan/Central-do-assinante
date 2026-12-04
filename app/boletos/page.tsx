import { DemoShell } from "@/components/layout/demo-shell";
import { PageHeader } from "@/components/layout/page-header";
import { InvoiceCard } from "@/components/boletos/invoice-card";
import { ixc } from "@/lib/ixc";
import { mockSubscriber } from "@/lib/mock-data";

export default async function BoletosPage() {
  const invoices = await ixc.getCustomerInvoices(mockSubscriber.ixcCustomerId);
  const openInvoices = invoices.filter((invoice) => invoice.status !== "PAGO");
  const paidInvoices = invoices.filter((invoice) => invoice.status === "PAGO");

  return (
    <DemoShell>
      <PageHeader
        title="Boletos e faturas"
        description="Faturas abertas, historico de pagamento e opcoes de copia para PIX ou codigo de barras."
      />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-950">Em aberto</h2>
        {openInvoices.map((invoice) => (
          <InvoiceCard invoice={invoice} key={invoice.id} />
        ))}
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold text-slate-950">Pagas</h2>
        {paidInvoices.map((invoice) => (
          <InvoiceCard invoice={invoice} key={invoice.id} />
        ))}
      </section>
    </DemoShell>
  );
}
