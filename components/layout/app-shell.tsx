"use client";

import {
  CreditCard,
  FileCheck2,
  FileText,
  FolderOpen,
  Home,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { VoyLogo } from "@/components/layout/voy-logo";
import type { DemoRole } from "@/lib/auth";
import { cn } from "@/lib/utils";

const clientNavItems = [
  { href: "/dashboard", label: "Início", icon: Home },
  { href: "/boletos", label: "Boletos", icon: CreditCard },
  { href: "/documentos", label: "Documentos", icon: FileCheck2 },
  { href: "/contratos", label: "Contratos", icon: FileText },
  { href: "/perfil", label: "Perfil", icon: UserRound },
];

const adminNavItems = [
  { href: "/admin", label: "Início", icon: Home },
  { href: "/admin/clientes", label: "Clientes", icon: UsersRound },
  { href: "/admin/documentos", label: "Documentos", icon: FolderOpen },
];

export function AppShell({ children, role }: { children: ReactNode; role: DemoRole }) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(sessionStorage.getItem("voy-sidebar-collapsed") === "true");
  }, []);

  function toggleSidebar() {
    setCollapsed(!collapsed);
    sessionStorage.setItem("voy-sidebar-collapsed", String(!collapsed));
  }

  const toggleLabel = collapsed ? "Expandir barra lateral" : "Recolher barra lateral";
  const isAdmin = role === "admin";
  const navItems = isAdmin ? adminNavItems : clientNavItems;
  const home = navItems[0].href;
  const title = isAdmin ? "Painel administrativo" : "Central do Assinante";

  return (
    <div className="min-h-screen bg-brand-50">
      <header className="flex items-center justify-between gap-2 border-b border-brand-100 bg-white px-4 py-3 lg:hidden">
        <Link className="flex items-center gap-3 font-semibold text-brand-950" href={home}>
          <VoyLogo size={44} />
          {title}
        </Link>
        <form action="/api/auth/logout" method="post">
          <button className="flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-brand-700" type="submit">
            <LogOut aria-hidden="true" className="size-4" />
            Sair
          </button>
        </form>
      </header>
      <aside className={cn(
        "fixed inset-y-0 left-0 hidden overflow-y-auto bg-gradient-to-b from-brand-700 to-brand-950 py-6 text-white lg:block",
        collapsed ? "w-20 px-3" : "w-72 px-5",
      )}>
        <div className="flex flex-col gap-2">
          <button
            aria-controls="sidebar-navigation"
            aria-expanded={!collapsed}
            aria-label={toggleLabel}
            className={cn(
              "flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-3 hover:bg-white/10",
              collapsed ? "w-full" : "self-end",
            )}
            onClick={toggleSidebar}
            title={toggleLabel}
            type="button"
          >
            {collapsed ? <PanelLeftOpen aria-hidden="true" className="size-5" /> : <PanelLeftClose aria-hidden="true" className="size-5" />}
          </button>
          <Link
            aria-label={title}
            className={cn(
              "flex items-center rounded-xl bg-white py-3 text-brand-950",
              collapsed ? "justify-center" : "gap-3 px-3",
            )}
            href={home}
          >
            <VoyLogo size={collapsed ? 36 : 52} />
            {!collapsed && <span className="font-semibold">{title}</span>}
          </Link>
        </div>

        <nav aria-label="Menu lateral" className="mt-6 space-y-1" id="sidebar-navigation">
          {navItems.map((item) => (
            <Link
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium hover:bg-white/10",
                collapsed && "justify-center",
              )}
              href={item.href}
              key={item.href}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="size-5" />
              <span className={collapsed ? "sr-only" : undefined}>{item.label}</span>
            </Link>
          ))}
        </nav>
        <form action="/api/auth/logout" className="mt-6" method="post">
          <button
            className={cn(
              "flex w-full items-center gap-3 rounded-lg border border-white/30 px-3 py-3 text-sm font-medium hover:bg-white/10",
              collapsed && "justify-center",
            )}
            title={collapsed ? "Sair" : undefined}
            type="submit"
          >
            <LogOut aria-hidden="true" className="size-5" />
            <span className={collapsed ? "sr-only" : undefined}>Sair</span>
          </button>
        </form>
      </aside>

      <main className={cn("pb-24 lg:min-h-screen lg:pb-8", collapsed ? "lg:ml-20" : "lg:ml-72")}>
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">{children}</div>
      </main>

      <nav className={cn(
        "fixed inset-x-0 bottom-0 z-20 grid border-t border-brand-100 bg-white/95 px-2 py-2 shadow-lg backdrop-blur lg:hidden",
        isAdmin ? "grid-cols-3" : "grid-cols-5",
      )}>
        {navItems.map((item) => (
          <Link
            className={cn(
              "flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-[11px] font-medium text-brand-700",
              "hover:bg-brand-50",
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
