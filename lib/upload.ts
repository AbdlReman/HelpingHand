import "server-only";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

/**
 * Upload a local file path or remote URL to Cloudinary.
 * Example: await uploadImage("./public/logo.png", "helping-hand/logo");
 */
export async function uploadImage(source: string, publicId?: string) {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    throw new Error("Cloudinary credentials are not configured");
  }

  const result = await cloudinary.uploader.upload(source, {
    folder: "helping-hand",
    public_id: publicId,
    overwrite: true,
    resource_type: "image",
  });

  return {
    publicId: result.public_id,
    url: result.secure_url,
    width: result.width,
    height: result.height,
  };
}
