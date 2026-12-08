"use client";

import { useActionState } from "react";
import { adminLogin, type AdminLoginState } from "@/lib/actions/admin";

const initial: AdminLoginState = {};

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(adminLogin, initial);

  return (
    <form
      action={action}
      className="mx-auto w-full max-w-md rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8"
    >
      <h1 className="font-display text-3xl text-forest-deep">Admin Login</h1>
      <p className="mt-2 text-sm text-muted">
        Enter the admin password to view donations and volunteer submissions.
      </p>

      <label htmlFor="password" className="mt-6 block text-sm font-medium text-ink">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        className="input-field mt-1.5"
      />

      {state.error && (
        <p className="mt-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary mt-5 w-full">
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
