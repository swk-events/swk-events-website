'use client';

/** Max longest edge for uploaded images (keeps hero/event assets sharp without huge files). */
const MAX_DIMENSION = 1920;
/** WebP quality 0–1 — good balance of size vs visual fidelity. */
const WEBP_QUALITY = 0.82;

/**
 * Compresses and converts an image File to WebP via canvas.
 * Non-image files (e.g. video) are returned unchanged.
 */
export async function optimizeImageForUpload(file: File): Promise<File> {
  if (!file.type.startsWith('image/')) {
    return file;
  }

  // Already-small WebP under ~200KB — skip re-encode unless oversized
  if (file.type === 'image/webp' && file.size < 200_000) {
    const dims = await loadImageDimensions(file);
    if (dims && Math.max(dims.width, dims.height) <= MAX_DIMENSION) {
      return file;
    }
  }

  const bitmap = await createImageBitmap(file);
  const { width, height } = fitWithin(bitmap.width, bitmap.height, MAX_DIMENSION);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    bitmap.close();
    return file;
  }

  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/webp', WEBP_QUALITY);
  });

  if (!blob) {
    return file;
  }

  const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
  const safeName = `${baseName.replace(/[^a-zA-Z0-9._-]/g, '_')}.webp`;

  return new File([blob], safeName, {
    type: 'image/webp',
    lastModified: Date.now(),
  });
}

function fitWithin(width: number, height: number, max: number) {
  const longest = Math.max(width, height);
  if (longest <= max) {
    return { width, height };
  }
  const scale = max / longest;
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  };
}

async function loadImageDimensions(
  file: File
): Promise<{ width: number; height: number } | null> {
  try {
    const bitmap = await createImageBitmap(file);
    const dims = { width: bitmap.width, height: bitmap.height };
    bitmap.close();
    return dims;
  } catch {
    return null;
  }
}
