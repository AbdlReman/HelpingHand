import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { SocialLinks } from "@/components/SocialLinks";
import { SITE } from "@/lib/constants";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us in Islamabad",
  description: `Contact ${SITE.name} in Blue Area, Islamabad. Call ${SITE.phone} or email ${SITE.email} about donations, volunteering, or partnerships.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Reach out"
        title="Contact The Helping Hand Community"
        subtitle="We'd love to hear from donors, volunteers, and community partners."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <ContactCard
            title="Visit / Base"
            body={SITE.location}
          />
          <ContactCard
            title="Phone / WhatsApp"
            body={SITE.phone}
            href={`tel:${SITE.phoneTel}`}
            secondaryHref={`https://wa.me/${SITE.whatsapp}`}
            secondaryLabel="Chat on WhatsApp"
          />
          <ContactCard
            title="Email"
            body={SITE.email}
            href={`mailto:${SITE.email}`}
          />
        </div>

        <div className="mt-12">
          <ContactForm />
        </div>

        <div className="mt-12 rounded-2xl border border-line bg-paper p-6 sm:p-8">
          <h2 className="text-3xl font-extrabold text-forest-deep">
            Prefer a direct conversation?
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            For partnership proposals, media inquiries, or large donations,
            contact founder {SITE.founder} at the phone or email above. We
            typically respond within 1–2 business days.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${SITE.phoneTel}`} className="btn-primary">
              Call Now
            </a>
            <a
              href="https://wa.me/923205466410"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              WhatsApp
            </a>
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <h3 className="text-lg font-bold text-forest-deep">Follow us</h3>
            <p className="mt-2 text-sm text-muted">
              Stay updated on Facebook, Instagram, TikTok, YouTube, and WhatsApp.
            </p>
            <SocialLinks variant="dark" className="mt-4" />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactCard({
  title,
  body,
  href,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  href?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-6">
      <p className="text-xs font-semibold tracking-wide text-gold-deep uppercase">
        {title}
      </p>
      {href ? (
        <a href={href} className="mt-3 block text-lg font-medium text-forest-deep hover:underline">
          {body}
        </a>
      ) : (
        <p className="mt-3 text-lg font-medium text-forest-deep">{body}</p>
      )}
      {secondaryHref && secondaryLabel && (
        <a
          href={secondaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm font-semibold text-forest hover:underline"
        >
          {secondaryLabel}
        </a>
      )}
    </div>
  );
}
