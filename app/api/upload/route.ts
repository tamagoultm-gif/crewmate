import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { auth } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_BYTES = 200 * 1024 * 1024; // 200 MB
const ALLOWED_PREFIXES = ["image/", "video/"];

const ALLOWED_CONTENT_TYPES = [
  "image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/heic", "image/heif",
  "video/mp4", "video/quicktime", "video/webm", "video/x-matroska", "video/3gpp", "video/mpeg",
];

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") || "";

  // ---- Production: direct browser → Vercel Blob (no 4.5MB function limit) ----
  // The client (@vercel/blob/client `upload`) posts a JSON handshake here to get a
  // short-lived token, then streams the file straight to Blob storage.
  if (contentType.includes("application/json")) {
    const body = (await req.json()) as HandleUploadBody;
    try {
      const json = await handleUpload({
        body,
        request: req,
        onBeforeGenerateToken: async () => {
          const session = await auth();
          if (!session?.user) throw new Error("You must be logged in to upload.");
          return {
            allowedContentTypes: ALLOWED_CONTENT_TYPES,
            maximumSizeInBytes: MAX_BYTES,
            addRandomSuffix: true,
          };
        },
        onUploadCompleted: async () => {
          // Nothing to do — the client already has the final URL.
        },
      });
      return NextResponse.json(json);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Upload failed";
      return NextResponse.json({ error: msg }, { status: 400 });
    }
  }

  // ---- Local development: write to /public/uploads (small files only) ----
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!ALLOWED_PREFIXES.some((p) => file.type.startsWith(p))) {
    return NextResponse.json({ error: "Only images and videos are allowed" }, { status: 415 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File is too large (max 200MB)" }, { status: 413 });
  }

  const ext = EXT[file.type] || (file.name.split(".").pop() || "bin").toLowerCase();
  const filename = `${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
  const kind = file.type.startsWith("video/") ? "video" : "image";

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(uploadsDir, filename), bytes);

  return NextResponse.json({ url: `/uploads/${filename}`, kind, type: file.type });
}
