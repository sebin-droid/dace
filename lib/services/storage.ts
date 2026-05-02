export type StoredFile = {
  storageProvider: "cloudinary" | "s3" | "local";
  storageKey: string;
  fileName: string;
  mimeType: string;
  checksum?: string;
};

export async function prepareDocumentRecord(file: File): Promise<StoredFile> {
  const provider = process.env.CLOUDINARY_URL ? "cloudinary" : "local";
  return {
    storageProvider: provider,
    storageKey: `${provider}/documents/${crypto.randomUUID()}-${file.name}`,
    fileName: file.name,
    mimeType: file.type || "application/octet-stream"
  };
}
