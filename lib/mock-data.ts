import type { DocumentUpload } from "@/types/document";
import type { Invoice } from "@/types/invoice";
import type { Contract, CustomerPlan, SignatureDocument } from "@/types/ixc";
import type { Subscriber } from "@/types/user";

export const mockSubscriber: Subscriber = {
  id: "user_joao",
  name: "Joao Silva",
  cpfCnpj: "123.456.789-00",
  email: "joao@email.com",
  phone: "(11) 99999-0000",
  role: "ASSINANTE",
  ixcCustomerId: "ixc_1024",
};

export const mockPlan: CustomerPlan = {
  name: "600 Mega Fibra",
  downloadSpeed: 600,
  uploadSpeed: 300,
  contractStatus: "ATIVO",
  installationAddress: "Rua das Fibras, 120 - Centro",
  pppoeLogin: "joao.silva",
};

export const mockInvoices: Invoice[] = [
  {
    id: "fat_001",
    amount: 99.9,
    dueDate: "2026-07-10",
    status: "ABERTO",
    barcode: "34191.79001 01043.510047 91020.150008 8 98760000009990",
    pixCode: "00020126580014br.gov.bcb.pix0136mock-chave-pix-ixc520400005303986540599.905802BR5920Provedor Demo6009Sao Paulo62070503***6304ABCD",
    pdfUrl: "#",
  },
  {
    id: "fat_002",
    amount: 99.9,
    dueDate: "2026-06-10",
    paidAt: "2026-06-09",
    status: "PAGO",
    barcode: "34191.79001 01043.510047 91020.150008 8 98750000009990",
    pdfUrl: "#",
  },
  {
    id: "fat_003",
    amount: 99.9,
    dueDate: "2026-05-10",
    paidAt: "2026-05-08",
    status: "PAGO",
    barcode: "34191.79001 01043.510047 91020.150008 8 98740000009990",
    pdfUrl: "#",
  },
];

export const mockContracts: Contract[] = [
  {
    id: "ctr_001",
    title: "Contrato de Prestacao de Servicos de Internet",
    status: "ATIVO",
    createdAt: "2026-01-15",
    signedAt: "2026-01-15",
    viewUrl: "#",
  },
  {
    id: "ctr_002",
    title: "Termo de Adesao ao Plano 600 Mega",
    status: "ATIVO",
    createdAt: "2026-01-15",
    signedAt: "2026-01-15",
    viewUrl: "#",
  },
  {
    id: "ctr_003",
    title: "Termo de Atualizacao Cadastral",
    status: "PENDENTE_ASSINATURA",
    createdAt: "2026-06-20",
    viewUrl: "#",
    signatureUrl: "#",
  },
];

export const mockSignatureDocuments: SignatureDocument[] = [
  {
    id: "sig_001",
    title: "Termo de Atualizacao Cadastral",
    signatureUrl: "#",
    dueDate: "2026-07-01",
  },
];

export const mockDocuments: DocumentUpload[] = [
  {
    id: "doc_001",
    userId: mockSubscriber.id,
    customerName: mockSubscriber.name,
    documentFrontUrl: "/mock/document-front.jpg",
    documentBackUrl: "/mock/document-back.jpg",
    selfieUrl: "/mock/selfie.jpg",
    status: "PENDENTE",
    createdAt: "2026-06-21T10:00:00.000Z",
  },
  {
    id: "doc_002",
    userId: "user_maria",
    customerName: "Maria Oliveira",
    documentFrontUrl: "/mock/document-front.jpg",
    documentBackUrl: "/mock/document-back.jpg",
    selfieUrl: "/mock/selfie.jpg",
    status: "REENVIO_SOLICITADO",
    rejectionReason: "Selfie sem nitidez suficiente.",
    reviewedBy: "Atendimento",
    createdAt: "2026-06-18T14:30:00.000Z",
    reviewedAt: "2026-06-19T09:15:00.000Z",
  },
];
