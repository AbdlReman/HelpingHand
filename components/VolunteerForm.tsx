"use client";

import { useActionState } from "react";
import {
  submitVolunteer,
  type VolunteerActionState,
} from "@/lib/actions/volunteers";
import {
  VOLUNTEER_ACTIVITIES,
  VOLUNTEER_STATUSES,
} from "@/lib/constants";

const initial: VolunteerActionState = { ok: false };

export function VolunteerForm() {
  const [state, action, pending] = useActionState(submitVolunteer, initial);

  if (state.ok) {
    return (
      <div className="rounded-2xl border border-forest/20 bg-paper p-6 shadow-sm sm:p-8">
        <div className="rounded-xl bg-forest-soft px-5 py-6 text-center">
          <p className="font-display text-3xl text-forest-deep">
            JazakAllah Khair
            {state.volunteerName ? `, ${state.volunteerName}` : ""}!
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Your volunteer registration has been received. Our team will contact
            you soon about upcoming activities.
          </p>
          <button
            type="button"
            className="btn-primary mt-6"
            onClick={() => window.location.reload()}
          >
            Register another volunteer
          </button>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="text-sm font-medium text-ink">
            Full Name *
          </label>
          <input id="fullName" name="fullName" required className="input-field mt-1.5" />
        </div>

        <div>
          <label htmlFor="phone" className="text-sm font-medium text-ink">
            Phone *
          </label>
          <input id="phone" name="phone" required className="input-field mt-1.5" />
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Email *
          </label>
          <input id="email" name="email" type="email" required className="input-field mt-1.5" />
        </div>

        <div>
          <label htmlFor="city" className="text-sm font-medium text-ink">
            City / Area *
          </label>
          <input id="city" name="city" required className="input-field mt-1.5" />
        </div>

        <div>
          <label htmlFor="status" className="text-sm font-medium text-ink">
            Current Status *
          </label>
          <select id="status" name="status" required className="input-field mt-1.5">
            <option value="">Select…</option>
            {VOLUNTEER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="availability" className="text-sm font-medium text-ink">
            Availability *
          </label>
          <input
            id="availability"
            name="availability"
            required
            placeholder="e.g. Weekends, evenings, flexible"
            className="input-field mt-1.5"
          />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium text-ink">
            Activities interested in *
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {VOLUNTEER_ACTIVITIES.map((activity) => (
              <label
                key={activity}
                className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-ink hover:border-forest/40"
              >
                <input
                  type="checkbox"
                  name="activities"
                  value={activity}
                  className="accent-forest"
                />
                {activity}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="reason" className="text-sm font-medium text-ink">
            Why do you want to volunteer? *
          </label>
          <textarea
            id="reason"
            name="reason"
            required
            rows={4}
            className="input-field mt-1.5 resize-y"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="skills" className="text-sm font-medium text-ink">
            Skills
          </label>
          <textarea
            id="skills"
            name="skills"
            rows={2}
            placeholder="e.g. teaching, first aid, photography, logistics"
            className="input-field mt-1.5 resize-y"
          />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium text-ink">
            Willing to organize future activities?
          </legend>
          <div className="mt-2 flex gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="willingToOrganize" value="yes" className="accent-forest" />
              Yes
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="willingToOrganize"
                value="no"
                defaultChecked
                className="accent-forest"
              />
              No
            </label>
          </div>
        </fieldset>
      </div>

      {state.error && (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary mt-6 w-full sm:w-auto">
        {pending ? "Submitting…" : "Submit Registration"}
      </button>
    </form>
  );
}
