"use client";

import { useActionState } from "react";
import {
  submitContact,
  type ContactActionState,
} from "@/lib/actions/contact";
import { CONTACT_SUBJECTS } from "@/lib/constants";

const initial: ContactActionState = { ok: false };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);

  if (state.ok) {
    return (
      <div className="rounded-2xl border border-forest/20 bg-paper p-6 shadow-sm sm:p-8">
        <div className="rounded-xl bg-forest-soft px-5 py-6 text-center">
          <p className="text-3xl font-extrabold text-forest-deep">
            Message received
            {state.senderName ? `, ${state.senderName}` : ""}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Thank you for writing to us. Our team will reply within 1–2 business
            days.
          </p>
          <button
            type="button"
            className="btn-primary mt-6"
            onClick={() => window.location.reload()}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={action}
      className="rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-2xl font-extrabold text-forest-deep">Send a message</h2>
      <p className="mt-2 text-sm text-muted">
        Fill in the form and we will get back to you.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="text-sm font-medium text-ink">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            required
            className="input-field mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="phone" className="text-sm font-medium text-ink">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            required
            className="input-field mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="input-field mt-1.5"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="subject" className="text-sm font-medium text-ink">
            Subject *
          </label>
          <select
            id="subject"
            name="subject"
            required
            className="input-field mt-1.5"
            defaultValue=""
          >
            <option value="" disabled>
              Select…
            </option>
            {CONTACT_SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-medium text-ink">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="input-field mt-1.5 resize-y"
          />
        </div>
      </div>

      {state.error && (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn-primary mt-6 w-full sm:w-auto"
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
