"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  updateDonationStatus,
  updateVolunteerStatus,
  updateDonation,
  updateVolunteer,
  deleteDonation,
  deleteVolunteer,
  updateMessageStatus,
  deleteMessage,
  adminLogout,
  type AdminMutationState,
} from "@/lib/actions/admin";
import {
  CONTACT_SUBJECTS,
  PROJECTS,
  SITE,
  VOLUNTEER_ACTIVITIES,
  VOLUNTEER_STATUSES,
} from "@/lib/constants";
import {
  GalleryAdminPanel,
  type AdminGalleryImage,
} from "@/components/admin/GalleryAdminPanel";
import type { ContactMessageDoc } from "@/lib/models/ContactMessage";
import type { DonationDoc } from "@/lib/models/Donation";
import type { VolunteerDoc } from "@/lib/models/Volunteer";

const fieldClass =
  "mt-1 w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500/40";
const labelClass = "block text-xs font-medium text-slate-400";
const initialMutation: AdminMutationState = {};

type Tab = "overview" | "volunteers" | "donations" | "messages" | "gallery";

type Props = {
  volunteerCount: number;
  donationCount: number;
  messageCount: number;
  donationTotal: number;
  volunteers: VolunteerDoc[];
  donations: DonationDoc[];
  messages: ContactMessageDoc[];
  galleryImages: AdminGalleryImage[];
};

