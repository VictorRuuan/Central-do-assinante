import { cookies } from "next/headers";
import { mockDocuments, mockSubscriber } from "@/lib/mock-data";
import type { DocumentStatus, DocumentUpload } from "@/types/document";

const cookieName = "central_demo_documents";
const statuses: DocumentStatus[] = ["PENDENTE", "APROVADO", "REPROVADO", "REENVIO_SOLICITADO"];

type DemoEntry = { id: string; status: DocumentStatus; createdAt?: string };

async function readEntries(): Promise<DemoEntry[]> {
  const raw = (await cookies()).get(cookieName)?.value;

  try {
    const entries: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(entries)) return [];
    return entries.filter((entry): entry is DemoEntry =>
      entry && typeof entry.id === "string" && statuses.includes(entry.status)
      && (entry.createdAt === undefined || Number.isFinite(Date.parse(entry.createdAt)))
    );
  } catch {
    return [];
  }
}

export async function getDemoDocuments() {
  const entries = await readEntries();
  const submitted: DocumentUpload[] = entries.flatMap((entry) => entry.createdAt ? [{
    id: entry.id,
    userId: mockSubscriber.id,
    customerName: mockSubscriber.name,
    documentFrontUrl: "",
    documentBackUrl: "",
    selfieUrl: "",
    status: entry.status,
    createdAt: entry.createdAt,
  }] : []);

  return [...submitted, ...mockDocuments.map((document) => {
    const update = entries.find((entry) => entry.id === document.id && !entry.createdAt);
    if (!update) return document;
    return { ...document, status: update.status, rejectionReason: undefined };
  })];
}

export async function saveDemoDocument(id: string, status: DocumentStatus, createdAt?: string) {
  const entries = await readEntries();
  const previous = entries.find((entry) => entry.id === id);
  const updated = { id, status, createdAt: createdAt ?? previous?.createdAt };
  const next = [updated, ...entries.filter((entry) => entry.id !== id)];
  const submissions = next.filter((entry) => entry.createdAt).slice(0, 10);
  const initial = next.filter((entry) => !entry.createdAt);
  (await cookies()).set(cookieName, JSON.stringify([...submissions, ...initial]), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}
