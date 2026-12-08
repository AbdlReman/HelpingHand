/**
 * Cloudinary URL helpers for static site images.
 * Upload assets under folder `helping-hand/` in your Cloudinary media library,
 * then set CLOUDINARY_CLOUD_NAME in .env.local.
 */

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  || process.env.CLOUDINARY_CLOUD_NAME
  || "demo";

/** Build a Cloudinary delivery URL for a public ID. */
export function cloudinaryUrl(
  publicId: string,
  options: { width?: number; height?: number; crop?: string; quality?: string } = {},
) {
  const { width, height, crop = "fill", quality = "auto" } = options;
  const transforms = [
    "f_auto",
    `q_${quality}`,
    width ? `w_${width}` : null,
    height ? `h_${height}` : null,
    width || height ? `c_${crop}` : null,
  ]
    .filter(Boolean)
    .join(",");

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${publicId}`;
}

/** Curated project / hero imagery (Cloudinary public IDs or full URLs). */
export const IMAGES = {
  logo: cloudinaryUrl("helping-hand/logo", { width: 200, height: 200, crop: "fit" }),
  hero: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80",
  about: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80",
  wash: "https://images.unsplash.com/photo-1541544181051-e46607bc7f2b?auto=format&fit=crop&w=900&q=80",
  education: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80",
  medical: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
  food: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
  care: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=900&q=80",
  livelihood: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80",
} as const;

export type ImageKey = keyof typeof IMAGES;

export function projectImage(key: string) {
  if (key in IMAGES) return IMAGES[key as ImageKey];
  return IMAGES.hero;
}
