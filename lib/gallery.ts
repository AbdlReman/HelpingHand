import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { GalleryImage } from "@/lib/models/GalleryImage";
import { GALLERY_IMAGES } from "@/lib/images";

export type GalleryItem = {
  src: string;
  alt: string;
};

const FALLBACK_GALLERY: GalleryItem[] = GALLERY_IMAGES.map((src, index) => ({
  src,
  alt: `The Helping Hand Community field work photo ${index + 1}`,
}));

export async function getHomepageGallery(): Promise<GalleryItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag("gallery");

  try {
    await connectDB();
    const docs = await GalleryImage.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .lean();

    const uploaded = docs.map((doc, index) => ({
      src: doc.url,
      alt:
        doc.alt?.trim() ||
        `The Helping Hand Community field work photo ${index + 1}`,
    }));

    if (uploaded.length === 0) return FALLBACK_GALLERY;
    if (uploaded.length >= 6) return uploaded;

    const fillers = FALLBACK_GALLERY.filter(
      (item) => !uploaded.some((image) => image.src === item.src),
    ).slice(0, 6 - uploaded.length);

    return [...uploaded, ...fillers];
  } catch (err) {
    console.error("Gallery load error:", err);
    return FALLBACK_GALLERY;
  }
}
