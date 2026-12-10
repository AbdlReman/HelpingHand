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

type DonateFormProps = {
  compact?: boolean;
  defaultProjectId?: ProjectId;
  lockProject?: boolean;
};

export function DonateForm({
  compact = false,
  defaultProjectId,
  lockProject = false,
}: DonateFormProps) {
  const searchParams = useSearchParams();
  const [state, action, pending] = useActionState(submitDonation, initial);
  const [step, setStep] = useState(1);
  const [projectId, setProjectId] = useState<ProjectId>(
    () => defaultProjectId ?? initialProject(searchParams.get("project")),
  );
  const [amount, setAmount] = useState<number | "custom">(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [message, setMessage] = useState("");
  const [stepError, setStepError] = useState("");

  const steps = lockProject
    ? [
        { id: 1, label: "Amount" },
        { id: 2, label: "Details" },
        { id: 3, label: "Payment" },
      ]
    : [
        { id: 1, label: "Project & Amount" },
        { id: 2, label: "Details" },
        { id: 3, label: "Payment" },
      ];

  const resolvedAmount =
    amount === "custom" ? Number(customAmount) || 0 : amount;

  const selectedProject = PROJECTS.find((p) => p.id === projectId);
  const activeStep = state.ok ? 3 : step;

  const whatsappUrl = useMemo(() => {
    if (!state.ok || !state.donation) return null;
    const text = encodeURIComponent(
      `Assalamualaikum,\n\nI have submitted a donation intent via The Helping Hand Community website.\n\nProject: ${state.donation.project}\nAmount: PKR ${state.donation.amount.toLocaleString()}\n\nI will transfer to Meezan Bank (HAMZA AFTAB).\nPlease confirm once received. JazakAllah.`,
    );
    return `https://wa.me/${SITE.whatsapp}?text=${text}`;
  }, [state]);

  function goNext() {
    setStepError("");
    if (step === 1) {
      if (!projectId) {
        setStepError("Please select a project.");
        return;
      }
      if (resolvedAmount < 100) {
        setStepError("Minimum donation is PKR 100.");
        return;
      }
    }
    setStep((s) => Math.min(s + 1, 3));
  }

  function goBack() {
    setStepError("");
    setStep((s) => Math.max(s - 1, 1));
  }

  return (
    <div
      className={`overflow-hidden rounded-3xl border border-line bg-white ${
        compact ? "p-4 shadow-none sm:p-5" : "p-6 shadow-xl sm:p-8"
      }`}
    >
      <div className="mb-6">
        <div className="flex items-center justify-between gap-1">
          {steps.map((item, index) => {
            const done = activeStep > item.id || (state.ok && item.id <= 3);
            const current = !state.ok && activeStep === item.id;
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
                    {done && !current ? "✓" : item.id}
                  </span>
                  <span
                    className={`hidden text-[10px] font-semibold tracking-wide uppercase sm:block ${
                      current || done ? "text-forest" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`mx-1 mb-4 h-0.5 flex-1 rounded sm:mb-5 ${
                      activeStep > item.id || state.ok ? "bg-forest" : "bg-line"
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
              <strong>{state.donation.project}</strong> using the bank details
              below.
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
          <input type="hidden" name="donorName" value={donorName} />
          <input type="hidden" name="donorPhone" value={donorPhone} />
          <input type="hidden" name="donorEmail" value={donorEmail} />
          <input type="hidden" name="message" value={message} />

          {step === 1 && (
            <div className="space-y-6">
              {!lockProject && (
                <div>
                  <h3 className="text-lg font-bold text-forest-deep">
                    Select a project
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Choose where your donation should go.
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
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

              <div>
                <h3 className="text-lg font-bold text-forest-deep">
                  Choose amount (PKR)
                </h3>
                {lockProject && (
                  <p className="mt-1 text-sm text-muted">
                    Supporting:{" "}
                    <span className="font-semibold text-forest">
                      {selectedProject?.title}
                    </span>
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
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
                    className="input-field mt-3"
                  />
                )}
                {resolvedAmount > 0 && (
                  <p className="mt-3 text-sm font-semibold text-forest">
                    Selected: PKR {resolvedAmount.toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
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
                  <input
                    id="donorName"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="input-field mt-1.5"
                  />
                </div>
                <div>
                  <label htmlFor="donorPhone" className="text-sm font-medium text-ink">
                    Phone
                  </label>
                  <input
                    id="donorPhone"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="input-field mt-1.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="donorEmail" className="text-sm font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="donorEmail"
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="input-field mt-1.5"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-sm font-medium text-ink">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={compact ? 2 : 3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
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

          {step === 3 && (
            <div>
              <h3 className="text-lg font-bold text-forest-deep">
                Choose payment method
              </h3>
              <p className="mt-1 text-sm text-muted">
                Select how you want to complete this donation.
              </p>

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

              <button
                type="submit"
                disabled={pending || !resolvedAmount}
                className="mt-5 flex w-full items-center gap-4 rounded-2xl border border-forest bg-forest-soft/60 px-4 py-4 text-left transition hover:bg-forest-soft disabled:opacity-60"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <path d="M3 10h18" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold text-forest-deep">
                    {pending ? "Saving…" : "Pay through Bank"}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted">
                    Get Meezan Bank account details and transfer manually
                  </span>
                </span>
                <span className="text-xl font-bold text-forest" aria-hidden>
                  ›
                </span>
              </button>
            </div>
          )}

          {(stepError || state.error) && (
            <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {stepError || state.error}
            </p>
          )}

          {step < 3 && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="btn-outline-dark !py-2.5"
                >
                  Back
                </button>
              ) : (
                <span />
              )}

              <button type="button" onClick={goNext} className="btn-gold !py-2.5">
                {step === 1 ? "Continue" : "Next"}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="mt-6">
              <button
                type="button"
                onClick={goBack}
                className="btn-outline-dark !py-2.5"
              >
                Back
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
