import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { DonateForm } from "@/components/DonateForm";
import { BANK, SITE } from "@/lib/constants";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Donate to Charity Projects in Pakistan",
  description: `Donate to ${SITE.name} for clean water, education, medical camps, food support, orphan care, or livelihoods. Transfer securely through Meezan Bank.`,
  path: "/donate",
});

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Support a cause"
        title="Donate to a Project in Pakistan"
        subtitle="Follow the steps below. We'll save your intent and show Meezan Bank transfer details."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Suspense
          fallback={
            <div className="rounded-3xl border border-line bg-paper p-8 text-sm text-muted">
              Loading donation form…
            </div>
          }
        >
          <DonateForm />
        </Suspense>

        <aside className="h-fit rounded-3xl border border-line bg-paper p-6 shadow-sm">
          <h2 className="text-xl font-bold text-forest-deep">
            How donations work
          </h2>
          <ol className="mt-4 space-y-4 text-sm text-muted">
            <li>
              <span className="font-semibold text-forest">1.</span> Select
              project + amount together.
            </li>
            <li>
              <span className="font-semibold text-forest">2.</span> Add optional
              details and confirm.
            </li>
            <li>
              <span className="font-semibold text-forest">3.</span> Transfer to{" "}
              <strong>{BANK.bank}</strong> ({BANK.accountTitle}) and confirm on
              WhatsApp.
            </li>
          </ol>
          <p className="mt-6 rounded-xl bg-forest-soft px-4 py-3 text-sm text-forest-deep">
            100% of project donations support community work in Pakistan —
            water, education, healthcare, food, orphan care, and livelihoods.
          </p>
        </aside>
      </section>
    </>
  );
}
