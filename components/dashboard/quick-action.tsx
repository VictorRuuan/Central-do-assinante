import type { LucideIcon } from "lucide-react";
import Link from "next/link";

export function QuickAction({
  href,
  icon: Icon,
  label,
  description,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  description: string;
}) {
  return (
    <Link
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-brand-100"
      href={href}
    >
      <Icon className="mb-3 size-6 text-brand-600" />
      <p className="font-semibold text-slate-950">{label}</p>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </Link>
  );
}
