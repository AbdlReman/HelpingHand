"use server";

import mongoose from "mongoose";
import { revalidatePath, updateTag } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { GalleryImage } from "@/lib/models/GalleryImage";
import { deleteUploadedImage, uploadGalleryFile } from "@/lib/upload";

export type GalleryMutationState = {
  ok?: boolean;
  error?: string;
};

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

function isRecordId(id: string) {
  return (
    mongoose.Types.ObjectId.isValid(id) &&
    String(new mongoose.Types.ObjectId(id)) === id
  );
}

async function requireAdmin() {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
}

function refreshGallery() {
  updateTag("gallery");
  revalidatePath("/");
  revalidatePath("/gallery");
  revalidatePath("/admin");
}

export async function addGalleryImage(
  _prev: GalleryMutationState,
  formData: FormData,
): Promise<GalleryMutationState> {
  await requireAdmin();

  const file = formData.get("image");
  const alt = String(formData.get("alt") || "").trim().slice(0, 180);

  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: "Please choose a field image." };
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return { ok: false, error: "Use a JPG, PNG, or WEBP image." };
  }
  if (file.size > MAX_BYTES) {
    return { ok: false, error: "Image must be 5MB or smaller." };
  }

  try {
    const uploaded = await uploadGalleryFile(file);
    await connectDB();
    await GalleryImage.create({
      url: uploaded.url,
      publicId: uploaded.publicId,
      alt,
    });
    refreshGallery();
    return { ok: true };
  } catch (err) {
    console.error("Gallery upload error:", err);
    return { ok: false, error: "Could not upload this image." };
  }
}

export async function deleteGalleryImage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!isRecordId(id)) return;

  await connectDB();
  const image = await GalleryImage.findById(id);
  if (!image) return;

  try {
    if (image.publicId) {
      await deleteUploadedImage(image.publicId);
    }
  } catch (err) {
    console.error("Gallery cloud delete error:", err);
  }

  await GalleryImage.findByIdAndDelete(id);
  refreshGallery();
}
