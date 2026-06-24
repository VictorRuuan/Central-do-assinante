export type UserRole = "ADMIN" | "ATENDIMENTO" | "VENDEDOR" | "ASSINANTE";

export interface Subscriber {
  id: string;
  name: string;
  cpfCnpj: string;
  email?: string;
  phone?: string;
  role: UserRole;
  ixcCustomerId: string;
}
