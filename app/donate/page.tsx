import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { DonateForm } from "@/components/DonateForm";
import { BANK, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Donate",
  description: `Support ${SITE.name} projects across Pakistan.`,
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Support a cause"
        title="Make a donation"
        subtitle="Select a project and amount. We'll show Meezan Bank transfer details so you can complete your contribution securely."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-line bg-paper p-8 text-sm text-muted">
              Loading donation form…
            </div>
          }
        >
          <DonateForm />
        </Suspense>

        <aside className="h-fit rounded-2xl border border-line bg-paper p-6">
          <h2 className="font-display text-2xl text-forest-deep">
            How donations work
          </h2>
          <ol className="mt-4 space-y-4 text-sm text-muted">
            <li>
              <span className="font-semibold text-forest">1.</span> Choose a
              project and amount on the form.
            </li>
            <li>
              <span className="font-semibold text-forest">2.</span> Submit — we
              save your intent and show bank details.
            </li>
            <li>
              <span className="font-semibold text-forest">3.</span> Transfer to{" "}
              <strong>{BANK.bank}</strong> ({BANK.accountTitle}).
            </li>
            <li>
              <span className="font-semibold text-forest">4.</span> Optionally
              confirm via WhatsApp so we can thank you and update records.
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
