import {
  CreditCard,
  FileCheck2,
  FileText,
  Home,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Inicio", icon: Home },
  { href: "/boletos", label: "Boletos", icon: CreditCard },
  { href: "/documentos", label: "Documentos", icon: FileCheck2 },
  { href: "/contratos", label: "Contratos", icon: FileText },
  { href: "/perfil", label: "Perfil", icon: UserRound },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white px-5 py-6 lg:block">
        <Link className="flex items-center gap-3" href="/dashboard">
          <div className="flex size-11 items-center justify-center rounded-lg bg-brand-600 text-white">
            <ShieldCheck className="size-6" />
          </div>
          <div>
            <p className="font-semibold text-slate-950">Central do Assinante</p>
            <p className="text-sm text-slate-500">Provedor de internet</p>
          </div>
        </Link>

        <nav className="mt-8 space-y-1">
          {navItems.map((item) => (
            <Link
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
              href={item.href}
              key={item.href}
            >
              <item.icon className="size-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className="mt-8 flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
          href="/admin"
        >
          <ShieldCheck className="size-5" />
          Painel interno
        </Link>
      </aside>

      <main className="min-h-screen pb-24 lg:ml-72 lg:pb-8">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">{children}</div>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-slate-200 bg-white/95 px-2 py-2 shadow-lg backdrop-blur lg:hidden">
        {navItems.map((item) => (
          <Link
            className={cn(
              "flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-slate-600",
              "hover:bg-slate-100",
            )}
            href={item.href}
            key={item.href}
          >
            <item.icon className="size-5" />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
