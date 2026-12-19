import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { GalleryImage } from "@/lib/models/GalleryImage";

export type GalleryItem = {
  src: string;
  alt: string;
};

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

    return docs.map((doc, index) => ({
      src: doc.url,
      alt:
        doc.alt?.trim() ||
        `The Helping Hand Community field work photo ${index + 1}`,
    }));
  } catch (err) {
    console.error("Gallery load error:", err);
    return [];
  }
}
