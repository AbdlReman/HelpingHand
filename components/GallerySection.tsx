"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { GalleryItem } from "@/lib/gallery";

export function GallerySection({
  images,
  showIntro = true,
  viewAllHref,
}: {
  images: GalleryItem[];
  showIntro?: boolean;
  viewAllHref?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;
  const activeImage = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || images.length === 0) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % images.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) =>
          i === null ? 0 : (i - 1 + images.length) % images.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, images.length]);

  if (images.length === 0) return null;

  return (
    <>
      <section className="bg-cream/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {showIntro && (
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
                Gallery
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
                Moments from the field
              </h2>
              <p className="mt-3 text-muted">
                A glimpse of our community work, volunteers, and families we serve.
                Click any photo to view full screen.
              </p>
            </div>
          )}

          <div className={`${showIntro ? "mt-12" : ""} grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4`}>
            {images.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-white shadow-sm outline-none transition hover:shadow-md focus-visible:ring-2 focus-visible:ring-forest"
                aria-label={`Open gallery photo ${index + 1}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-forest-deep/0 transition group-hover:bg-forest-deep/20" />
                <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-wide text-forest uppercase opacity-0 transition group-hover:opacity-100">
                  View
                </span>
              </button>
            ))}
          </div>

          {viewAllHref && (
            <div className="mt-10 text-center">
              <Link href={viewAllHref} className="btn-outline-dark">
                View Gallery
              </Link>
            </div>
          )}
        </div>
      </section>

      {isOpen && activeImage && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl text-white transition hover:bg-white/25"
            aria-label="Close"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + images.length) % images.length,
              );
            }}
            className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white transition hover:bg-white/25 sm:left-6"
            aria-label="Previous image"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % images.length);
            }}
            className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white transition hover:bg-white/25 sm:right-6"
            aria-label="Next image"
          >
            ›
          </button>

          <div
            className="relative h-[80vh] w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-xs text-white/90">
            {activeIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
