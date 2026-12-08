import {
  updateDonationStatus,
  updateVolunteerStatus,
  adminLogout,
} from "@/lib/actions/admin";
import type { DonationDoc } from "@/lib/models/Donation";
import type { VolunteerDoc } from "@/lib/models/Volunteer";

type Props = {
  volunteerCount: number;
  donationCount: number;
  donationTotal: number;
  volunteers: VolunteerDoc[];
  donations: DonationDoc[];
};

function formatDate(value: Date | string | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function AdminDashboard({
  volunteerCount,
  donationCount,
  donationTotal,
  volunteers,
  donations,
}: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-forest-deep">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Donations and volunteer registrations from the website.
          </p>
        </div>
        <form action={adminLogout}>
          <button type="submit" className="rounded-lg border border-line px-4 py-2 text-sm font-medium text-muted hover:bg-white">
            Sign out
          </button>
        </form>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Total Volunteers" value={String(volunteerCount)} />
        <Stat label="Total Donations" value={String(donationCount)} />
        <Stat
          label="Donation Intent (PKR)"
          value={donationTotal.toLocaleString()}
        />
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl text-forest-deep">Recent Volunteers</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-forest-soft/50 text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Activities</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {volunteers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted">
                    No volunteer submissions yet.
                  </td>
                </tr>
              )}
              {volunteers.map((v) => (
                <tr key={String(v._id)} className="border-b border-line/70 align-top">
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink">{v.fullName}</p>
                    <p className="text-xs text-muted">{v.status} · {v.availability}</p>
                    <details className="mt-1">
                      <summary className="cursor-pointer text-xs text-forest">Details</summary>
                      <p className="mt-1 max-w-xs text-xs text-muted">
                        <strong>Why:</strong> {v.reason}
                      </p>
                      {v.skills && (
                        <p className="mt-1 text-xs text-muted">
                          <strong>Skills:</strong> {v.skills}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-muted">
                        Organize: {v.willingToOrganize ? "Yes" : "No"}
                      </p>
                    </details>
                  </td>
                  <td className="px-4 py-3">
                    <p>{v.phone}</p>
                    <p className="text-xs text-muted">{v.email}</p>
                  </td>
                  <td className="px-4 py-3">{v.city}</td>
                  <td className="px-4 py-3">
                    <p className="max-w-[180px] text-xs text-muted">
                      {(v.activities || []).join(", ") || "—"}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <form action={updateVolunteerStatus} className="flex flex-col gap-1">
                      <input type="hidden" name="id" value={String(v._id)} />
                      <select
                        name="contactStatus"
                        defaultValue={v.contactStatus || "new"}
                        className="rounded border border-line px-2 py-1 text-xs"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="active">Active</option>
                        <option value="closed">Closed</option>
                      </select>
                      <button type="submit" className="text-xs text-forest underline">
                        Update
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted whitespace-nowrap">
                    {formatDate(v.createdAt as Date)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 mb-8">
        <h2 className="font-display text-2xl text-forest-deep">Recent Donations</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-forest-soft/50 text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Donor</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {donations.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted">
                    No donation submissions yet.
                  </td>
                </tr>
              )}
              {donations.map((d) => (
                <tr key={String(d._id)} className="border-b border-line/70 align-top">
                  <td className="px-4 py-3 font-medium text-ink">{d.project}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    PKR {Number(d.amount).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <p>{d.donorName || "Anonymous"}</p>
                    <p className="text-xs text-muted">{d.donorPhone}</p>
                    <p className="text-xs text-muted">{d.donorEmail}</p>
                  </td>
                  <td className="px-4 py-3 max-w-[200px] text-xs text-muted">
                    {d.message || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <form action={updateDonationStatus} className="flex flex-col gap-1">
                      <input type="hidden" name="id" value={String(d._id)} />
                      <select
                        name="status"
                        defaultValue={d.status || "new"}
                        className="rounded border border-line px-2 py-1 text-xs"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="closed">Closed</option>
                      </select>
                      <button type="submit" className="text-xs text-forest underline">
                        Update
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted whitespace-nowrap">
                    {formatDate(d.createdAt as Date)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-paper px-5 py-6">
      <p className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</p>
      <p className="font-display mt-2 text-3xl text-forest-deep">{value}</p>
    </div>
  );
}
