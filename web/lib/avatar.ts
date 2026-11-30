import sharp from "sharp";

const MAX_UPLOAD_BYTES = 12 * 1024 * 1024; // 12 MB raw upload

/** Square crop with face biased toward upper center (matches legacy site avatars). */
export async function processMemberAvatar(input: Buffer): Promise<Buffer> {
  if (!input?.length) {
    throw new Error("Empty image file");
  }
  if (input.length > MAX_UPLOAD_BYTES) {
    throw new Error("Image is too large (max 12 MB). Please compress or export as JPEG/PNG.");
  }

  let image;
  try {
    image = sharp(input, { failOn: "none", animated: false }).rotate();
  } catch {
    throw new Error(
      "Could not read this image. Export as JPEG or PNG (iPhone: Photos → Share → Options → Most Compatible).",
    );
  }

  const meta = await image.metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;
  if (!width || !height) {
    throw new Error(
      "Invalid image dimensions. Try JPEG/PNG. HEIC from iPhone is often unsupported — convert first.",
    );
  }

  const side = Math.min(width, height);
  const left = Math.max(0, Math.round((width - side) / 2));
  // Bias toward upper third so faces stay in frame for typical headshots.
  const top = Math.max(0, Math.min(height - side, Math.round((height - side) * 0.38)));
  const extractWidth = Math.min(side, width - left);
  const extractHeight = Math.min(side, height - top);
  if (extractWidth < 8 || extractHeight < 8) {
    throw new Error("Image is too small after crop");
  }

  try {
    return await image
      .extract({
        left,
        top,
        width: extractWidth,
        height: extractHeight,
      })
      .resize(512, 512, { fit: "cover" })
      .webp({ quality: 85 })
      .toBuffer();
  } catch {
    throw new Error(
      "Could not process this photo. Please use a standard JPEG or PNG headshot.",
    );
  }
}

export { MAX_UPLOAD_BYTES };
