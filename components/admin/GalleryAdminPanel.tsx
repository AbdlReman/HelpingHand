"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, useState } from "react";
import {
  addGalleryImage,
  deleteGalleryImage,
  type GalleryMutationState,
} from "@/lib/actions/gallery";

export type AdminGalleryImage = {
  _id: string;
  url: string;
  alt: string;
  createdAt?: string | Date;
};

const fieldClass =
  "mt-1 w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500/40";
const labelClass = "block text-xs font-medium text-slate-400";
const initialState: GalleryMutationState = {};

function formatDate(value: Date | string | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function GalleryAdminPanel({ images }: { images: AdminGalleryImage[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<AdminGalleryImage | null>(null);
  const [state, formAction, pending] = useActionState(
    addGalleryImage,
    initialState,
  );

  useEffect(() => {
    if (!state.ok) return;
    formRef.current?.reset();
    setPreview(null);
  }, [state]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/5 bg-[#121a2b] p-5">
        <h2 className="text-sm font-semibold text-white">Add field image</h2>
        <p className="mt-1 text-xs text-slate-400">
          JPG, PNG, or WEBP up to 5MB. Alt text is optional. The homepage shows
          the latest 6 images.
        </p>

        <form ref={formRef} action={formAction} className="mt-5 grid gap-4 md:grid-cols-[1fr_220px]">
          <div className="space-y-4">
            <label>
              <span className={labelClass}>Field image</span>
              <input
                type="file"
                name="image"
                accept="image/jpeg,image/png,image/webp"
                required
                className={`${fieldClass} file:mr-3 file:rounded-md file:border-0 file:bg-emerald-500/15 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-emerald-200`}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setPreview((current) => {
                    if (current) URL.revokeObjectURL(current);
                    return file ? URL.createObjectURL(file) : null;
                  });
                }}
              />
            </label>
            <label>
              <span className={labelClass}>Alt text (optional)</span>
              <input
                type="text"
                name="alt"
                maxLength={180}
                placeholder="Describe the photo for accessibility"
                className={fieldClass}
              />
            </label>
            {state.error && (
              <p className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
                {state.error}
              </p>
            )}
            {state.ok && (
              <p className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
                Image added. The homepage gallery now shows the latest photos.
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#04140e] hover:bg-emerald-400 disabled:opacity-60"
            >
              {pending ? "Uploading…" : "Add image"}
            </button>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#0b1220]">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="Selected field image preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-4 text-center text-xs text-slate-500">
                Image preview
              </div>
            )}
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-white/5 bg-[#121a2b]">
        <div className="border-b border-white/5 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-100">
            Gallery images ({images.length})
          </h2>
        </div>
        {images.length === 0 ? (
          <p className="px-5 py-8 text-sm text-slate-400">
            No uploaded images yet. The homepage is showing the current field
            photos until you add new ones.
          </p>
        ) : (
          <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
            {images.map((image) => (
              <article
                key={image._id}
                className="overflow-hidden rounded-xl border border-white/5 bg-[#0b1220]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={image.url}
                    alt={image.alt || "Gallery image"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 50vw, 33vw"
                  />
                </div>
                <div className="space-y-2 p-3">
                  <p className="text-xs text-slate-400">
                    {formatDate(image.createdAt)}
                  </p>
                  <p className="text-sm text-slate-200">
                    {image.alt || "No alt text"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDeleting(image)}
                    className="text-xs font-medium text-rose-300 hover:text-rose-200"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#121a2b] p-5">
            <h3 className="text-base font-semibold text-white">Delete image</h3>
            <p className="mt-2 text-sm text-slate-300">
              Remove this gallery image from the website? This cannot be undone.
            </p>
            <form
              action={async (formData) => {
                await deleteGalleryImage(formData);
                setDeleting(null);
              }}
              className="mt-5 flex justify-end gap-2"
            >
              <input type="hidden" name="id" value={deleting._id} />
              <button
                type="button"
                onClick={() => setDeleting(null)}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-400"
              >
                Delete
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
