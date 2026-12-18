"use server";

import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/lib/models/Donation";
import { PROJECTS } from "@/lib/constants";
import { sendAdminNotification } from "@/lib/email";

const schema = z.object({
  projectId: z.string().min(1, "Please select a project"),
  amount: z.coerce.number().min(100, "Minimum donation is PKR 100"),
  donorName: z.string().max(120).optional(),
  donorPhone: z.string().max(40).optional(),
  donorEmail: z.string().email("Invalid email").optional().or(z.literal("")),
  message: z.string().max(1000).optional(),
});

export type DonationActionState = {
  ok: boolean;
  error?: string;
  donation?: {
    id: string;
    project: string;
    amount: number;
  };
};

export async function submitDonation(
  _prev: DonationActionState,
  formData: FormData,
): Promise<DonationActionState> {
  const parsed = schema.safeParse({
    projectId: formData.get("projectId"),
    amount: formData.get("amount"),
    donorName: formData.get("donorName") || "",
    donorPhone: formData.get("donorPhone") || "",
    donorEmail: formData.get("donorEmail") || "",
    message: formData.get("message") || "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid form data",
    };
  }

  const project = PROJECTS.find((p) => p.id === parsed.data.projectId);
  if (!project) {
    return { ok: false, error: "Invalid project selected" };
  }

  try {
    await connectDB();
    const doc = await Donation.create({
      project: project.title,
      projectId: project.id,
      amount: parsed.data.amount,
      donorName: parsed.data.donorName || "",
      donorPhone: parsed.data.donorPhone || "",
      donorEmail: parsed.data.donorEmail || "",
      message: parsed.data.message || "",
    });

    try {
      await sendAdminNotification({
        subject: `New donation: PKR ${parsed.data.amount.toLocaleString()} for ${project.title}`,
        heading: "New donation received",
        replyTo: parsed.data.donorEmail || undefined,
        rows: [
          { label: "Project", value: project.title },
          { label: "Amount", value: `PKR ${parsed.data.amount.toLocaleString()}` },
          { label: "Name", value: parsed.data.donorName || "Anonymous" },
          { label: "Phone", value: parsed.data.donorPhone || "" },
          { label: "Email", value: parsed.data.donorEmail || "" },
          { label: "Message", value: parsed.data.message || "" },
        ],
      });
    } catch (emailErr) {
      console.error("Donation email error:", emailErr);
    }

    return {
      ok: true,
      donation: {
        id: String(doc._id),
        project: project.title,
        amount: parsed.data.amount,
      },
    };
  } catch (err) {
    console.error("Donation submit error:", err);
    return {
      ok: false,
      error: "Could not save your donation. Please try again.",
    };
  }
}
