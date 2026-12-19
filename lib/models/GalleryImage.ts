import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const GalleryImageSchema = new Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    alt: { type: String, default: "" },
  },
  { timestamps: true },
);

export type GalleryImageDoc = InferSchemaType<typeof GalleryImageSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const GalleryImage: Model<GalleryImageDoc> =
  mongoose.models.GalleryImage ||
  mongoose.model<GalleryImageDoc>("GalleryImage", GalleryImageSchema);
