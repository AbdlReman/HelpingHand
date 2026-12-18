"use server";

import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import { ContactMessage } from "@/lib/models/ContactMessage";
import { CONTACT_SUBJECTS } from "@/lib/constants";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
  phone: z.string().min(7, "Phone number is required").max(40),
  email: z.string().email("Valid email is required"),
  subject: z.enum(CONTACT_SUBJECTS),
  message: z.string().min(10, "Please write a short message").max(2000),
});

export type ContactActionState = {
  ok: boolean;
  error?: string;
  senderName?: string;
};

export async function submitContact(
  _prev: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const parsed = schema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid form data",
    };
  }

  try {
    await connectDB();
    await ContactMessage.create(parsed.data);

    return {
      ok: true,
      senderName: parsed.data.fullName,
    };
  } catch (err) {
    console.error("Contact submit error:", err);
    return {
      ok: false,
      error: "Could not send your message. Please try again.",
    };
  }
}
