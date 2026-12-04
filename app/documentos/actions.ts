"use server";

import { redirect } from "next/navigation";
import { getDemoRole } from "@/lib/auth";
import { getDemoDocuments, saveDemoDocument } from "@/lib/demo-documents";

export async function submitDemoDocuments() {
  if ((await getDemoRole()) !== "cliente") redirect("/");
  await saveDemoDocument(crypto.randomUUID(), "PENDENTE", new Date().toISOString());
  redirect("/documentos?envio=registrado");
}

export async function reviewDemoDocument(id: string, formData: FormData) {
  if ((await getDemoRole()) !== "admin") redirect("/");
  const status = formData.get("status");
  if (status !== "APROVADO" && status !== "REPROVADO" && status !== "REENVIO_SOLICITADO") return;
  const documents = await getDemoDocuments();
  if (!documents.some((document) => document.id === id)) return;
  await saveDemoDocument(id, status);
  redirect("/admin/documentos");
}
