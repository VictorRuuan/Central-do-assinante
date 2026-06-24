import type { UserRole } from "@/types/user";

const roleRank: Record<UserRole, number> = {
  ASSINANTE: 1,
  VENDEDOR: 2,
  ATENDIMENTO: 3,
  ADMIN: 4,
};

export function canAccessRole(userRole: UserRole, requiredRole: UserRole) {
  return roleRank[userRole] >= roleRank[requiredRole];
}

export function canReviewDocuments(role: UserRole) {
  return role === "ADMIN" || role === "ATENDIMENTO";
}
