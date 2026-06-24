export type InvoiceStatus = "ABERTO" | "PAGO" | "VENCIDO";

export interface Invoice {
  id: string;
  amount: number;
  dueDate: string;
  paidAt?: string;
  status: InvoiceStatus;
  barcode?: string;
  pixCode?: string;
  pdfUrl?: string;
}
