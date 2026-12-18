import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/constants";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `Read how ${SITE.name} collects and uses donation, volunteer, and contact form information.`,
  path: "/privacy",
});

const sections = [
  {
    title: "Who we are",
    body: `${SITE.name} is a community organization based in ${SITE.location}, founded by ${SITE.founder}. This page explains what information we collect through this website and how we use it.`,
  },
  {
    title: "Information we collect",
    body: "We only collect what you choose to share on our forms.",
    items: [
      "Donation form: project, amount, name, phone, email, and an optional message.",
      "Volunteer form: name, phone, email, city, whether you are a student or working, availability, activities, reason for joining, skills, and whether you can help organize.",
      "Contact form: name, phone, email, subject, and message.",
      "Messages you send us by phone, email, or WhatsApp.",
      "Website visits through Google Tag Manager, which may record pages viewed, device, and browser details.",
    ],
  },
  {
    title: "How we use it",
    body: "We use this information to run the community work you signed up for.",
    items: [
      "Record your donation intent and follow up about the bank transfer.",
      "Contact volunteers about activities, schedules, and roles.",
      "Reply to questions, partnership requests, and confirmations.",
      "Keep a simple record so the team can track status (new, contacted, confirmed, or closed).",
    ],
  },
  {
    title: "Payments",
    body: "Donations are made by bank transfer. We do not collect card numbers, passwords, or your bank login. After you submit the form, you transfer the amount yourself using the bank details shown on the site. An optional WhatsApp button opens a chat so you can confirm the transfer with us.",
  },
  {
    title: "Who can see it",
    body: "Donation, volunteer, and contact message records are visible only to the organization’s admin team. We do not sell your information. We may share a detail with a volunteer lead or partner only when it is needed to deliver the activity you joined.",
  },
  {
    title: "How long we keep it",
    body: "We keep donation, volunteer, and contact message records for as long as they are needed to follow up, report on a project, or meet a reasonable record-keeping need. You can ask us to update or remove your details.",
  },
  {
    title: "Your choices",
    body: "You can ask to see, correct, or delete the information you submitted. Contact us using the details below and include the name and phone or email you used on the form so we can find the right record.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Your information"
        title="Privacy Policy"
        subtitle="A plain explanation of what we collect from donors and volunteers, and how we use it."
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="text-sm text-muted">Last updated: December 2026</p>

        <div className="mt-8 space-y-8">
          {sections.map((section) => (
            <article key={section.title}>
              <h2 className="text-2xl font-extrabold text-forest-deep">
                {section.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{section.body}</p>
              {section.items && (
                <ul className="mt-4 space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          <article className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-forest-deep">Contact</h2>
            <p className="mt-3 leading-relaxed text-muted">
              For contact, reach {SITE.founder} at{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="font-semibold text-forest hover:underline"
              >
                {SITE.email}
              </a>{" "}
              or{" "}
              <a
                href={`tel:${SITE.phoneTel}`}
                className="font-semibold text-forest hover:underline"
              >
                {SITE.phone}
              </a>
              .
            </p>
            <Link href="/contact" className="btn-primary mt-6 inline-flex">
              Contact page
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
