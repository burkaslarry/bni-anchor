import { put } from "@vercel/blob";
import { requireAdmin } from "@/lib/auth";
import { MAX_UPLOAD_BYTES, processMemberAvatar } from "@/lib/avatar";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

function isUploadFile(value: FormDataEntryValue | null): value is File {
  return typeof File !== "undefined" && value instanceof File && value.size > 0;
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Could not read upload. File may be too large for this server." },
      { status: 400 },
    );
  }

  const file = form.get("file");
  const slug = String(form.get("slug") ?? "")
    .trim()
    .toLowerCase();
  if (!isUploadFile(file) || !slug) {
    return NextResponse.json({ error: "file and slug are required" }, { status: 400 });
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return NextResponse.json(
      { error: "Slug must be lowercase letters, numbers and hyphens (e.g. judy-chai)" },
      { status: 400 },
    );
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "Image is too large (max 12 MB). Compress or export as JPEG/PNG." },
      { status: 400 },
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  let processed: Buffer;
  try {
    processed = await processMemberAvatar(bytes);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Could not process image";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const pathname = `members/${slug}.webp`;

  // Preferred: Vercel Blob (public URL). Fallback: data URL so admin save still works
  // when BLOB_READ_WRITE_TOKEN is missing (common misconfig that blocked Raymond).
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await put(pathname, processed, {
        access: "public",
        contentType: "image/webp",
        addRandomSuffix: false,
        allowOverwrite: true,
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });
      return NextResponse.json({ url: blob.url, storage: "blob" });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Blob upload failed";
      return NextResponse.json({ error: `Photo storage failed: ${message}` }, { status: 503 });
    }
  }

  const dataUrl = `data:image/webp;base64,${processed.toString("base64")}`;
  return NextResponse.json({
    url: dataUrl,
    storage: "data-url",
    warning:
      "BLOB_READ_WRITE_TOKEN is not set. Photo saved as an embedded image. Create a Vercel Blob store for production.",
  });
}
