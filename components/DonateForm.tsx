"use client";

import { useActionState, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  submitDonation,
  type DonationActionState,
} from "@/lib/actions/donations";
import {
  BANK,
  DONATION_AMOUNTS,
  PROJECTS,
  SITE,
  type ProjectId,
} from "@/lib/constants";

const initial: DonationActionState = { ok: false };

function initialProject(param: string | null): ProjectId {
  const match = PROJECTS.find((p) => p.id === param);
  return match?.id ?? PROJECTS[0].id;
}

export function DonateForm() {
  const searchParams = useSearchParams();
  const [state, action, pending] = useActionState(submitDonation, initial);
  const [projectId, setProjectId] = useState<ProjectId>(() =>
    initialProject(searchParams.get("project")),
  );
  const [amount, setAmount] = useState<number | "custom">(1000);
  const [customAmount, setCustomAmount] = useState("");

  const resolvedAmount =
    amount === "custom" ? Number(customAmount) || 0 : amount;

  const whatsappUrl = useMemo(() => {
    if (!state.ok || !state.donation) return null;
    const text = encodeURIComponent(
      `Assalamualaikum,\n\nI have submitted a donation intent via The Helping Hand Community website.\n\nProject: ${state.donation.project}\nAmount: PKR ${state.donation.amount.toLocaleString()}\n\nI will transfer to Meezan Bank (HAMZA AFTAB).\nPlease confirm once received. JazakAllah.`,
    );
    return `https://wa.me/${SITE.whatsapp}?text=${text}`;
  }, [state]);

  if (state.ok && state.donation) {
    return (
      <div className="rounded-2xl border border-forest/20 bg-paper p-6 shadow-sm sm:p-8">
        <div className="rounded-xl bg-forest-soft px-4 py-3 text-forest-deep">
          <p className="font-semibold">Thank you — your donation intent is saved.</p>
          <p className="mt-1 text-sm">
            Please transfer <strong>PKR {state.donation.amount.toLocaleString()}</strong>{" "}
            for <strong>{state.donation.project}</strong> using the bank details below.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-gold/40 bg-gradient-to-br from-[#fffdf5] to-cream p-5">
          <h3 className="font-display text-2xl text-forest-deep">Bank Transfer Details</h3>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Bank</dt>
              <dd className="font-semibold text-ink">{BANK.bank}</dd>
            </div>
            <div>
              <dt className="text-muted">Account Title</dt>
              <dd className="font-semibold text-ink">{BANK.accountTitle}</dd>
            </div>
            <div>
              <dt className="text-muted">Account Number</dt>
              <dd className="font-semibold text-ink">{BANK.accountNumber}</dd>
            </div>
            <div>
              <dt className="text-muted">IBAN</dt>
              <dd className="font-semibold break-all text-ink">{BANK.iban}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">Branch</dt>
              <dd className="font-semibold text-ink">{BANK.branch}</dd>
            </div>
          </dl>
        </div>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 w-full sm:w-auto"
          >
            Send WhatsApp Confirmation
          </a>
        )}

        <button
          type="button"
          className="mt-4 block text-sm font-medium text-forest underline-offset-2 hover:underline"
          onClick={() => window.location.reload()}
        >
          Make another donation
        </button>
      </div>
    );
  }

  return (
    <form action={action} className="rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8">
      <div className="space-y-6">
        <fieldset>
          <legend className="font-display text-xl text-forest-deep">
            1. Select a project
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {PROJECTS.map((project) => (
              <label
                key={project.id}
                className={`cursor-pointer rounded-xl border px-4 py-3 transition ${
                  projectId === project.id
                    ? "border-forest bg-forest-soft"
                    : "border-line hover:border-forest/40"
                }`}
              >
                <input
                  type="radio"
                  name="projectId"
                  value={project.id}
                  checked={projectId === project.id}
                  onChange={() => setProjectId(project.id)}
                  className="sr-only"
                  required
                />
                <span className="block text-sm font-semibold text-ink">
                  {project.title}
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  {project.short}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-xl text-forest-deep">
            2. Choose amount (PKR)
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {DONATION_AMOUNTS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setAmount(value)}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                  amount === value
                    ? "border-gold bg-gold text-ink"
                    : "border-line text-ink hover:border-gold/50"
                }`}
              >
                {value.toLocaleString()}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setAmount("custom")}
              className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                amount === "custom"
                  ? "border-gold bg-gold text-ink"
                  : "border-line text-ink hover:border-gold/50"
              }`}
            >
              Custom
            </button>
          </div>
          {amount === "custom" && (
            <input
              type="number"
              min={100}
              placeholder="Enter custom amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="input-field mt-3"
              required
            />
          )}
          <input type="hidden" name="amount" value={resolvedAmount || ""} />
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="donorName" className="text-sm font-medium text-ink">
              Your name (optional)
            </label>
            <input id="donorName" name="donorName" className="input-field mt-1.5" />
          </div>
          <div>
            <label htmlFor="donorPhone" className="text-sm font-medium text-ink">
              Phone (optional)
            </label>
            <input id="donorPhone" name="donorPhone" className="input-field mt-1.5" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="donorEmail" className="text-sm font-medium text-ink">
              Email (optional)
            </label>
            <input
              id="donorEmail"
              name="donorEmail"
              type="email"
              className="input-field mt-1.5"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="text-sm font-medium text-ink">
              Message (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              className="input-field mt-1.5 resize-y"
            />
          </div>
        </div>

        {state.error && (
          <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </p>
        )}

        <button type="submit" disabled={pending || !resolvedAmount} className="btn-primary w-full sm:w-auto">
          {pending ? "Saving…" : "Continue to Bank Details"}
        </button>
      </div>
    </form>
  );
}
