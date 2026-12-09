 // PERMISSÕES QUE CADA USUÁRIO TEM DE ACORDO COM O SEU PAPEL/CARGO 


import type { UserRole } from "@/types/user"; // IMPORTA O TIPO DE DADOS UserRole DO ARQUIVO types/user.ts PARA SER USADO NESTE ARQUIVO DE PERMISSÕES.

const roleRank: Record <UserRole, number> = {  // A TABELA DE HIERARQUIA DE CARGOS, ONDE CADA CARGO TEM UM NÍVEL DE ACESSO ASSOCIADO.
  ASSINANTE: 1,                               // O CARGO DE ASSINANTE TEM O NÍVEL DE ACESSO MAIS BAIXO (1).
  VENDEDOR: 2,                                // O CARGO DE VENDEDOR TEM UM NÍVEL DE ACESSO MÉDIO (2).
  ATENDIMENTO: 3,                             // O CARGO DE ATENDIMENTO TEM UM NÍVEL DE ACESSO ALTO (3).
  ADMIN: 4,                                   // O CARGO DE ADMIN TEM O NÍVEL DE ACESSO MAIS ALTO (4).
};

export function canAccessRole(userRole: UserRole, requiredRole: UserRole) { // COMPARA O NÍVEL DO CARGO DO USUÁRIO COM O NÍVEL DO CARGO REQUERIDO PARA DETERMINAR SE O USUÁRIO TEM PERMISSÃO DE ACESSO.
  return roleRank[userRole] >= roleRank[requiredRole];
}

export function canReviewDocuments(role: UserRole) { // CRIA UMA VERIFICAÇÃO DIRETA (SIM OU NÃO)_PARA SABER SE O USUÁRIO PODE REVISAR DOCUMENTOS. 
  return role === "ADMIN" || role === "ATENDIMENTO"; //RETORNA VERDADEIRO SE O CARGO DO USUÁRIO FOR ADMIN OU ATENDIMENTO, CASO CONTRÁRIO RETORNA FALSO.
}
