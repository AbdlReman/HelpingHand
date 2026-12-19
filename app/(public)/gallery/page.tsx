import type { Metadata } from "next";
import { GallerySection } from "@/components/GallerySection";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/constants";
import { getGalleryImages } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Field Gallery",
  description: `See photos from ${SITE.name} field work across Pakistan, including community visits, volunteer activities, and support for families.`,
  path: "/gallery",
});

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from the field"
        subtitle="Photos from our community work, volunteers, and the families we serve across Pakistan."
      />

      {images.length > 0 ? (
        <GallerySection images={images} showIntro={false} />
      ) : (
        <section className="bg-cream/70 py-16 sm:py-20">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
            <p className="text-muted">
              Field photos will appear here once they are added.
            </p>
          </div>
        </section>
      )}
    </>
  );
}
