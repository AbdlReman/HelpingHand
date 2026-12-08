import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const DonationSchema = new Schema(
  {
    project: { type: String, required: true },
    projectId: { type: String, required: true },
    amount: { type: Number, required: true, min: 1 },
    donorName: { type: String, default: "" },
    donorPhone: { type: String, default: "" },
    donorEmail: { type: String, default: "" },
    message: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "contacted", "confirmed", "closed"],
      default: "new",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

export type DonationDoc = InferSchemaType<typeof DonationSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Donation: Model<DonationDoc> =
  mongoose.models.Donation ||
  mongoose.model<DonationDoc>("Donation", DonationSchema);
