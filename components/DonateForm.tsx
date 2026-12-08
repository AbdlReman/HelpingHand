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

const STEPS = [
  { id: 1, label: "Project" },
  { id: 2, label: "Amount" },
  { id: 3, label: "Details" },
  { id: 4, label: "Transfer" },
] as const;

function initialProject(param: string | null): ProjectId {
  const match = PROJECTS.find((p) => p.id === param);
  return match?.id ?? PROJECTS[0].id;
}

type DonateFormProps = {
  compact?: boolean;
};

export function DonateForm({ compact = false }: DonateFormProps) {
  const searchParams = useSearchParams();
  const [state, action, pending] = useActionState(submitDonation, initial);
  const [step, setStep] = useState(1);
  const [projectId, setProjectId] = useState<ProjectId>(() =>
    initialProject(searchParams.get("project")),
  );
  const [amount, setAmount] = useState<number | "custom">(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [stepError, setStepError] = useState("");

  const resolvedAmount =
    amount === "custom" ? Number(customAmount) || 0 : amount;

  const selectedProject = PROJECTS.find((p) => p.id === projectId);

  const activeStep = state.ok ? 4 : step;

  const whatsappUrl = useMemo(() => {
    if (!state.ok || !state.donation) return null;
    const text = encodeURIComponent(
      `Assalamualaikum,\n\nI have submitted a donation intent via The Helping Hand Community website.\n\nProject: ${state.donation.project}\nAmount: PKR ${state.donation.amount.toLocaleString()}\n\nI will transfer to Meezan Bank (HAMZA AFTAB).\nPlease confirm once received. JazakAllah.`,
    );
    return `https://wa.me/${SITE.whatsapp}?text=${text}`;
  }, [state]);

  function goNext() {
    setStepError("");
    if (step === 1 && !projectId) {
      setStepError("Please select a project.");
      return;
    }
    if (step === 2 && resolvedAmount < 100) {
      setStepError("Minimum donation is PKR 100.");
      return;
    }
    setStep((s) => Math.min(s + 1, 3));
  }

  function goBack() {
    setStepError("");
    setStep((s) => Math.max(s - 1, 1));
  }

  return (
    <div
      className={`overflow-hidden rounded-3xl border border-line bg-white shadow-xl ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      {/* Stepper */}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-1">
          {STEPS.map((item, index) => {
            const done = activeStep > item.id || (state.ok && item.id <= 4);
            const current = activeStep === item.id;
            return (
              <div key={item.id} className="flex flex-1 items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${
                      done || current
                        ? "bg-forest text-white"
                        : "bg-forest-soft text-muted"
                    }`}
                  >
                    {done && !current && item.id < 4 ? "✓" : item.id}
                  </span>
                  <span
                    className={`hidden text-[10px] font-semibold tracking-wide uppercase sm:block ${
                      current || done ? "text-forest" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={`mx-1 mb-4 h-0.5 flex-1 rounded sm:mb-5 ${
                      activeStep > item.id ? "bg-forest" : "bg-line"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {state.ok && state.donation ? (
        <div>
          <div className="rounded-2xl bg-forest-soft px-4 py-3 text-forest-deep">
            <p className="font-semibold">JazakAllah — donation intent saved.</p>
            <p className="mt-1 text-sm">
              Transfer{" "}
              <strong>PKR {state.donation.amount.toLocaleString()}</strong> for{" "}
              <strong>{state.donation.project}</strong> using the details below.
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-gold/40 bg-gradient-to-br from-[#fffdf5] to-cream p-5">
            <h3 className="text-lg font-bold text-forest-deep">
              Bank Transfer Details
            </h3>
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

          <div className="mt-5 flex flex-wrap gap-3">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                WhatsApp Confirmation
              </a>
            )}
            <button
              type="button"
              className="btn-outline-dark"
              onClick={() => window.location.reload()}
            >
              Donate Again
            </button>
          </div>
        </div>
      ) : (
        <form action={action}>
          <input type="hidden" name="projectId" value={projectId} />
          <input type="hidden" name="amount" value={resolvedAmount || ""} />

          {step === 1 && (
            <div>
              <h3 className="text-lg font-bold text-forest-deep">
                Select a project
              </h3>
              <p className="mt-1 text-sm text-muted">
                Choose where your donation should go.
              </p>
              <div
                className={`mt-4 grid gap-2 ${
                  compact ? "sm:grid-cols-2" : "sm:grid-cols-2"
                }`}
              >
                {PROJECTS.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setProjectId(project.id)}
                    className={`rounded-xl border px-3 py-3 text-left transition ${
                      projectId === project.id
                        ? "border-forest bg-forest-soft ring-1 ring-forest"
                        : "border-line hover:border-forest/40"
                    }`}
                  >
                    <span className="block text-sm font-semibold text-ink">
                      {project.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {project.short}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="text-lg font-bold text-forest-deep">
                Choose amount (PKR)
              </h3>
              <p className="mt-1 text-sm text-muted">
                Supporting:{" "}
                <span className="font-semibold text-forest">
                  {selectedProject?.title}
                </span>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {DONATION_AMOUNTS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setAmount(value)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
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
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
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
                  className="input-field mt-4"
                />
              )}
              {resolvedAmount > 0 && (
                <p className="mt-4 text-sm font-semibold text-forest">
                  Selected: PKR {resolvedAmount.toLocaleString()}
                </p>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="text-lg font-bold text-forest-deep">Your details</h3>
              <p className="mt-1 text-sm text-muted">
                Optional — helps us thank you and confirm your transfer.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="donorName" className="text-sm font-medium text-ink">
                    Name
                  </label>
                  <input id="donorName" name="donorName" className="input-field mt-1.5" />
                </div>
                <div>
                  <label htmlFor="donorPhone" className="text-sm font-medium text-ink">
                    Phone
                  </label>
                  <input id="donorPhone" name="donorPhone" className="input-field mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="donorEmail" className="text-sm font-medium text-ink">
                    Email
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
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={compact ? 2 : 3}
                    className="input-field mt-1.5 resize-y"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-cream px-4 py-3 text-sm text-muted">
                <p>
                  <span className="font-semibold text-ink">Project:</span>{" "}
                  {selectedProject?.title}
                </p>
                <p className="mt-1">
                  <span className="font-semibold text-ink">Amount:</span> PKR{" "}
                  {resolvedAmount.toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {(stepError || state.error) && (
            <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {stepError || state.error}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            {step > 1 ? (
              <button type="button" onClick={goBack} className="btn-outline-dark !py-2.5">
                Back
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button type="button" onClick={goNext} className="btn-gold !py-2.5">
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={pending || !resolvedAmount}
                className="btn-primary !py-2.5"
              >
                {pending ? "Saving…" : "Confirm & Get Bank Details"}
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
