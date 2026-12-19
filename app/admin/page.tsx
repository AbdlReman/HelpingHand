import { Suspense } from "react";
import { connection } from "next/server";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/lib/models/Donation";
import { Volunteer } from "@/lib/models/Volunteer";
import { ContactMessage } from "@/lib/models/ContactMessage";
import { GalleryImage } from "@/lib/models/GalleryImage";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

async function AdminContent() {
  await connection();

  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLoginForm />;
  }

  try {
    await connectDB();
    const [
      volunteerCount,
      donationCount,
      messageCount,
      amountAgg,
      volunteers,
      donations,
      messages,
      galleryImages,
    ] = await Promise.all([
      Volunteer.countDocuments(),
      Donation.countDocuments(),
      ContactMessage.countDocuments(),
      Donation.aggregate<{ total: number }>([
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),
      Volunteer.find().sort({ createdAt: -1 }).lean(),
      Donation.find().sort({ createdAt: -1 }).lean(),
      ContactMessage.find().sort({ createdAt: -1 }).lean(),
      GalleryImage.find().sort({ createdAt: -1 }).lean(),
    ]);

    const donationTotal = amountAgg[0]?.total || 0;

    return (
      <AdminDashboard
        volunteerCount={volunteerCount}
        donationCount={donationCount}
        messageCount={messageCount}
        donationTotal={donationTotal}
        volunteers={JSON.parse(JSON.stringify(volunteers))}
        donations={JSON.parse(JSON.stringify(donations))}
        messages={JSON.parse(JSON.stringify(messages))}
        galleryImages={JSON.parse(JSON.stringify(galleryImages))}
      />
    );
  } catch (err) {
    console.error("Admin load error:", err);
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-lg rounded-2xl border border-white/10 bg-[#121a2b] px-6 py-10 text-center">
          <h1 className="text-2xl font-semibold text-white">Database unavailable</h1>
          <p className="mt-3 text-sm text-slate-400">
            Could not connect to MongoDB. Check <code className="text-emerald-300">MONGODB_URI</code>{" "}
            in your environment and try again.
          </p>
        </div>
      </div>
    );
  }
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">
          Loading admin…
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
