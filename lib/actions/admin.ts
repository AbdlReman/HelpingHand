"use server";

import mongoose from "mongoose";
import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  clearAdminSession,
  isAdminAuthenticated,
  setAdminSession,
  verifyAdminPassword,
} from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/lib/models/Donation";
import { Volunteer } from "@/lib/models/Volunteer";
import { ContactMessage } from "@/lib/models/ContactMessage";
import {
  PROJECTS,
  VOLUNTEER_ACTIVITIES,
  VOLUNTEER_STATUSES,
} from "@/lib/constants";

export type AdminLoginState = {
  error?: string;
};

export type AdminMutationState = {
  ok?: boolean;
  error?: string;
};

const DONATION_STATUSES = ["new", "contacted", "confirmed", "closed"] as const;
const VOLUNTEER_CONTACT = ["new", "contacted", "active", "closed"] as const;
const MESSAGE_STATUSES = ["new", "contacted", "closed"] as const;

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

const donationEditSchema = z.object({
  id: z.string().min(1),
  projectId: z.string().min(1, "Please select a project"),
  amount: z.coerce.number().min(100, "Minimum donation is PKR 100"),
  donorName: z.string().max(120).optional(),
  donorPhone: z.string().max(40).optional(),
  donorEmail: z.string().email("Invalid email").optional().or(z.literal("")),
  message: z.string().max(1000).optional(),
  status: z.enum(DONATION_STATUSES),
  notes: z.string().max(2000).optional(),
});

const volunteerEditSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(2, "Full name is required").max(120),
  phone: z.string().min(7, "Phone number is required").max(40),
  email: z.string().email("Valid email is required"),
  city: z.string().min(2, "City / area is required").max(120),
  status: z.enum(VOLUNTEER_STATUSES),
  availability: z.string().min(2, "Availability is required").max(300),
  activities: z.array(z.string()).min(1, "Select at least one activity"),
  reason: z.string().min(10, "Please share why they want to volunteer").max(2000),
  skills: z.string().max(1000).optional(),
  willingToOrganize: z.boolean(),
  contactStatus: z.enum(VOLUNTEER_CONTACT),
  notes: z.string().max(2000).optional(),
});

export async function adminLogin(
  _prev: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const password = String(formData.get("password") || "");
  if (!verifyAdminPassword(password)) {
    return { error: "Incorrect password" };
  }
  await setAdminSession();
  redirect("/admin");
}

export async function adminLogout() {
  await clearAdminSession();
  redirect("/admin");
}

export async function updateDonationStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "new");
  if (!isRecordId(id)) return;
  if (!(DONATION_STATUSES as readonly string[]).includes(status)) return;

  await connectDB();
  await Donation.findByIdAndUpdate(id, { status });
  revalidatePath("/admin");
}

export async function updateVolunteerStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const contactStatus = String(formData.get("contactStatus") || "new");
  if (!isRecordId(id)) return;
  if (!(VOLUNTEER_CONTACT as readonly string[]).includes(contactStatus)) return;

  await connectDB();
  await Volunteer.findByIdAndUpdate(id, { contactStatus });
  revalidatePath("/admin");
}

export async function updateDonation(
  _prev: AdminMutationState,
  formData: FormData,
): Promise<AdminMutationState> {
  await requireAdmin();

  const parsed = donationEditSchema.safeParse({
    id: formData.get("id"),
    projectId: formData.get("projectId"),
    amount: formData.get("amount"),
    donorName: formData.get("donorName") || "",
    donorPhone: formData.get("donorPhone") || "",
    donorEmail: formData.get("donorEmail") || "",
    message: formData.get("message") || "",
    status: formData.get("status") || "new",
    notes: formData.get("notes") || "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid donation details",
    };
  }

  if (!isRecordId(parsed.data.id)) {
    return { ok: false, error: "Donation not found" };
  }

  const project = PROJECTS.find((p) => p.id === parsed.data.projectId);
  if (!project) {
    return { ok: false, error: "Invalid project selected" };
  }

  try {
    await connectDB();
    const updated = await Donation.findByIdAndUpdate(parsed.data.id, {
      project: project.title,
      projectId: project.id,
      amount: parsed.data.amount,
      donorName: parsed.data.donorName || "",
      donorPhone: parsed.data.donorPhone || "",
      donorEmail: parsed.data.donorEmail || "",
      message: parsed.data.message || "",
      status: parsed.data.status,
      notes: parsed.data.notes || "",
    });

    if (!updated) {
      return { ok: false, error: "Donation not found" };
    }

    revalidatePath("/admin");
    return { ok: true };
  } catch (err) {
    console.error("Donation update error:", err);
    return { ok: false, error: "Could not update this donation." };
  }
}

export async function updateVolunteer(
  _prev: AdminMutationState,
  formData: FormData,
): Promise<AdminMutationState> {
  await requireAdmin();

  const activities = formData
    .getAll("activities")
    .map(String)
    .filter((a) => (VOLUNTEER_ACTIVITIES as readonly string[]).includes(a));

  const parsed = volunteerEditSchema.safeParse({
    id: formData.get("id"),
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    city: formData.get("city"),
    status: formData.get("status"),
    availability: formData.get("availability"),
    activities,
    reason: formData.get("reason"),
    skills: formData.get("skills") || "",
    willingToOrganize: formData.get("willingToOrganize") === "yes",
    contactStatus: formData.get("contactStatus") || "new",
    notes: formData.get("notes") || "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid volunteer details",
    };
  }

  if (!isRecordId(parsed.data.id)) {
    return { ok: false, error: "Volunteer not found" };
  }

  try {
    await connectDB();
    const updated = await Volunteer.findByIdAndUpdate(parsed.data.id, {
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      city: parsed.data.city,
      status: parsed.data.status,
      availability: parsed.data.availability,
      activities: parsed.data.activities,
      reason: parsed.data.reason,
      skills: parsed.data.skills || "",
      willingToOrganize: parsed.data.willingToOrganize,
      contactStatus: parsed.data.contactStatus,
      notes: parsed.data.notes || "",
    });

    if (!updated) {
      return { ok: false, error: "Volunteer not found" };
    }

    revalidatePath("/admin");
    return { ok: true };
  } catch (err) {
    console.error("Volunteer update error:", err);
    return { ok: false, error: "Could not update this volunteer." };
  }
}

export async function deleteDonation(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!isRecordId(id)) return;

  await connectDB();
  await Donation.findByIdAndDelete(id);
  revalidatePath("/admin");
}

export async function deleteVolunteer(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!isRecordId(id)) return;

  await connectDB();
  await Volunteer.findByIdAndDelete(id);
  revalidatePath("/admin");
}

export async function updateMessageStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "new");
  if (!isRecordId(id)) return;
  if (!(MESSAGE_STATUSES as readonly string[]).includes(status)) return;

  await connectDB();
  await ContactMessage.findByIdAndUpdate(id, { status });
  revalidatePath("/admin");
}

export async function deleteMessage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!isRecordId(id)) return;

  await connectDB();
  await ContactMessage.findByIdAndDelete(id);
  revalidatePath("/admin");
}