function formatDate(value: Date | string | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function statusTone(status: string) {
  switch (status) {
    case "active":
    case "confirmed":
      return "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30";
    case "contacted":
      return "bg-sky-500/15 text-sky-300 ring-sky-500/30";
    case "closed":
      return "bg-slate-500/15 text-slate-300 ring-slate-500/30";
    default:
      return "bg-amber-500/15 text-amber-300 ring-amber-500/30";
  }
}

export function AdminDashboard({
  volunteerCount,
  donationCount,
  messageCount,
  donationTotal,
  volunteers,
  donations,
  messages,
  galleryImages,
}: Props) {
  const [tab, setTab] = useState<Tab>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [editingVolunteer, setEditingVolunteer] = useState<VolunteerDoc | null>(
    null,
  );
  const [editingDonation, setEditingDonation] = useState<DonationDoc | null>(
    null,
  );
  const [deleting, setDeleting] = useState<{
    kind: "volunteer" | "donation" | "message";
    id: string;
    label: string;
  } | null>(null);

  const [volunteerQuery, setVolunteerQuery] = useState("");
  const [volunteerStatus, setVolunteerStatus] = useState("all");
  const [volunteerType, setVolunteerType] = useState("all");
  const [volunteerActivity, setVolunteerActivity] = useState("all");
  const [volunteerSort, setVolunteerSort] = useState<"newest" | "oldest" | "name">(
    "newest",
  );

  const [donationQuery, setDonationQuery] = useState("");
  const [donationStatus, setDonationStatus] = useState("all");
  const [donationProject, setDonationProject] = useState("all");
  const [donationSort, setDonationSort] = useState<
    "newest" | "oldest" | "amount-asc" | "amount-desc"
  >("newest");

  const filteredVolunteers = useMemo(() => {
    const q = volunteerQuery.trim().toLowerCase();
    const list = volunteers.filter((v) => {
      if (volunteerStatus !== "all" && (v.contactStatus || "new") !== volunteerStatus) {
        return false;
      }
      if (volunteerType !== "all" && v.status !== volunteerType) return false;
      if (
        volunteerActivity !== "all" &&
        !(v.activities || []).includes(volunteerActivity)
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        v.fullName,
        v.phone,
        v.email,
        v.city,
        v.availability,
        v.reason,
        v.skills,
        ...(v.activities || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    return list.sort((a, b) => {
      if (volunteerSort === "name") {
        return a.fullName.localeCompare(b.fullName);
      }
      const aTime = new Date(a.createdAt as Date).getTime();
      const bTime = new Date(b.createdAt as Date).getTime();
      return volunteerSort === "oldest" ? aTime - bTime : bTime - aTime;
    });
  }, [
    volunteers,
    volunteerQuery,
    volunteerStatus,
    volunteerType,
    volunteerActivity,
    volunteerSort,
  ]);

  const [messageQuery, setMessageQuery] = useState("");
  const [messageStatus, setMessageStatus] = useState("all");
  const [messageSubject, setMessageSubject] = useState("all");
  const [messageSort, setMessageSort] = useState<"newest" | "oldest">("newest");

  const filteredMessages = useMemo(() => {
    const q = messageQuery.trim().toLowerCase();
    const list = messages.filter((m) => {
      if (messageStatus !== "all" && (m.status || "new") !== messageStatus) {
        return false;
      }
      if (messageSubject !== "all" && m.subject !== messageSubject) {
        return false;
      }
      if (!q) return true;
      const haystack = [m.fullName, m.phone, m.email, m.subject, m.message]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    return list.sort((a, b) => {
      const aTime = new Date(a.createdAt as Date).getTime();
      const bTime = new Date(b.createdAt as Date).getTime();
      return messageSort === "oldest" ? aTime - bTime : bTime - aTime;
    });
  }, [messages, messageQuery, messageStatus, messageSubject, messageSort]);

  const filteredDonations = useMemo(() => {
    const q = donationQuery.trim().toLowerCase();
    const list = donations.filter((d) => {
      if (donationStatus !== "all" && (d.status || "new") !== donationStatus) {
        return false;
      }
      if (donationProject !== "all" && d.projectId !== donationProject) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        d.project,
        d.donorName,
        d.donorPhone,
        d.donorEmail,
        d.message,
        String(d.amount),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    return list.sort((a, b) => {
      if (donationSort === "amount-asc") {
        return Number(a.amount) - Number(b.amount);
      }
      if (donationSort === "amount-desc") {
        return Number(b.amount) - Number(a.amount);
      }
      const aTime = new Date(a.createdAt as Date).getTime();
      const bTime = new Date(b.createdAt as Date).getTime();
      return donationSort === "oldest" ? aTime - bTime : bTime - aTime;
    });
  }, [
    donations,
    donationQuery,
    donationStatus,
    donationProject,
    donationSort,
  ]);

  const nav: { id: Tab; label: string; hint: string; icon: React.ReactNode }[] = [
    {
      id: "overview",
      label: "Overview",
      hint: "Stats & snapshot",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 19V5M4 19h16M8 17V9m4 8V7m4 10v-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: "volunteers",
      label: "Volunteers",
      hint: `${volunteerCount} total`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" strokeLinecap="round" />
          <circle cx="9.5" cy="7" r="3.5" />
          <path d="M20 21v-2a3.5 3.5 0 0 0-2.5-3.35M16.5 3.7a3.5 3.5 0 0 1 0 6.6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: "donations",
      label: "Donations",
      hint: `${donationCount} intents`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3v18M7.5 8.5c0-1.7 2-3 4.5-3s4.5 1.3 4.5 3-2 3-4.5 3-4.5 1.3-4.5 3 2 3 4.5 3 4.5-1.3 4.5-3" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: "messages",
      label: "Messages",
      hint: `${messageCount} received`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 6h16v10H8l-4 4V6z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: "gallery",
      label: "Gallery",
      hint: `${galleryImages.length} images`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="9" cy="10" r="1.6" />
          <path d="M21 16l-5.2-5.2a1.5 1.5 0 0 0-2.1 0L7 17.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const titles: Record<Tab, { title: string; subtitle: string }> = {
    overview: {
      title: "Overview",
      subtitle: "Live snapshot of donations, volunteers, and contact messages.",
    },
    volunteers: {
      title: "Volunteers",
      subtitle: "Review, edit, or delete volunteer registrations.",
    },
    donations: {
      title: "Donations",
      subtitle: "Review, edit, or delete donation records.",
    },
    messages: {
      title: "Messages",
      subtitle: "Contact page messages received from the website.",
    },
    gallery: {
      title: "Gallery",
      subtitle: "Add field images for the homepage gallery. Alt text is optional.",
    },
  };

  return (
    <div className="flex min-h-screen bg-[#0b1220] text-slate-100">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/5 bg-[#0e1729] lg:flex">
        <div className="border-b border-white/5 px-5 py-5">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-emerald-400/90 uppercase">
            Admin
          </p>
          <p className="mt-1 truncate text-sm font-semibold text-white">{SITE.shortName}</p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {nav.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                  active
                    ? "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/25"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <span className={active ? "text-emerald-300" : "text-slate-500"}>
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="block truncate text-[11px] opacity-70">{item.hint}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/5 p-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            View website
          </Link>
          <form action={adminLogout}>
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose-300/90 transition hover:bg-rose-500/10"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[min(18rem,88vw)] flex-col border-r border-white/10 bg-[#0e1729] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-emerald-400/90 uppercase">
                  Admin
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">{SITE.shortName}</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
                aria-label="Close"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav className="flex-1 space-y-1 px-3 py-4">
              {nav.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      active
                        ? "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/25"
                        : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                    }`}
                  >
                    {item.icon}
                    <span>
                      <span className="block text-sm font-medium">{item.label}</span>
                      <span className="block text-[11px] opacity-70">{item.hint}</span>
                    </span>
                  </button>
                );
              })}
            </nav>
            <div className="space-y-2 border-t border-white/5 p-4">
              <Link
                href="/"
                className="block rounded-xl px-3 py-2 text-sm text-slate-400 hover:bg-white/5"
              >
                View website
              </Link>
              <form action={adminLogout}>
                <button
                  type="submit"
                  className="w-full rounded-xl px-3 py-2 text-left text-sm text-rose-300 hover:bg-rose-500/10"
                >
                  Sign out
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-white/5 bg-[#0b1220]/90 backdrop-blur-md">
          <div className="flex items-center gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <button
              type="button"
              className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-lg font-semibold text-white sm:text-xl">
                {titles[tab].title}
              </h1>
              <p className="truncate text-xs text-slate-400 sm:text-sm">
                {titles[tab].subtitle}
              </p>
            </div>
            <form action={adminLogout} className="hidden sm:block lg:hidden">
              <button
                type="submit"
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5"
              >
                Sign out
              </button>
            </form>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {tab === "overview" && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Stat label="Total Volunteers" value={String(volunteerCount)} accent="emerald" />
                <Stat label="Total Donations" value={String(donationCount)} accent="sky" />
                <Stat label="Contact Messages" value={String(messageCount)} accent="emerald" />
                <Stat
                  label="Donation Intent (PKR)"
                  value={donationTotal.toLocaleString()}
                  accent="amber"
                />
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                <Panel
                  title="Latest volunteers"
                  actionLabel="View all"
                  onAction={() => setTab("volunteers")}
                >
                  {volunteers.slice(0, 5).length === 0 ? (
                    <Empty message="No volunteer submissions yet." />
                  ) : (
                    <ul className="divide-y divide-white/5">
                      {volunteers.slice(0, 5).map((v) => (
                        <li
                          key={String(v._id)}
                          className="flex items-start justify-between gap-3 py-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-slate-100">{v.fullName}</p>
                            <p className="truncate text-xs text-slate-500">
                              {v.city} · {v.phone}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ${statusTone(v.contactStatus || "new")}`}
                          >
                            {v.contactStatus || "new"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Panel>

                <Panel
                  title="Latest donations"
                  actionLabel="View all"
                  onAction={() => setTab("donations")}
                >
                  {donations.slice(0, 5).length === 0 ? (
                    <Empty message="No donation submissions yet." />
                  ) : (
                    <ul className="divide-y divide-white/5">
                      {donations.slice(0, 5).map((d) => (
                        <li
                          key={String(d._id)}
                          className="flex items-start justify-between gap-3 py-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-slate-100">{d.project}</p>
                            <p className="truncate text-xs text-slate-500">
                              {d.donorName || "Anonymous"} · PKR{" "}
                              {Number(d.amount).toLocaleString()}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ${statusTone(d.status || "new")}`}
                          >
                            {d.status || "new"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Panel>

                <Panel
                  title="Latest messages"
                  actionLabel="View all"
                  onAction={() => setTab("messages")}
                >
                  {messages.slice(0, 5).length === 0 ? (
                    <Empty message="No contact messages yet." />
                  ) : (
                    <ul className="divide-y divide-white/5">
                      {messages.slice(0, 5).map((m) => (
                        <li
                          key={String(m._id)}
                          className="flex items-start justify-between gap-3 py-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-slate-100">{m.fullName}</p>
                            <p className="truncate text-xs text-slate-500">
                              {m.subject} · {m.email}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ${statusTone(m.status || "new")}`}
                          >
                            {m.status || "new"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Panel>
              </div>
            </div>
          )}

          {tab === "volunteers" && (
            <div className="space-y-4">
              <FilterBar
                query={volunteerQuery}
                onQuery={setVolunteerQuery}
                searchPlaceholder="Search name, phone, email, city…"
                resultLabel={`${filteredVolunteers.length} of ${volunteers.length}`}
                onClear={() => {
                  setVolunteerQuery("");
                  setVolunteerStatus("all");
                  setVolunteerType("all");
                  setVolunteerActivity("all");
                  setVolunteerSort("newest");
                }}
              >
                <FilterSelect
                  label="Status"
                  value={volunteerStatus}
                  onChange={setVolunteerStatus}
                  options={[
                    { value: "all", label: "All statuses" },
                    { value: "new", label: "New" },
                    { value: "contacted", label: "Contacted" },
                    { value: "active", label: "Active" },
                    { value: "closed", label: "Closed" },
                  ]}
                />
                <FilterSelect
                  label="Type"
                  value={volunteerType}
                  onChange={setVolunteerType}
                  options={[
                    { value: "all", label: "All types" },
                    ...VOLUNTEER_STATUSES.map((status) => ({
                      value: status,
                      label: status,
                    })),
                  ]}
                />
                <FilterSelect
                  label="Activity"
                  value={volunteerActivity}
                  onChange={setVolunteerActivity}
                  options={[
                    { value: "all", label: "All activities" },
                    ...VOLUNTEER_ACTIVITIES.map((activity) => ({
                      value: activity,
                      label: activity,
                    })),
                  ]}
                />
                <FilterSelect
                  label="Sort"
                  value={volunteerSort}
                  onChange={(value) =>
                    setVolunteerSort(value as "newest" | "oldest" | "name")
                  }
                  options={[
                    { value: "newest", label: "New to old" },
                    { value: "oldest", label: "Old to new" },
                    { value: "name", label: "Name A–Z" },
                  ]}
                />
              </FilterBar>

            <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#121a2b]">
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5 text-left text-[11px] tracking-wider text-slate-500 uppercase">
                      <th className="px-4 py-3 font-medium">Name</th>
                      <th className="px-4 py-3 font-medium">Contact</th>
                      <th className="px-4 py-3 font-medium">City</th>
                      <th className="px-4 py-3 font-medium">Activities</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Submitted</th>
                      <th className="px-4 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVolunteers.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-12 text-center text-sm text-slate-500">
                          {volunteers.length === 0
                            ? "No volunteer submissions yet."
                            : "No volunteers match these filters."}
                        </td>
                      </tr>
                    ) : (
                      filteredVolunteers.map((v) => (
                        <tr
                          key={String(v._id)}
                          className="border-b border-white/[0.04] align-top transition hover:bg-white/[0.02]"
                        >
                          <td className="px-4 py-3.5">
                            <p className="font-medium text-slate-100">{v.fullName}</p>
                            <p className="text-xs text-slate-500">
                              {v.status} · {v.availability}
                            </p>
                            <details className="mt-1.5">
                              <summary className="cursor-pointer text-xs text-emerald-400/90 hover:text-emerald-300">
                                Details
                              </summary>
                              <p className="mt-1 max-w-xs text-xs text-slate-400">
                                <strong className="text-slate-300">Why:</strong> {v.reason}
                              </p>
                              {v.skills && (
                                <p className="mt-1 text-xs text-slate-400">
                                  <strong className="text-slate-300">Skills:</strong> {v.skills}
                                </p>
                              )}
                              <p className="mt-1 text-xs text-slate-400">
                                Organize: {v.willingToOrganize ? "Yes" : "No"}
                              </p>
                            </details>
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="text-slate-200">{v.phone}</p>
                            <p className="text-xs text-slate-500">{v.email}</p>
                          </td>
                          <td className="px-4 py-3.5 text-slate-300">{v.city}</td>
                          <td className="px-4 py-3.5">
                            <p className="max-w-[180px] text-xs text-slate-400">
                              {(v.activities || []).join(", ") || "—"}
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <form action={updateVolunteerStatus} className="flex flex-col gap-1.5">
                              <input type="hidden" name="id" value={String(v._id)} />
                              <select
                                name="contactStatus"
                                defaultValue={v.contactStatus || "new"}
                                className="rounded-lg border border-white/10 bg-[#121a2b] px-2 py-1.5 text-xs text-slate-200 outline-none focus:border-emerald-500/40"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="active">Active</option>
                                <option value="closed">Closed</option>
                              </select>
                              <button
                                type="submit"
                                className="text-left text-xs font-medium text-emerald-400 hover:text-emerald-300"
                              >
                                Update
                              </button>
                            </form>
                          </td>
                          <td className="px-4 py-3.5 text-xs whitespace-nowrap text-slate-500">
                            {formatDate(v.createdAt as Date)}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex flex-col gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditingVolunteer(v)}
                                className="rounded-lg border border-white/10 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-white/5"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleting({
                                    kind: "volunteer",
                                    id: String(v._id),
                                    label: v.fullName,
                                  })
                                }
                                className="rounded-lg border border-rose-500/20 px-2.5 py-1 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            </div>
          )}

          {tab === "donations" && (
            <div className="space-y-4">
              <FilterBar
                query={donationQuery}
                onQuery={setDonationQuery}
                searchPlaceholder="Search donor, phone, email, project, amount…"
                resultLabel={`${filteredDonations.length} of ${donations.length}`}
                onClear={() => {
                  setDonationQuery("");
                  setDonationStatus("all");
                  setDonationProject("all");
                  setDonationSort("newest");
                }}
              >
                <FilterSelect
                  label="Status"
                  value={donationStatus}
                  onChange={setDonationStatus}
                  options={[
                    { value: "all", label: "All statuses" },
                    { value: "new", label: "New" },
                    { value: "contacted", label: "Contacted" },
                    { value: "confirmed", label: "Confirmed" },
                    { value: "closed", label: "Closed" },
                  ]}
                />
                <FilterSelect
                  label="Project"
                  value={donationProject}
                  onChange={setDonationProject}
                  options={[
                    { value: "all", label: "All projects" },
                    ...PROJECTS.map((project) => ({
                      value: project.id,
                      label: project.title,
                    })),
                  ]}
                />
                <FilterSelect
                  label="Sort"
                  value={donationSort}
                  onChange={(value) =>
                    setDonationSort(
                      value as "newest" | "oldest" | "amount-asc" | "amount-desc",
                    )
                  }
                  options={[
                    { value: "newest", label: "New to old" },
                    { value: "oldest", label: "Old to new" },
                    { value: "amount-asc", label: "Amount low to high" },
                    { value: "amount-desc", label: "Amount high to low" },
                  ]}
                />
              </FilterBar>

            <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#121a2b]">
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5 text-left text-[11px] tracking-wider text-slate-500 uppercase">
                      <th className="px-4 py-3 font-medium">Project</th>
                      <th className="px-4 py-3 font-medium">Amount</th>
                      <th className="px-4 py-3 font-medium">Donor</th>
                      <th className="px-4 py-3 font-medium">Message</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Submitted</th>
                      <th className="px-4 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDonations.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-12 text-center text-sm text-slate-500">
                          {donations.length === 0
                            ? "No donation submissions yet."
                            : "No donations match these filters."}
                        </td>
                      </tr>
                    ) : (
                      filteredDonations.map((d) => (
                        <tr
                          key={String(d._id)}
                          className="border-b border-white/[0.04] align-top transition hover:bg-white/[0.02]"
                        >
                          <td className="px-4 py-3.5 font-medium text-slate-100">{d.project}</td>
                          <td className="px-4 py-3.5 whitespace-nowrap text-emerald-300/90">
                            PKR {Number(d.amount).toLocaleString()}
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="text-slate-200">{d.donorName || "Anonymous"}</p>
                            <p className="text-xs text-slate-500">{d.donorPhone}</p>
                            <p className="text-xs text-slate-500">{d.donorEmail}</p>
                          </td>
                          <td className="max-w-[200px] px-4 py-3.5 text-xs text-slate-400">
                            {d.message || "—"}
                          </td>
                          <td className="px-4 py-3.5">
                            <form action={updateDonationStatus} className="flex flex-col gap-1.5">
                              <input type="hidden" name="id" value={String(d._id)} />
                              <select
                                name="status"
                                defaultValue={d.status || "new"}
                                className="rounded-lg border border-white/10 bg-[#121a2b] px-2 py-1.5 text-xs text-slate-200 outline-none focus:border-emerald-500/40"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="closed">Closed</option>
                              </select>
                              <button
                                type="submit"
                                className="text-left text-xs font-medium text-emerald-400 hover:text-emerald-300"
                              >
                                Update
                              </button>
                            </form>
                          </td>
                          <td className="px-4 py-3.5 text-xs whitespace-nowrap text-slate-500">
                            {formatDate(d.createdAt as Date)}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex flex-col gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditingDonation(d)}
                                className="rounded-lg border border-white/10 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-white/5"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleting({
                                    kind: "donation",
                                    id: String(d._id),
                                    label: `${d.donorName || "Anonymous"} · PKR ${Number(d.amount).toLocaleString()}`,
                                  })
                                }
                                className="rounded-lg border border-rose-500/20 px-2.5 py-1 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            </div>
          )}

          {tab === "messages" && (
            <div className="space-y-4">
              <FilterBar
                query={messageQuery}
                onQuery={setMessageQuery}
                searchPlaceholder="Search name, phone, email, subject, message…"
                resultLabel={`${filteredMessages.length} of ${messages.length}`}
                onClear={() => {
                  setMessageQuery("");
                  setMessageStatus("all");
                  setMessageSubject("all");
                  setMessageSort("newest");
                }}
              >
                <FilterSelect
                  label="Status"
                  value={messageStatus}
                  onChange={setMessageStatus}
                  options={[
                    { value: "all", label: "All statuses" },
                    { value: "new", label: "New" },
                    { value: "contacted", label: "Contacted" },
                    { value: "closed", label: "Closed" },
                  ]}
                />
                <FilterSelect
                  label="Subject"
                  value={messageSubject}
                  onChange={setMessageSubject}
                  options={[
                    { value: "all", label: "All subjects" },
                    ...CONTACT_SUBJECTS.map((subject) => ({
                      value: subject,
                      label: subject,
                    })),
                  ]}
                />
                <FilterSelect
                  label="Sort"
                  value={messageSort}
                  onChange={(value) =>
                    setMessageSort(value as "newest" | "oldest")
                  }
                  options={[
                    { value: "newest", label: "New to old" },
                    { value: "oldest", label: "Old to new" },
                  ]}
                />
              </FilterBar>

              <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#121a2b]">
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5 text-left text-[11px] tracking-wider text-slate-500 uppercase">
                        <th className="px-4 py-3 font-medium">Name</th>
                        <th className="px-4 py-3 font-medium">Contact</th>
                        <th className="px-4 py-3 font-medium">Subject</th>
                        <th className="px-4 py-3 font-medium">Message</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium">Submitted</th>
                        <th className="px-4 py-3 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMessages.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-4 py-12 text-center text-sm text-slate-500">
                            {messages.length === 0
                              ? "No contact messages yet."
                              : "No messages match these filters."}
                          </td>
                        </tr>
                      ) : (
                        filteredMessages.map((m) => (
                          <tr
                            key={String(m._id)}
                            className="border-b border-white/[0.04] align-top transition hover:bg-white/[0.02]"
                          >
                            <td className="px-4 py-3.5 font-medium text-slate-100">
                              {m.fullName}
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="text-slate-200">{m.phone}</p>
                              <p className="text-xs text-slate-500">{m.email}</p>
                            </td>
                            <td className="px-4 py-3.5 text-slate-300">{m.subject}</td>
                            <td className="max-w-[260px] px-4 py-3.5 text-xs text-slate-400">
                              {m.message}
                            </td>
                            <td className="px-4 py-3.5">
                              <form action={updateMessageStatus} className="flex flex-col gap-1.5">
                                <input type="hidden" name="id" value={String(m._id)} />
                                <select
                                  name="status"
                                  defaultValue={m.status || "new"}
                                  className="rounded-lg border border-white/10 bg-[#121a2b] px-2 py-1.5 text-xs text-slate-200 outline-none focus:border-emerald-500/40"
                                >
                                  <option value="new">New</option>
                                  <option value="contacted">Contacted</option>
                                  <option value="closed">Closed</option>
                                </select>
                                <button
                                  type="submit"
                                  className="text-left text-xs font-medium text-emerald-400 hover:text-emerald-300"
                                >
                                  Update
                                </button>
                              </form>
                            </td>
                            <td className="px-4 py-3.5 text-xs whitespace-nowrap text-slate-500">
                              {formatDate(m.createdAt as Date)}
                            </td>
                            <td className="px-4 py-3.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleting({
                                    kind: "message",
                                    id: String(m._id),
                                    label: m.fullName,
                                  })
                                }
                                className="rounded-lg border border-rose-500/20 px-2.5 py-1 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {tab === "gallery" && <GalleryAdminPanel images={galleryImages} />}
        </main>
      </div>

      {editingVolunteer && (
        <VolunteerEditModal
          volunteer={editingVolunteer}
          onClose={() => setEditingVolunteer(null)}
        />
      )}
      {editingDonation && (
        <DonationEditModal
          donation={editingDonation}
          onClose={() => setEditingDonation(null)}
        />
      )}
      {deleting && (
        <DeleteConfirmModal
          target={deleting}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: "emerald" | "sky" | "amber";
}) {
  const accents = {
    emerald: "from-emerald-500/20 to-transparent text-emerald-300",
    sky: "from-sky-500/20 to-transparent text-sky-300",
    amber: "from-amber-500/20 to-transparent text-amber-300",
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#121a2b] px-5 py-5">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accents[accent]} opacity-60`}
      />
      <div className="relative">
        <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
          {label}
        </p>
        <p className="mt-2 text-3xl font-semibold tracking-tight text-white">{value}</p>
      </div>
    </div>
  );
}

function Panel({
  title,
  actionLabel,
  onAction,
  children,
}: {
  title: string;
  actionLabel: string;
  onAction: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/5 bg-[#121a2b]">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
        <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
        <button
          type="button"
          onClick={onAction}
          className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
        >
          {actionLabel}
        </button>
      </div>
      <div className="px-5 py-1">{children}</div>
    </section>
  );
}

function Empty({ message }: { message: string }) {
  return <p className="py-8 text-center text-sm text-slate-500">{message}</p>;
}

function FilterBar({
  query,
  onQuery,
  searchPlaceholder,
  resultLabel,
  onClear,
  children,
}: {
  query: string;
  onQuery: (value: string) => void;
  searchPlaceholder: string;
  resultLabel: string;
  onClear: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#121a2b] p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <label className="min-w-0 flex-1">
          <span className="mb-1 block text-[11px] font-medium tracking-wide text-slate-500 uppercase">
            Search
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-emerald-500/40"
          />
        </label>
        <div className="grid flex-[2] gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {children}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-slate-500">Showing {resultLabel}</p>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label>
      <span className="mb-1 block text-[11px] font-medium tracking-wide text-slate-500 uppercase">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500/40"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function ModalShell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#121a2b] p-5 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function VolunteerEditModal({
  volunteer,
  onClose,
}: {
  volunteer: VolunteerDoc;
  onClose: () => void;
}) {
  const [state, action, pending] = useActionState(
    updateVolunteer,
    initialMutation,
  );
  const selected = new Set(volunteer.activities || []);

  useEffect(() => {
    if (state.ok) onClose();
  }, [state.ok, onClose]);

  return (
    <ModalShell title="Edit volunteer" onClose={onClose}>
      <form action={action} className="grid gap-3 sm:grid-cols-2">
        <input type="hidden" name="id" value={String(volunteer._id)} />
        <label className="sm:col-span-2">
          <span className={labelClass}>Full name</span>
          <input
            name="fullName"
            required
            defaultValue={volunteer.fullName}
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>Phone</span>
          <input
            name="phone"
            required
            defaultValue={volunteer.phone}
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>Email</span>
          <input
            name="email"
            type="email"
            required
            defaultValue={volunteer.email}
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>City</span>
          <input
            name="city"
            required
            defaultValue={volunteer.city}
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>Current status</span>
          <select
            name="status"
            defaultValue={volunteer.status}
            className={fieldClass}
          >
            {VOLUNTEER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className={labelClass}>Availability</span>
          <input
            name="availability"
            required
            defaultValue={volunteer.availability}
            className={fieldClass}
          />
        </label>
        <fieldset className="sm:col-span-2">
          <legend className={labelClass}>Activities</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {VOLUNTEER_ACTIVITIES.map((activity) => (
              <label
                key={activity}
                className="flex items-center gap-2 text-sm text-slate-300"
              >
                <input
                  type="checkbox"
                  name="activities"
                  value={activity}
                  defaultChecked={selected.has(activity)}
                  className="rounded border-white/20 bg-[#0b1220]"
                />
                {activity}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="sm:col-span-2">
          <span className={labelClass}>Reason</span>
          <textarea
            name="reason"
            required
            rows={3}
            defaultValue={volunteer.reason}
            className={fieldClass}
          />
        </label>
        <label className="sm:col-span-2">
          <span className={labelClass}>Skills</span>
          <textarea
            name="skills"
            rows={2}
            defaultValue={volunteer.skills || ""}
            className={fieldClass}
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-300 sm:col-span-2">
          <input
            type="checkbox"
            name="willingToOrganize"
            value="yes"
            defaultChecked={Boolean(volunteer.willingToOrganize)}
          />
          Willing to organize
        </label>
        <label>
          <span className={labelClass}>Contact status</span>
          <select
            name="contactStatus"
            defaultValue={volunteer.contactStatus || "new"}
            className={fieldClass}
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="active">Active</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className={labelClass}>Admin notes</span>
          <textarea
            name="notes"
            rows={2}
            defaultValue={volunteer.notes || ""}
            className={fieldClass}
          />
        </label>
        {state.error && (
          <p className="sm:col-span-2 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
            {state.error}
          </p>
        )}
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#04140e] hover:bg-emerald-400 disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

function DonationEditModal({
  donation,
  onClose,
}: {
  donation: DonationDoc;
  onClose: () => void;
}) {
  const [state, action, pending] = useActionState(
    updateDonation,
    initialMutation,
  );

  useEffect(() => {
    if (state.ok) onClose();
  }, [state.ok, onClose]);

  return (
    <ModalShell title="Edit donation" onClose={onClose}>
      <form action={action} className="grid gap-3 sm:grid-cols-2">
        <input type="hidden" name="id" value={String(donation._id)} />
        <label>
          <span className={labelClass}>Project</span>
          <select
            name="projectId"
            defaultValue={donation.projectId}
            className={fieldClass}
          >
            {PROJECTS.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className={labelClass}>Amount (PKR)</span>
          <input
            name="amount"
            type="number"
            min={100}
            required
            defaultValue={donation.amount}
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>Donor name</span>
          <input
            name="donorName"
            defaultValue={donation.donorName || ""}
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>Phone</span>
          <input
            name="donorPhone"
            defaultValue={donation.donorPhone || ""}
            className={fieldClass}
          />
        </label>
        <label className="sm:col-span-2">
          <span className={labelClass}>Email</span>
          <input
            name="donorEmail"
            type="email"
            defaultValue={donation.donorEmail || ""}
            className={fieldClass}
          />
        </label>
        <label className="sm:col-span-2">
          <span className={labelClass}>Message</span>
          <textarea
            name="message"
            rows={3}
            defaultValue={donation.message || ""}
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>Status</span>
          <select
            name="status"
            defaultValue={donation.status || "new"}
            className={fieldClass}
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="confirmed">Confirmed</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className={labelClass}>Admin notes</span>
          <textarea
            name="notes"
            rows={2}
            defaultValue={donation.notes || ""}
            className={fieldClass}
          />
        </label>
        {state.error && (
          <p className="sm:col-span-2 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
            {state.error}
          </p>
        )}
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#04140e] hover:bg-emerald-400 disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

function DeleteConfirmModal({
  target,
  onClose,
}: {
  target: { kind: "volunteer" | "donation" | "message"; id: string; label: string };
  onClose: () => void;
}) {
  const title =
    target.kind === "volunteer"
      ? "Delete volunteer"
      : target.kind === "donation"
        ? "Delete donation"
        : "Delete message";

  return (
    <ModalShell title={title} onClose={onClose}>
      <p className="text-sm leading-relaxed text-slate-300">
        Delete <strong className="text-white">{target.label}</strong>? This
        cannot be undone.
      </p>
      <form
        action={async (formData) => {
          if (target.kind === "volunteer") {
            await deleteVolunteer(formData);
          } else if (target.kind === "donation") {
            await deleteDonation(formData);
          } else {
            await deleteMessage(formData);
          }
          onClose();
        }}
        className="mt-5 flex justify-end gap-2"
      >
        <input type="hidden" name="id" value={target.id} />
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-400"
        >
          Delete
        </button>
      </form>
    </ModalShell>
  );
}
