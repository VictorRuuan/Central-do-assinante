import Image from "next/image";
import { redirect } from "next/navigation";
import { VoyLogo } from "@/components/layout/voy-logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoAccounts, getDemoRole } from "@/lib/auth";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const role = await getDemoRole();
  if (role) redirect(demoAccounts[role].home);
  const { erro } = await searchParams;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-brand-700 px-4 py-6 sm:py-10 lg:flex-row lg:gap-12">
      <Image
        alt=""
        className="h-auto w-32 shrink-0 sm:w-40 lg:w-[min(35vw,26rem)]"
        height={800}
        priority
        sizes="(min-width: 1190px) 416px, (min-width: 1024px) 35vw, (min-width: 640px) 160px, 128px"
        src="/mascote-voy.webp"
        width={800}
      />
      <Card className="w-full max-w-md overflow-hidden rounded-2xl border-brand-500 p-0">
        <header className="bg-gradient-to-br from-brand-700 to-brand-950 px-6 py-6 text-center text-white">
          <div className="mb-3 flex justify-center">
            <VoyLogo size={88} />
          </div>
          <h1 className="text-2xl font-bold">Central do Assinante</h1>
        </header>

        <div className="p-6 sm:p-8">
          <form action="/api/auth/login" className="space-y-4" method="post">
            {erro === "credenciais" && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                Usuário ou senha inválidos.
              </p>
            )}
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="username">
                Usuário
              </label>
              <input
                className="mt-1 h-12 w-full rounded-lg border border-slate-300 px-3 text-slate-950 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                autoComplete="username"
                id="username"
                name="username"
                required
                type="text"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="password">
                Senha
              </label>
              <input
                className="mt-1 h-12 w-full rounded-lg border border-slate-300 px-3 text-slate-950 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                id="password"
                name="password"
                autoComplete="current-password"
                required
                type="password"
              />
            </div>

            <Button className="w-full" type="submit">
              Entrar
            </Button>
          </form>

          <dl className="mt-6 grid grid-cols-2 gap-3 rounded-lg bg-brand-50 p-3 text-sm text-brand-950">
            <div>
              <dt className="font-semibold">Cliente</dt>
              <dd>Usuário <code>cliente</code></dd>
              <dd>Senha <code>{demoAccounts.cliente.password}</code></dd>
            </div>
            <div>
              <dt className="font-semibold">Administrador</dt>
              <dd>Usuário <code>admin</code></dd>
              <dd>Senha <code>{demoAccounts.admin.password}</code></dd>
            </div>
          </dl>
        </div>
      </Card>
    </main>
  );
}
