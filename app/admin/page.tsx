import { Suspense } from "react";
import { connection } from "next/server";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/lib/models/Donation";
import { Volunteer } from "@/lib/models/Volunteer";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

async function AdminContent() {
  await connection();

  const authed = await isAdminAuthenticated();
  if (!authed) {
    return (
      <div className="section-pattern flex min-h-[70vh] items-center px-4 py-16">
        <AdminLoginForm />
      </div>
    );
  }

  try {
    await connectDB();
    const [volunteerCount, donationCount, amountAgg, volunteers, donations] =
      await Promise.all([
        Volunteer.countDocuments(),
        Donation.countDocuments(),
        Donation.aggregate<{ total: number }>([
          { $group: { _id: null, total: { $sum: "$amount" } } },
        ]),
        Volunteer.find().sort({ createdAt: -1 }).limit(50).lean(),
        Donation.find().sort({ createdAt: -1 }).limit(50).lean(),
      ]);

    const donationTotal = amountAgg[0]?.total || 0;

    return (
      <AdminDashboard
        volunteerCount={volunteerCount}
        donationCount={donationCount}
        donationTotal={donationTotal}
        volunteers={JSON.parse(JSON.stringify(volunteers))}
        donations={JSON.parse(JSON.stringify(donations))}
      />
    );
  } catch (err) {
    console.error("Admin load error:", err);
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-forest-deep">
          Database unavailable
        </h1>
        <p className="mt-3 text-sm text-muted">
          Could not connect to MongoDB. Check <code>MONGODB_URI</code> in your
          environment and try again.
        </p>
      </div>
    );
  }
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted">
          Loading admin…
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
