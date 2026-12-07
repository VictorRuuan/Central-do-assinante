import {
  mockContracts, //CONTRATOS SIMULADOS PARA TESTES
  mockInvoices, //FATURAS SIMULADAS PARA TESTES
  mockPlan, //PLANO SIMULADO PARA TESTES
  mockSignatureDocuments, //DOCUMENTOS DE ASSINATURA SIMULADOS PARA TESTES
  mockSubscriber, //ASSINANTE SIMULADO PARA TESTES

} from "@/lib/mock-data";
import type { Invoice } from "@/types/invoice";
import type { 
  Contract, 
  CustomerPlan,
  SignatureDocument,
  SupportTicketInput,
} from "@/types/ixc";
import type { Subscriber } from "@/types/user";

type IxcRequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
};

class IxcClient {
  private readonly baseUrl = process.env.IXC_BASE_URL;
  private readonly token = process.env.IXC_TOKEN;

  async findCustomerByCpfCnpj(cpfCnpj: string): Promise<Subscriber | null> {
    if (cpfCnpj.replace(/\D/g, "") === mockSubscriber.cpfCnpj.replace(/\D/g, "")) {
      return mockSubscriber;
    }

    return null;
  }

  async getCustomerContracts(ixcCustomerId: string): Promise<Contract[]> {
    void ixcCustomerId;
    return mockContracts;
  }

  async getCustomerInvoices(ixcCustomerId: string): Promise<Invoice[]> {
    void ixcCustomerId;
    return mockInvoices;
  }

  async getCustomerPlan(ixcCustomerId: string): Promise<CustomerPlan> {
    void ixcCustomerId;
    return mockPlan;
  }

  async getCustomerDocuments(ixcCustomerId: string) {
    void ixcCustomerId;
    return [];
  }

  async getSignaturePendingDocuments(
    ixcCustomerId: string,
  ): Promise<SignatureDocument[]> {
    void ixcCustomerId;
    return mockSignatureDocuments;
  }

  async createSupportTicket(data: SupportTicketInput) {
    return {
      id: "ticket_mock",
      protocol: "202606220001",
      ...data,
    };
  }

  async attachDocumentToCustomer(_ixcCustomerId: string, file: File) {
    return {
      id: "attachment_mock",
      fileName: file.name,
    };
  }

  private async request<T>(path: string, options: IxcRequestOptions = {}): Promise<T> {
    if (!this.baseUrl || !this.token) {
      throw new Error("IXC API is not configured. Set IXC_BASE_URL and IXC_TOKEN.");
    }

    const response = await fetch(new URL(path, this.baseUrl), {
      method: options.method ?? "GET",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
    });

    if (process.env.NODE_ENV === "development") {
      console.info("[IXC]", options.method ?? "GET", path, response.status);
    }

    if (!response.ok) {
      throw new Error(`IXC request failed: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  }
}

export const ixc = new IxcClient();
