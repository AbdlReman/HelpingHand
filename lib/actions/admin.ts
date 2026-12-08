"use server";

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

export type AdminLoginState = {
  error?: string;
};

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
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "new");
  if (!id) return;

  await connectDB();
  await Donation.findByIdAndUpdate(id, { status });
  revalidatePath("/admin");
}

export async function updateVolunteerStatus(formData: FormData) {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
  const id = String(formData.get("id") || "");
  const contactStatus = String(formData.get("contactStatus") || "new");
  if (!id) return;

  await connectDB();
  await Volunteer.findByIdAndUpdate(id, { contactStatus });
  revalidatePath("/admin");
}
