"use server";

import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import { Volunteer } from "@/lib/models/Volunteer";
import { VOLUNTEER_ACTIVITIES, VOLUNTEER_STATUSES } from "@/lib/constants";
import { sendAdminNotification } from "@/lib/email";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
  phone: z.string().min(7, "Phone number is required").max(40),
  email: z.string().email("Valid email is required"),
  city: z.string().min(2, "City / area is required").max(120),
  status: z.enum(VOLUNTEER_STATUSES),
  availability: z.string().min(2, "Availability is required").max(300),
  activities: z.array(z.string()).min(1, "Select at least one activity"),
  reason: z.string().min(10, "Please share why you want to volunteer").max(2000),
  skills: z.string().max(1000).optional(),
  willingToOrganize: z.boolean(),
});

export type VolunteerActionState = {
  ok: boolean;
  error?: string;
  volunteerName?: string;
};

export async function submitVolunteer(
  _prev: VolunteerActionState,
  formData: FormData,
): Promise<VolunteerActionState> {
  const activities = formData
    .getAll("activities")
    .map(String)
    .filter((a) =>
      (VOLUNTEER_ACTIVITIES as readonly string[]).includes(a),
    );

  const parsed = schema.safeParse({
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
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid form data",
    };
  }

  try {
    await connectDB();
    await Volunteer.create(parsed.data);

    try {
      await sendAdminNotification({
        subject: `New volunteer: ${parsed.data.fullName}`,
        heading: "New volunteer registration received",
        replyTo: parsed.data.email,
        rows: [
          { label: "Name", value: parsed.data.fullName },
          { label: "Phone", value: parsed.data.phone },
          { label: "Email", value: parsed.data.email },
          { label: "City", value: parsed.data.city },
          { label: "Status", value: parsed.data.status },
          { label: "Availability", value: parsed.data.availability },
          { label: "Activities", value: parsed.data.activities.join(", ") },
          { label: "Reason", value: parsed.data.reason },
          { label: "Skills", value: parsed.data.skills || "" },
          {
            label: "Willing to organize",
            value: parsed.data.willingToOrganize ? "Yes" : "No",
          },
        ],
      });
    } catch (emailErr) {
      console.error("Volunteer email error:", emailErr);
    }

    return {
      ok: true,
      volunteerName: parsed.data.fullName,
    };
  } catch (err) {
    console.error("Volunteer submit error:", err);
    return {
      ok: false,
      error: "Could not save your registration. Please try again.",
    };
  }
}
