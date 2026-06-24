export interface CustomerPlan {
  name: string;
  downloadSpeed: number;
  uploadSpeed: number;
  contractStatus: "ATIVO" | "BLOQUEADO" | "CANCELADO" | "PENDENTE";
  installationAddress: string;
  pppoeLogin?: string;
}

export type ContractStatus = "ATIVO" | "PENDENTE_ASSINATURA" | "ENCERRADO";

export interface Contract {
  id: string;
  title: string;
  status: ContractStatus;
  createdAt: string;
  signedAt?: string;
  viewUrl?: string;
  signatureUrl?: string;
}

export interface SignatureDocument {
  id: string;
  title: string;
  signatureUrl: string;
  dueDate?: string;
}

export interface SupportTicketInput {
  subject: string;
  description: string;
  customerId: string;
}
