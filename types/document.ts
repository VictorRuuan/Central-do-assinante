export type DocumentStatus =
  | "PENDENTE"
  | "APROVADO"
  | "REPROVADO"
  | "REENVIO_SOLICITADO";

export interface DocumentUpload {
  id: string;
  userId: string;
  customerName: string;
  documentFrontUrl: string;
  documentBackUrl: string;
  selfieUrl: string;
  status: DocumentStatus;
  rejectionReason?: string;
  reviewedBy?: string;
  createdAt: string;
  reviewedAt?: string;
}
