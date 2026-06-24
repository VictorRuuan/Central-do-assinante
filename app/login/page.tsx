import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <Card className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-lg bg-brand-600 text-white">
            <ShieldCheck className="size-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-950">Acesse sua central</h1>
          <p className="mt-2 text-sm text-slate-500">
            Use CPF/CNPJ e senha. Nesta primeira versao, o acesso usa dados mockados.
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="cpfCnpj">
              CPF ou CNPJ
            </label>
            <input
              className="mt-1 h-12 w-full rounded-lg border border-slate-300 px-3 text-slate-950 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              id="cpfCnpj"
              name="cpfCnpj"
              placeholder="000.000.000-00"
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
              placeholder="Sua senha"
              type="password"
            />
          </div>

          <Button className="w-full" type="submit">
            Entrar
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          MVP sem validacao real do IXC.{" "}
          <Link className="font-semibold text-brand-600" href="/dashboard">
            Entrar como assinante demo
          </Link>
        </p>
      </Card>
    </main>
  );
}
