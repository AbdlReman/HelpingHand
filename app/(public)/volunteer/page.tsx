import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { VolunteerForm } from "@/components/VolunteerForm";
import { SITE } from "@/lib/constants";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Volunteer in Islamabad and Across Pakistan",
  description: `Register as a volunteer with ${SITE.name}. Join food drives, medical camps, education support, and community outreach in Pakistan.`,
  path: "/volunteer",
});

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Volunteer with The Helping Hand Community"
        subtitle="Lend your time, skills, and energy. From food drives to medical camps — there's a place for you."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-3xl text-forest-deep">
            Why volunteer?
          </h2>
          <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
            <li className="border-l-2 border-gold pl-4">
              Serve communities across Pakistan with a trusted local team.
            </li>
            <li className="border-l-2 border-gold pl-4">
              Gain field experience in relief, education, and outreach.
            </li>
            <li className="border-l-2 border-gold pl-4">
              Build friendships with people who care about the same causes.
            </li>
            <li className="border-l-2 border-gold pl-4">
              Flexible opportunities for students and working professionals.
            </li>
          </ul>
          <p className="mt-8 text-sm text-muted">
            Questions? Call{" "}
            <a href={`tel:${SITE.phoneTel}`} className="font-medium text-forest">
              {SITE.phone}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${SITE.email}`} className="font-medium text-forest">
              {SITE.email}
            </a>
            .
          </p>
        </div>

        <VolunteerForm />
      </section>
    </>
  );
}
