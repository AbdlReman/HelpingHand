/** Brand/local images from `/public/images` + Unsplash for cause imagery. */

export const GALLERY_IMAGES = [
  "/images/gallery/gallery-1.jpeg",
  "/images/gallery/gallery-2.jpeg",
  "/images/gallery/gallery-3.jpeg",
  "/images/gallery/gallery-4.jpeg",
  "/images/gallery/gallery-5.jpeg",
  "/images/gallery/gallery-6.jpeg",
] as const;

export const IMAGES = {
  logo: "/images/logo.png",
  favicon: "/images/favicon.ico",
  hero: "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?auto=format&fit=crop&w=1800&q=80",
  about:
    "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=80",
  founder: "/images/founder.jpeg",
  founderProfile: "/images/founder-profile.jpg",
  founderEvent: "/images/founder-event.webp",
  founderFull: "/images/founder-full.jpeg",

  // Cause images from Unsplash
  wash: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1200&q=80",
  education:
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
  medical:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  food: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
  care: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
  livelihood:
    "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80",
} as const;

export type ImageKey = keyof typeof IMAGES;

export function projectImage(key: string): string {
  if (Object.prototype.hasOwnProperty.call(IMAGES, key)) {
    return IMAGES[key as ImageKey];
  }
  return IMAGES.hero;
}
