import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/constants";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Our Islamabad NGO",
  description: `Learn about ${SITE.name}, founded by ${SITE.founder} in Islamabad. We serve families across Pakistan with clean water, education, healthcare, food, and livelihoods.`,
  path: "/about",
});

const values = [
  {
    title: "Dignity First",
    text: "We serve families with respect — practical help without publicity pressure.",
  },
  {
    title: "Pakistan Only",
    text: "Every donation and volunteer hour stays focused on communities inside Pakistan.",
  },
  {
    title: "Clear Delivery",
    text: "Project-based giving, transparent bank details, and follow-up you can trust.",
  },
  {
    title: "Local Leadership",
    text: "Founder-led coordination from Islamabad with volunteers on the ground.",
  },
];

const steps = [
  {
    n: "01",
    title: "Identify Need",
    text: "We listen to communities and prioritize water, education, health, food, and livelihood gaps.",
  },
  {
    n: "02",
    title: "Mobilize Support",
    text: "Donors and volunteers come together — funds for projects, hands for delivery.",
  },
  {
    n: "03",
    title: "Deliver & Follow Up",
    text: "We execute on the ground and stay in touch so help remains accountable and lasting.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About The Helping Hand Community"
        subtitle="A grassroots community initiative serving families through clean water, support, and livelihoods."
      />

      {/* Mission */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src={IMAGES.about}
                alt="Community volunteers from The Helping Hand Community serving together"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-gold px-5 py-4 text-forest-deep shadow-lg sm:right-4">
              <p className="text-xs font-bold tracking-[0.14em] uppercase">
                Since day one
              </p>
              <p className="mt-1 text-sm font-semibold">Serve · Support · Build</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Our Mission
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Practical help families can feel
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {SITE.name} exists to serve vulnerable communities across Pakistan
              with dignity and consistency. We focus on water families can
              drink, schools children can attend, healthcare they can access,
              and livelihoods they can own.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              We work only within Pakistan. Every project, donation, and
              volunteer hour is directed toward people and neighborhoods that
              need a steady helping hand.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="btn-primary">
                View Projects
              </Link>
              <Link href="/donate" className="btn-outline-dark">
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              What Guides Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Our core values
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-line bg-white p-6 shadow-sm"
              >
                <span className="mb-4 block h-1.5 w-10 rounded-full bg-gold" />
                <h3 className="text-lg font-bold text-forest-deep">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="overflow-hidden bg-forest-deep py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/40" />
            <div className="relative h-full overflow-hidden rounded-[2rem]">
              <Image
                src={IMAGES.founder}
                alt={`${SITE.founder}, founder of ${SITE.name}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 90vw, 35vw"
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Leadership
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Meet our founder
            </h2>
            <p className="mt-2 text-xl font-semibold text-gold-light">
              {SITE.founder}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80">
              Hamza leads The Helping Hand Community from Blue Area, Islamabad —
              coordinating field activities, donor relationships, and volunteer
              teams. The organization grew from a simple idea: show up for
              neighbors, stay accountable, and keep the work local.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Based in", value: SITE.location },
                { label: "Phone", value: SITE.phone, href: `tel:${SITE.phoneTel}` },
                { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-4"
                >
                  <p className="text-[11px] font-bold tracking-[0.14em] text-gold uppercase">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-2 block break-all text-sm font-medium text-white/90 hover:text-gold-light"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm font-medium text-white/90">
                      {item.value}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <Link href="/contact" className="btn-gold mt-8">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Process
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              How we work
            </h2>
          </div>

          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.n} className="relative text-center md:text-left">
                {index < steps.length - 1 && (
                  <span
                    className="absolute top-8 left-[60%] hidden h-px w-[80%] bg-gradient-to-r from-gold to-transparent md:block"
                    aria-hidden
                  />
                )}
                <span className="icon-circle mx-auto text-sm font-bold md:mx-0">
                  {step.n}
                </span>
                <h3 className="mt-5 text-xl font-bold text-forest-deep">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest to-forest-deep px-8 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Be part of the mission
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">
              Donate to a project or join as a volunteer. Together we can serve
              more families across Pakistan.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/donate" className="btn-gold">
                Donate
              </Link>
              <Link href="/volunteer" className="btn-outline">
                Volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
