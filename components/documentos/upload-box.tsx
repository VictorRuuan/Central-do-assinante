import { UploadCloud } from "lucide-react";

export function UploadBox({ title, description }: { title: string; description: string }) {
  return (
    <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-5 text-center transition hover:border-brand-500 hover:bg-brand-50">
      <UploadCloud className="mb-3 size-8 text-brand-600" />
      <span className="font-semibold text-slate-950">{title}</span>
      <span className="mt-1 text-sm text-slate-500">{description}</span>
      <input accept="image/*,.pdf" className="sr-only" type="file" />
    </label>
  );
}
