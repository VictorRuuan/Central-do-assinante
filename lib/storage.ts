export interface StoredFile {
  url: string;
  provider: string;
}

export async function uploadDocumentMock(fileName: string): Promise<StoredFile> {
  return {
    url: `/uploads/mock/${encodeURIComponent(fileName)}`,
    provider: process.env.STORAGE_PROVIDER ?? "local",
  };
}
