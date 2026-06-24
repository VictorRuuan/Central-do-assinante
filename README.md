# Central do Assinante

MVP em Next.js para uma central personalizada de assinantes de provedor de internet.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Dados mockados via `lib/ixc.ts`

## Rodando localmente

```bash
npm install
npm run dev
```

Configure as variaveis a partir de `.env.example` antes de usar Prisma ou integrar servicos reais.

## Rotas principais

- `/login`
- `/dashboard`
- `/boletos`
- `/documentos`
- `/contratos`
- `/perfil`
- `/admin`
- `/admin/clientes`
- `/admin/documentos`

## Integracao IXC

O arquivo `lib/ixc.ts` centraliza os metodos esperados para a API do IXC. Nesta fase ele retorna mocks e nao chama a API real.
