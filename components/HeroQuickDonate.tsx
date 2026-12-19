"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { DonateForm } from "@/components/DonateForm";
import { IMAGES } from "@/lib/images";
import { PROJECTS, type ProjectId } from "@/lib/constants";

export function HeroQuickDonate() {
  const [purpose, setPurpose] = useState<ProjectId | "">("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function continueDonate() {
    if (!purpose) {
      setError("Please select a donation purpose.");
      return;
    }
    setError("");
    setOpen(true);
  }

  return (
    <>
      <section className="relative bg-white pt-[4.55rem] sm:pt-[5.05rem] lg:pt-[7.25rem]">
        {/* Full hero media band — SKMT style */}
        <div className="relative min-h-[420px] overflow-hidden sm:min-h-[480px] lg:min-h-[560px]">
          <Image
            src={IMAGES.hero}
            alt="Families receiving community support across Pakistan"
            fill
            priority
            className="object-cover object-[70%_center]"
            sizes="100vw"
          />

          {/* White left fade like Shaukat Khanum */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-transparent sm:via-white/80 lg:w-[58%] lg:via-white/95 lg:to-transparent"
            aria-hidden
          />

          <div className="relative z-10 mx-auto flex h-full min-h-[420px] max-w-7xl items-center px-4 py-16 sm:min-h-[480px] sm:px-6 lg:min-h-[560px] lg:px-8">
            <div className="max-w-xl">
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                Help Families in{" "}
                <span className="text-forest">Pakistan</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                At The Helping Hand Community, your donation means clean water,
                education, healthcare, and food support for families across
                Pakistan.
              </p>
              <Link href="/volunteer" className="btn-outline-dark mt-6 bg-white">
                Become a Volunteer
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Donation overlapping card */}
        <div className="relative z-20 mx-auto -mt-12 max-w-7xl px-4 pb-8 sm:-mt-16 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-xl rounded-xl border border-black/5 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.12)] sm:max-w-2xl sm:p-6 md:p-7">
            <h2 className="text-2xl font-extrabold text-ink">Quick Donation</h2>
            <p className="mt-1 text-sm text-muted">Select Donation Purpose</p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <div className="min-w-0 flex-1">
                <label htmlFor="donation-purpose" className="sr-only">
                  Select donation purpose
                </label>
                <select
                  id="donation-purpose"
                  value={purpose}
                  onChange={(e) => {
                    setPurpose(e.target.value as ProjectId | "");
                    setError("");
                  }}
                  className="h-12 w-full rounded-md border border-line bg-white px-4 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
                >
                  <option value="">Select purpose…</option>
                  {PROJECTS.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.title}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={continueDonate}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-forest px-6 text-sm font-bold text-white transition hover:bg-forest-deep"
              >
                Continue to Donate
                <span aria-hidden className="text-lg leading-none">
                  ›
                </span>
              </button>
            </div>

            {error && (
              <p className="mt-3 text-sm font-medium text-red-600">{error}</p>
            )}
          </div>
        </div>
      </section>

      {open && purpose && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-forest-deep/55 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donate-modal-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-5 py-4">
              <div>
                <h3
                  id="donate-modal-title"
                  className="text-lg font-extrabold text-forest-deep"
                >
                  Complete Your Donation
                </h3>
                <p className="text-xs text-muted">
                  Purpose:{" "}
                  <span className="font-semibold text-forest">
                    {PROJECTS.find((p) => p.id === purpose)?.title}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted hover:bg-cream hover:text-ink"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="p-4 sm:p-5">
              <Suspense
                fallback={
                  <div className="p-6 text-sm text-muted">Loading form…</div>
                }
              >
                <DonateForm compact defaultProjectId={purpose} lockProject />
              </Suspense>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
