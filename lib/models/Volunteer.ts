import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const VolunteerSchema = new Schema(
  {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    city: { type: String, required: true },
    status: {
      type: String,
      enum: ["Student", "Working", "Other"],
      required: true,
    },
    availability: { type: String, required: true },
    activities: [{ type: String }],
    reason: { type: String, required: true },
    skills: { type: String, default: "" },
    willingToOrganize: { type: Boolean, default: false },
    contactStatus: {
      type: String,
      enum: ["new", "contacted", "active", "closed"],
      default: "new",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

export type VolunteerDoc = InferSchemaType<typeof VolunteerSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Volunteer: Model<VolunteerDoc> =
  mongoose.models.Volunteer ||
  mongoose.model<VolunteerDoc>("Volunteer", VolunteerSchema);
