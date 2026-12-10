"use client";

import Link from "next/link";
import { useActionState } from "react";
import { adminLogin, type AdminLoginState } from "@/lib/actions/admin";
import { SITE } from "@/lib/constants";

const initial: AdminLoginState = {};

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(adminLogin, initial);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(56,189,248,0.08),_transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] [background-size:48px_48px]" />

      <form
        action={action}
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#121a2b]/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8"
      >
        <p className="text-[11px] font-semibold tracking-[0.2em] text-emerald-400/90 uppercase">
          Admin access
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Sign in
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Manage donations and volunteer submissions for {SITE.name}.
        </p>

        <label
          htmlFor="password"
          className="mt-7 block text-sm font-medium text-slate-300"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20"
          placeholder="Enter admin password"
        />

        {state.error && (
          <p className="mt-3 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-5 w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-[#04140e] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Checking…" : "Sign in"}
        </button>

        <Link
          href="/"
          className="mt-5 block text-center text-sm text-slate-500 transition hover:text-slate-300"
        >
          ← Back to website
        </Link>
      </form>
    </div>
  );
}
