import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { GalleryImage } from "@/lib/models/GalleryImage";

export type GalleryItem = {
  src: string;
  alt: string;
};

function toGalleryItem(
  doc: { url: string; alt?: string },
  index: number,
): GalleryItem {
  return {
    src: doc.url,
    alt:
      doc.alt?.trim() ||
      `The Helping Hand Community field work photo ${index + 1}`,
  };
}

async function loadGalleryImages(limit?: number): Promise<GalleryItem[]> {
  try {
    await connectDB();
    const query = GalleryImage.find().sort({ createdAt: -1 });
    const docs = await (limit ? query.limit(limit) : query).lean();
    return docs.map(toGalleryItem);
  } catch (err) {
    console.error("Gallery load error:", err);
    return [];
  }
}

export async function getHomepageGallery(): Promise<GalleryItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag("gallery");
  return loadGalleryImages(6);
}

export async function getGalleryImages(): Promise<GalleryItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag("gallery");
  return loadGalleryImages();
}
